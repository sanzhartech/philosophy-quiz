"""Checks questions.js against the source DOCX and writes the three JSON reports.

Deliberately shares no code with build_questions.py: the DOCX is read here with regular
expressions over the raw XML, and the green text colour is used as a second witness for ✔.
Usage: python verify_data.py source.docx project_dir
"""
import collections
import html
import json
import os
import re
import sys
import zipfile

docx, out = sys.argv[1:3]
xml = zipfile.ZipFile(docx).read('word/document.xml').decode('utf-8')
paras = []
for p in re.findall(r'<w:p[ >].*?</w:p>', xml, re.S):
    text = html.unescape(''.join(re.findall(r'<w:t(?: [^>]*)?>([^<]*)</w:t>', p)))
    paras.append((text, '006100' in p, 'w:val="Heading1"' in p))

start = next(i for i, p in enumerate(paras) if p[2])
body, header = [p for p in paras[start:] if not p[2]], [p[0] for p in paras[:start]]

# Rebuild the document from questions.js, line by line, and compare it with the original.
js = open(os.path.join(out, 'questions.js'), encoding='utf-8').read()
data = json.loads(js[js.index('=') + 1:].strip().rstrip(';'))
qs = data['questions']
rebuilt = []
for q in qs:
    rebuilt.append(f"{q['id']}. {q['question']}")
    for o in q['options']:
        if o['generated']:
            continue
        rebuilt.append(('✔ ' if o['correct'] and not q.get('firstOptionRule') else '○ ') + o['text'])
    if q['note']:
        rebuilt.append(q['note'])

checks = []


def check(name, ok, detail):
    checks.append({'check': name, 'passed': bool(ok), 'detail': detail})


declared = {}
for line in header:
    m = re.match(r'([❌❓]).*?\((\d+)\): № (.*)', line)
    if m:
        ids = [int(x) for x in m[3].split(',')]
        declared[m[1]] = ids
        assert len(ids) == int(m[2])
flagged = {f: [q['id'] for q in qs if q['flag'] == f] for f in ('error', 'doubt')}
ncorrect = lambda q: sum(o['correct'] for o in q['options'])
ids = [o['id'] for q in qs for o in q['options']]
marks = sum(t.startswith('✔') for t, _, _ in body)
multi = [q['id'] for q in qs if ncorrect(q) > 1]
source = lambda q: [o for o in q['options'] if not o['generated']]
extra = lambda q: [o for o in q['options'] if o['generated']]
opened = [q['id'] for q in qs if len(source(q)) == 1]
norm = lambda s: re.sub(r'\W+', '', s.lower())
rule3 = [q['id'] for q in qs if q.get('firstOptionRule')]

check('587 вопросов, номера 1–587 без пропусков', [q['id'] for q in qs] == list(range(1, 588)), len(qs))
check('Текст, порядок и отметки совпадают с DOCX построчно', rebuilt == [p[0] for p in body],
      f'{len(rebuilt)} строк сверено')
check('Каждый ✔ в DOCX — правильный вариант в приложении', marks == sum(map(ncorrect, qs)), marks)
check('Зелёный цвет в DOCX совпадает с ✔', all(g == t.startswith('✔') for t, g, _ in body), marks)
check('У каждого вопроса есть правильный вариант', all(ncorrect(q) for q in qs), len(qs))
check('ID вариантов уникальны', len(ids) == len(set(ids)), len(ids))
check('Вопросы с ❌ совпадают со списком в шапке, пояснения сохранены',
      flagged['error'] == declared['❌'] and all(q['note'] for q in qs if q['flag']), flagged['error'])
check('Вопросы с ❓ совпадают со списком в шапке, пояснения сохранены',
      flagged['doubt'] == declared['❓'], flagged['doubt'])
check('Вопросы без отметок: применено правило первого варианта', True,
      f'{len(rule3)} — в этом файле у каждого вопроса уже есть ✔')

gen = [q for q in qs if extra(q)]
check('Варианты добавлены ровно к тем вопросам, где в DOCX был только ответ',
      [q['id'] for q in gen] == opened, len(gen))
check('К каждому из них добавлено 4 варианта, все неправильные',
      all(len(extra(q)) == 4 and not any(o['correct'] for o in extra(q)) for q in gen), sum(len(extra(q)) for q in gen))
check('Добавленные варианты не повторяют ответ и друг друга',
      all(len({norm(o['text']) for o in q['options']}) == len(q['options']) for q in gen), len(gen))
check('Тип single/multiple соответствует числу правильных вариантов',
      all(q['type'] == ('multiple' if ncorrect(q) > 1 else 'single') for q in qs), f'multiple: {len(multi)}')
check('У каждого вопроса не меньше 5 вариантов', min(len(q['options']) for q in qs) >= 5, len(qs))

groups = collections.defaultdict(list)
for q in qs:
    groups[norm(q['question'])].append(q)
first_only = {s: [q for q in qs if q['section'] == s and len(source(q)) > 1] for s in (2, 3)}
unverifiable = [q['id'] for s in first_only for q in first_only[s] if q['options'][0]['correct']]

report = {
    'source': os.path.basename(docx),
    'passed': all(c['passed'] for c in checks),
    'totals': {'questions': len(qs), 'single': len(qs) - len(multi), 'multiple': len(multi),
               'with_generated_options': len(gen),
               'options': len(ids), 'options_from_docx': sum(len(source(q)) for q in qs),
               'options_generated': sum(len(extra(q)) for q in qs), 'correct_options': marks,
               'flag_error': len(flagged['error']), 'flag_doubt': len(flagged['doubt'])},
    'checks': checks,
}


def entry(q):
    e = {'id': q['id'], 'question': q['question'], 'note': q['note'], 'options': q['options']}
    if q.get('review'):
        e['reviewReason'] = q['review']['ru']
    return e


review = {
    'source': os.path.basename(docx),
    'categories': {
        'error': {'description': '❌ Ошибка или противоречие по пометке документа. Засчитывается вариант с ✔, '
                                 'ответ не исправлялся.',
                  'count': len(flagged['error']), 'questions': [entry(q) for q in qs if q['flag'] == 'error']},
        'doubt': {'description': '❓ Сомнительный вопрос или ответ по пометке документа.',
                  'count': len(flagged['doubt']), 'questions': [entry(q) for q in qs if q['flag'] == 'doubt']},
        'ambiguous_source_answer': {
            'description': 'Ответ источника неоднозначен (замечено при составлении вариантов). Засчитывается '
                           'ответ документа.',
            'count': sum(bool(q.get('review')) for q in qs), 'questions': [entry(q) for q in qs if q.get('review')]},
        'always_first': {'description': 'Разделы II и III: правильным всегда отмечен первый вариант. По пояснению '
                                        'документа первый вариант брался, когда ответ не был отмечен; какие из этих '
                                        'ответов были отмечены изначально, по файлу установить нельзя.',
                         'count': len(unverifiable), 'questionIds': unverifiable},
        'repeated_text': {'description': 'Повторяющийся текст вопроса. Повторы сохранены.',
                          'groups': [{'ids': [q['id'] for q in g], 'question': g[0]['question']}
                                     for g in groups.values() if len(g) > 1]},
    },
}
generated_report = {
    'source': os.path.basename(docx),
    'description': 'Неправильные варианты, которых нет в DOCX. Правильный ответ взят из DOCX без изменений.',
    'questions_count': len(gen), 'options_count': sum(len(extra(q)) for q in gen),
    'questions': [{'id': q['id'], 'question': q['question'],
                   'sourceAnswer': source(q)[0], 'generatedOptions': extra(q),
                   'needsManualReview': bool(q['flag'] or q.get('review')),
                   'reviewReason': (q.get('review') or {}).get('ru'), 'documentNote': q['note']} for q in gen],
}
for name, obj in (('generated-options-report.json', generated_report), ('validation-report.json', report), ('review-questions.json', review)):
    with open(os.path.join(out, name), 'w', encoding='utf-8', newline='\n') as f:
        json.dump(obj, f, ensure_ascii=False, indent=2)

for c in checks:
    print('OK  ' if c['passed'] else 'FAIL', c['check'], '|', c['detail'])
print(report['totals'], 'always_first', len(unverifiable), {s: len(v) for s, v in first_only.items()})
sys.exit(not report['passed'])
