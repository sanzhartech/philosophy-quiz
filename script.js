'use strict';

/* ---------- Texts ---------- */
const TEXT = {
  ru: {
    subFacts: (n, s, m, g) => `${n} вопросов: ${s} с одним правильным ответом, ${m} с несколькими. К ${g} вопросам неправильные варианты составлены дополнительно.`,
    multiHint: 'Выберите все правильные ответы', generatedNote: 'В документе к этому вопросу дан только ответ. Остальные варианты составлены дополнительно.',
    resumeTitle: 'Есть незавершённая попытка', resume: 'Продолжить', at: (i, n) => `вопрос ${i} из ${n}`,
    mode: 'Режим', training: 'Обучение', trainingD: 'Ответ и пояснение сразу после проверки',
    exam: 'Экзамен', examD: 'Результаты только после завершения',
    set: 'Вопросы', setAll: 'Все вопросы', setMistakes: 'Мои ошибки', setFlagged: 'Требуют проверки',
    setAllD: 'Весь документ', setMistakesD: 'Из прошлых попыток', setFlaggedD: 'Пометки ❌ и ❓ или спорный ответ',
    count: 'Количество', all: 'Все', order: 'Порядок', random: 'Случайный', sequential: 'По порядку документа',
    start: 'Начать', startN: n => `Начать: ${n} вопр.`, nothing: 'Нет вопросов для этого набора',
    history: 'Прошлые попытки', open: 'Открыть', clear: 'Очистить историю', clearQ: 'Удалить все сохранённые попытки?',
    clearD: 'Список ошибок сохранится. Отменить удаление нельзя.', del: 'Удалить', cancel: 'Отмена',
    replaceQ: 'Начать заново?', replaceD: 'Незавершённая попытка будет удалена.',
    q: 'Вопрос', of: 'из', docNo: n => `№ ${n} в документе`, section: 'раздел',
    back: 'Назад', next: 'Следующий', skip: 'Пропустить', check: 'Проверить', finish: 'Завершить', list: 'Список вопросов',
    finishQ: 'Завершить тестирование?', finishD: n => n ? `Без ответа осталось: ${n}. Они будут засчитаны как пропущенные.` : 'Вы ответили на все вопросы.',
    correct: 'Верно', wrong: 'Неверно', skipped: 'Пропущен',
    rightOpt: 'Правильный ответ', yourWrong: 'Ваш ответ, неверно', yourRight: 'Ваш ответ, верно',
    flagged: 'Требует проверки', noteHead: 'Требует проверки. Засчитывается ответ с отметкой ✔ из документа.',
    results: 'Результаты', total: 'Всего вопросов', nCorrect: 'Правильные', nWrong: 'Неправильные', nSkipped: 'Пропущенные',
    time: 'Время', retry: n => `Повторить ошибки (${n})`, again: 'Новый экзамен', download: 'Скачать JSON',
    showAll: 'Показать все правильные ответы', hideAll: 'Свернуть ответы',
    noFlag: (p, n) => `Без вопросов, требующих проверки (их ${n}): ${p}%.`, filterAll: 'Все', empty: 'Здесь пусто',
    light: 'Светлая', dark: 'Тёмная', themeA: 'Сменить тему', langA: 'Қазақ тіліне ауысу', home: 'На главную',
    storage: 'Браузер не разрешает сохранять данные: прогресс пропадёт после закрытия страницы.', close: 'Закрыть',
  },
  kk: {
    subFacts: (n, s, m, g) => `${n} сұрақ: ${s} бір дұрыс жауапты, ${m} бірнеше дұрыс жауапты. ${g} сұраққа қате нұсқалар қосымша құрастырылды.`,
    multiHint: 'Барлық дұрыс жауапты таңдаңыз', generatedNote: 'Құжатта бұл сұраққа тек жауап берілген. Қалған нұсқалар қосымша құрастырылды.',
    resumeTitle: 'Аяқталмаған әрекет бар', resume: 'Жалғастыру', at: (i, n) => `${n} сұрақтың ${i}-сұрағы`,
    mode: 'Режим', training: 'Оқу', trainingD: 'Жауап пен түсіндірме тексергеннен кейін бірден',
    exam: 'Емтихан', examD: 'Нәтиже тек аяқтағаннан кейін',
    set: 'Сұрақтар', setAll: 'Барлық сұрақ', setMistakes: 'Менің қателерім', setFlagged: 'Тексеруді қажет етеді',
    setAllD: 'Толық құжат', setMistakesD: 'Алдыңғы әрекеттерден', setFlaggedD: '❌ және ❓ белгілері немесе даулы жауап',
    count: 'Саны', all: 'Барлығы', order: 'Реті', random: 'Кездейсоқ', sequential: 'Құжаттағы ретімен',
    start: 'Бастау', startN: n => `Бастау: ${n} сұрақ`, nothing: 'Бұл жинақта сұрақ жоқ',
    history: 'Алдыңғы әрекеттер', open: 'Ашу', clear: 'Тарихты тазалау', clearQ: 'Барлық сақталған әрекетті жою керек пе?',
    clearD: 'Қателер тізімі сақталады. Жойылғанды қайтару мүмкін емес.', del: 'Жою', cancel: 'Бас тарту',
    replaceQ: 'Қайта бастау керек пе?', replaceD: 'Аяқталмаған әрекет жойылады.',
    q: 'Сұрақ', of: '/', docNo: n => `Құжаттағы № ${n}`, section: 'бөлім',
    back: 'Артқа', next: 'Келесі', skip: 'Өткізіп жіберу', check: 'Тексеру', finish: 'Аяқтау', list: 'Сұрақтар тізімі',
    finishQ: 'Тестілеуді аяқтау керек пе?', finishD: n => n ? `Жауапсыз қалғаны: ${n}. Олар өткізіп жіберілген болып есептеледі.` : 'Барлық сұраққа жауап бердіңіз.',
    correct: 'Дұрыс', wrong: 'Қате', skipped: 'Өткізілген',
    rightOpt: 'Дұрыс жауап', yourWrong: 'Сіздің жауабыңыз, қате', yourRight: 'Сіздің жауабыңыз, дұрыс',
    flagged: 'Тексеруді қажет етеді', noteHead: 'Тексеруді қажет етеді. Құжаттағы ✔ белгісі бар жауап есептеледі.',
    results: 'Нәтижелер', total: 'Барлық сұрақ', nCorrect: 'Дұрыс', nWrong: 'Қате', nSkipped: 'Өткізілген',
    time: 'Уақыт', retry: n => `Қателерді қайталау (${n})`, again: 'Жаңа емтихан', download: 'JSON жүктеу',
    showAll: 'Барлық дұрыс жауапты көрсету', hideAll: 'Жауаптарды жасыру',
    noFlag: (p, n) => `Тексеруді қажет ететін сұрақтарсыз (${n}): ${p}%.`, filterAll: 'Барлығы', empty: 'Мұнда ештеңе жоқ',
    light: 'Жарық', dark: 'Қараңғы', themeA: 'Тақырыпты ауыстыру', langA: 'Переключить на русский', home: 'Басты бетке',
    storage: 'Браузер деректерді сақтауға рұқсат бермейді: бет жабылғанда прогресс жоғалады.', close: 'Жабу',
  },
};

/* ---------- Data ---------- */
const DATA = window.QUIZ_DATA;
const BY_ID = new Map(DATA.questions.map(q => [q.id, q]));

// The type follows from the number of correct options, never from the question number.
const typeOf = q => (q.options.filter(o => o.correct).length > 1 ? 'multiple' : 'single');
const needsReview = q => !!(q.flag || q.review);

const normalize = s => s.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');

/* Answer: { sel: [optionId], done, self }.
   done: checked in training mode; self: verdict kept from attempts made when 75 questions were open. */
function grade(q, answer, mode) {
  if (!answer || (mode === 'training' && !answer.done)) return 'skipped';
  if (typeof answer.self === 'boolean') return answer.self ? 'correct' : 'wrong';
  const chosen = new Set(answer.sel || []);
  if (!chosen.size) return 'skipped';
  return q.options.every(o => o.correct === chosen.has(o.id)) ? 'correct' : 'wrong';
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function createAttempt(ids, { mode, count = Infinity, order = 'random' }) {
  const picked = shuffle(ids).slice(0, count);
  if (order === 'sequential') picked.sort((a, b) => a - b);
  return {
    id: Date.now(), mode, order, started: new Date().toISOString(), elapsed: 0, index: 0, answers: {},
    items: picked.map(id => ({ q: id, o: shuffle(BY_ID.get(id).options.map(o => o.id)) })),
  };
}

function summarize(attempt) {
  const s = { total: attempt.items.length, correct: 0, wrong: 0, skipped: 0, flagged: 0 };
  let cleanCorrect = 0;
  for (const { q: id } of attempt.items) {
    const q = BY_ID.get(id);
    const g = grade(q, attempt.answers[id], attempt.mode);
    s[g]++;
    if (needsReview(q)) s.flagged++;
    else if (g === 'correct') cleanCorrect++;
  }
  const pct = (a, b) => (b ? Math.round(a / b * 1000) / 10 : 0);
  s.percent = pct(s.correct, s.total);
  s.percentWithoutFlagged = pct(cleanCorrect, s.total - s.flagged);
  return s;
}

// Attempts saved before the 75 open questions got options: add the options, keep given verdicts.
function migrate(attempt) {
  for (const item of attempt.items) {
    const q = BY_ID.get(item.q);
    const missing = q.options.filter(o => !item.o.includes(o.id)).map(o => o.id);
    if (!missing.length) continue;
    item.o = shuffle([...item.o, ...missing]);
    const a = attempt.answers[q.id];
    if (!a) continue;
    const text = normalize(a.text || '');
    const verdict = typeof a.self === 'boolean' ? a.self : (text && text === normalize(q.options[0].text)) || null;
    if (attempt.finished && verdict !== null) attempt.answers[q.id] = { self: verdict, done: true };
    else delete attempt.answers[q.id];
  }
  return attempt;
}

/* ---------- Storage ---------- */
let storageOk = true;
const store = {
  get(key, fallback) {
    try {
      const v = localStorage.getItem('pq1.' + key);
      return v === null ? fallback : JSON.parse(v);
    } catch (e) { return fallback; }
  },
  set(key, value) {
    try {
      if (value === null) localStorage.removeItem('pq1.' + key);
      else localStorage.setItem('pq1.' + key, JSON.stringify(value));
      storageOk = true;
    } catch (e) { storageOk = false; }
  },
};

let lang = store.get('lang', 'ru');
let active = store.get('active', null);
let history = store.get('history', []).map(migrate);
if (active) migrate(active);
let mistakes = new Set(store.get('mistakes', []));
let setup = store.get('setup', { mode: 'training', set: 'all', count: '20', order: 'random' });
let view = store.get('view', { name: 'start' });
let resultFilter = 'all';
let resultsOpen = false;
let lastTick = Date.now();
const T = () => TEXT[lang];
const HISTORY_LIMIT = 30;

function recordMistake(id, result) {
  if (result === 'wrong') mistakes.add(id);
  else if (result === 'correct') mistakes.delete(id);
  else return;
  store.set('mistakes', [...mistakes]);
}

/* ---------- DOM helpers ---------- */
const $ = id => document.getElementById(id);
const app = $('app');

function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v === undefined || v === null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'open') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  el.append(...children.flat(Infinity).filter(c => c !== null && c !== undefined && c !== false));
  return el;
}
const btn = (label, onclick, cls = '', extra = {}) => h('button', { type: 'button', class: 'btn ' + cls, onclick, ...extra }, label);

function fmtTime(ms) {
  const s = Math.floor(ms / 1000);
  const p = n => String(n).padStart(2, '0');
  return (s >= 3600 ? Math.floor(s / 3600) + ':' : '') + p(Math.floor(s / 60) % 60) + ':' + p(s % 60);
}

function ask(title, text, yes, onYes) {
  const d = $('dialog');
  d.replaceChildren(
    h('h2', {}, title), h('p', {}, text),
    h('div', { class: 'row' },
      btn(yes, () => { d.close(); onYes(); }, 'primary'),
      btn(T().cancel, () => d.close())));
  d.showModal();
}

/* ---------- Navigation ---------- */
function go(name, id) {
  tick();
  view = { name, id };
  store.set('view', view);
  resultFilter = 'all';
  resultsOpen = false;
  app.classList.add('enter');
  render();
  window.scrollTo(0, 0);
}

function render() {
  document.documentElement.lang = lang;
  $('lang').textContent = lang === 'ru' ? 'Қазақша' : 'Русский';
  $('lang').setAttribute('aria-label', T().langA);
  $('theme').textContent = isDark() ? T().light : T().dark;
  $('theme').setAttribute('aria-label', `${T().themeA}: ${$('theme').textContent}`);
  $('home').setAttribute('aria-label', `PHILOSOPHY QUIZ: ${T().home}`);
  const attempt = view.name === 'results' && history.find(a => a.id === view.id);
  if (view.name === 'quiz' && active) renderQuiz();
  else if (attempt) renderResults(attempt);
  else renderStart();
}

/* ---------- Start screen ---------- */
function poolFor(s) {
  return DATA.questions.filter(q => (s.set === 'all' || (s.set === 'flagged' ? needsReview(q) : mistakes.has(q.id))))
    .map(q => q.id);
}

function begin(ids, options) {
  const run = () => {
    active = createAttempt(ids, options);
    store.set('active', active);
    lastTick = Date.now();
    go('quiz');
  };
  if (active) ask(T().replaceQ, T().replaceD, T().start, run);
  else run();
}

function renderStart() {
  const t = T();
  const types = { single: 0, multiple: 0 };
  DATA.questions.forEach(q => types[typeOf(q)]++);

  const choice = (name, value, title, desc, disabled) => h('label', { class: 'choice' },
    h('input', {
      type: 'radio', name, value, checked: setup[name] === value, disabled,
      onchange: () => { setup[name] = value; store.set('setup', setup); refresh(); },
    }),
    h('b', {}, title), desc && h('small', {}, desc));
  const group = (title, cls, ...items) => h('fieldset', {}, h('legend', {}, title), h('div', { class: 'choices ' + cls }, items));

  if (setup.set === 'mistakes' && !mistakes.size) setup.set = 'all';
  const startBtn = h('button', { type: 'submit', class: 'btn primary' });
  const allLabel = h('b', {});
  const allChoice = choice('count', 'all', '');
  allChoice.querySelector('b').replaceWith(allLabel);
  function refresh() {
    const pool = poolFor(setup).length;
    const n = setup.count === 'all' ? pool : Math.min(pool, Number(setup.count));
    allLabel.textContent = `${t.all} (${pool})`;
    startBtn.textContent = n ? t.startN(n) : t.nothing;
    startBtn.disabled = !n;
  }

  const form = h('form', {
    class: 'panel setup',
    onsubmit: e => {
      e.preventDefault();
      begin(poolFor(setup), { mode: setup.mode, order: setup.order, count: setup.count === 'all' ? Infinity : Number(setup.count) });
    },
  },
    group(t.mode, '', choice('mode', 'training', t.training, t.trainingD), choice('mode', 'exam', t.exam, t.examD)),
    group(t.set, '',
      choice('set', 'all', t.setAll, t.setAllD),
      choice('set', 'mistakes', `${t.setMistakes} (${mistakes.size})`, t.setMistakesD, !mistakes.size),
      choice('set', 'flagged', `${t.setFlagged} (${DATA.questions.filter(needsReview).length})`, t.setFlaggedD)),
    group(t.count, 'small', ['20', '50', '100'].map(n => choice('count', n, n)), allChoice),
    group(t.order, '', choice('order', 'random', t.random), choice('order', 'sequential', t.sequential)),
    h('div', {}, startBtn));
  refresh();

  app.replaceChildren(
    h('section', { class: 'hero' },
      h('h1', {}, 'PHILOSOPHY QUIZ'),
      h('p', { class: 'sub', lang: 'kk' }, 'Философия және ғылым философиясы'),
      h('p', { class: 'facts' }, t.subFacts(DATA.questions.length, types.single, types.multiple,
        DATA.questions.filter(q => q.options.some(o => o.generated)).length)),
      !storageOk && h('p', { class: 'note' }, t.storage)),
    active ? h('section', { class: 'panel resume' },
      h('div', {}, h('h2', {}, t.resumeTitle), h('p', {}, `${t[active.mode]}, ${t.at(active.index + 1, active.items.length)}`)),
      btn(t.resume, () => { lastTick = Date.now(); go('quiz'); }, 'primary')) : '',
    form,
    history.length ? h('section', { class: 'panel' },
      h('h2', {}, t.history),
      h('ul', { class: 'history' }, history.map(a => {
        const s = summarize(a);
        return h('li', {},
          h('span', {}, h('b', { class: 'num' }, `${s.percent}%`), ` · ${t[a.mode]} · ${s.correct}/${s.total}`),
          h('span', { class: 'meta num' }, `${new Date(a.started).toLocaleString('ru-RU', { dateStyle: 'short', timeStyle: 'short' })} · ${fmtTime(a.elapsed)}`),
          btn(t.open, () => go('results', a.id), 'quiet'));
      })),
      btn(t.clear, () => ask(t.clearQ, t.clearD, t.del, () => { history = []; store.set('history', history); render(); }), 'quiet')) : '');
}

/* ---------- Quiz ---------- */
function answerFor(id) {
  return active.answers[id] || (active.answers[id] = {});
}

function isAnswered(q) {
  const a = active.answers[q.id];
  if (!a) return false;
  if (active.mode === 'training') return !!a.done;
  return !!(a.sel && a.sel.length);
}

function move(step) {
  active.index = Math.max(0, Math.min(active.items.length - 1, active.index + step));
  store.set('active', active);
  app.classList.add('enter');
  renderQuiz(true);
}

// Everything that must stay hidden until the answer is checked.
function notes(q) {
  return [
    needsReview(q) && h('div', { class: 'note' }, h('b', {}, T().noteHead),
      q.note && h('p', { lang: 'kk' }, q.note), q.review && h('p', {}, q.review[lang])),
    q.options.some(o => o.generated) && h('p', { class: 'fine' }, T().generatedNote),
  ];
}

function optionList(q, order, answer, locked, onpick) {
  const t = T();
  const multiple = typeOf(q) === 'multiple';
  return h('div', { class: 'options', role: multiple ? 'group' : 'radiogroup', 'aria-labelledby': 'qtext' + q.id }, order.map(oid => {
    const o = q.options.find(x => x.id === oid);
    const picked = (answer.sel || []).includes(oid);
    const state = !locked ? '' : o.correct ? ' locked good' : picked ? ' locked bad' : ' locked';
    const mark = !locked ? '' : o.correct ? (picked ? t.yourRight : t.rightOpt) : picked ? t.yourWrong : '';
    return h('label', { class: 'option' + state },
      h('input', { type: multiple ? 'checkbox' : 'radio', name: 'q' + q.id, value: oid, checked: picked, disabled: locked, onchange: onpick }),
      h('span', { class: 'txt', lang: 'kk' }, o.text),
      mark && h('span', { class: 'mark' }, mark));
  }));
}

function renderQuiz(focus) {
  const t = T();
  const item = active.items[active.index];
  const q = BY_ID.get(item.q);
  const type = typeOf(q);
  const answer = active.answers[q.id] || {};
  const training = active.mode === 'training';
  const locked = training && !!answer.done;
  const last = active.index === active.items.length - 1;
  const result = locked ? grade(q, answer, 'training') : null;
  const done = active.items.filter(i => isAnswered(BY_ID.get(i.q))).length;

  const save = () => { store.set('active', active); syncButtons(); };
  const pick = () => {
    answerFor(q.id).sel = [...app.querySelectorAll('.options input:checked')].map(i => i.value);
    save();
  };
  const confirm = () => {
    answerFor(q.id).done = true;
    store.set('active', active);
    recordMistake(q.id, grade(q, answerFor(q.id), 'training'));
    renderQuiz();
    app.querySelector('.verdict').scrollIntoView({ block: 'nearest' });
    $('next').focus({ preventScroll: true });
  };

  const checkBtn = training && !locked && btn(t.check, confirm, 'primary', { id: 'check' });
  const nextBtn = btn('', () => (last ? finishDialog() : move(1)), training && !locked ? '' : 'primary', { id: 'next' });
  const progress = h('progress', { max: active.items.length, value: done, 'aria-label': t.q });
  function syncButtons() {
    const chosen = !!((active.answers[q.id] || {}).sel || []).length;
    if (checkBtn) checkBtn.disabled = !chosen;
    nextBtn.textContent = last ? t.finish : isAnswered(q) ? t.next : t.skip;
    progress.value = active.items.filter(i => isAnswered(BY_ID.get(i.q))).length;
  }

  app.replaceChildren(
    h('div', {},
      h('div', { class: 'status' },
        h('strong', { class: 'num' }, `${t.q} ${active.index + 1} ${t.of} ${active.items.length}`),
        h('span', { class: 'num' }, `${t[active.mode]} · `, h('span', { id: 'timer' }, fmtTime(active.elapsed)))),
      progress),
    h('section', { class: 'panel' },
      h('div', { class: 'row src' }, h('span', {}, `${t.docNo(q.id)}, ${t.section} ${'I'.repeat(q.section)}`),
        needsReview(q) && h('span', { class: 'tag warn' }, t.flagged)),
      h('h1', { class: 'question', id: 'qtext' + q.id, lang: 'kk', tabindex: '-1' }, q.question),
      type === 'multiple' && h('p', { class: 'hint' }, t.multiHint),
      optionList(q, item.o, answer, locked, pick),
      h('div', { 'aria-live': 'polite' },
        result && h('p', { class: 'verdict ' + result }, t[result]),
        locked && notes(q))),
    h('div', { class: 'nav' },
      btn(t.back, () => move(-1), '', { id: 'back', disabled: active.index === 0 }),
      h('span', { class: 'push' }), checkBtn, nextBtn),
    h('div', { class: 'row under' },
      btn(t.list, openNavigator, 'quiet', { id: 'list' }),
      !last && btn(t.finish, finishDialog, 'quiet', { id: 'finish' })));
  syncButtons();
  if (focus) {
    app.querySelector('.question').focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }
}

function openNavigator() {
  const d = $('dialog');
  d.replaceChildren(
    h('h2', {}, T().list),
    h('div', { class: 'grid' }, active.items.map((item, i) => {
      const q = BY_ID.get(item.q);
      const state = !isAnswered(q) ? '' : active.mode === 'exam' ? 'answered' : grade(q, active.answers[q.id], 'training');
      return h('button', {
        type: 'button', class: state, 'aria-current': i === active.index && 'true',
        onclick: () => { d.close(); active.index = i; move(0); },
      }, String(i + 1));
    })),
    h('div', { class: 'row' }, btn(T().close, () => d.close())));
  d.showModal();
  const current = d.querySelector('[aria-current]');
  current.scrollIntoView({ block: 'center' });
  current.focus({ preventScroll: true });
}

function finishDialog() {
  const left = active.items.filter(i => !isAnswered(BY_ID.get(i.q))).length;
  ask(T().finishQ, T().finishD(left), T().finish, finish);
}

function finish() {
  tick();
  const attempt = active;
  attempt.finished = new Date().toISOString();
  attempt.items.forEach(({ q: id }) => recordMistake(id, grade(BY_ID.get(id), attempt.answers[id], attempt.mode)));
  history = [attempt, ...history].slice(0, HISTORY_LIMIT);
  store.set('history', history);
  active = null;
  store.set('active', null);
  go('results', attempt.id);
}

/* ---------- Results ---------- */
function exportAttempt(attempt) {
  return {
    quiz: 'PHILOSOPHY QUIZ', mode: attempt.mode, started: attempt.started, finished: attempt.finished,
    durationSeconds: Math.round(attempt.elapsed / 1000), summary: summarize(attempt),
    questions: attempt.items.map(({ q: id, o }) => {
      const q = BY_ID.get(id);
      const a = attempt.answers[id] || {};
      return {
        id, type: typeOf(q), question: q.question, result: grade(q, a, attempt.mode), needsReview: needsReview(q), note: q.note, reviewReason: q.review ? q.review.ru : null,
        options: o.map(oid => {
          const opt = q.options.find(x => x.id === oid);
          return { ...opt, selected: (a.sel || []).includes(oid) };
        }),
      };
    }),
  };
}

function download(attempt) {
  const url = URL.createObjectURL(new Blob([JSON.stringify(exportAttempt(attempt), null, 2)], { type: 'application/json' }));
  const a = h('a', { href: url, download: `philosophy-quiz-${attempt.started.slice(0, 16).replace(/[T:]/g, '-')}.json` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function renderResults(attempt) {
  const t = T();
  const s = summarize(attempt);
  const rows = attempt.items.map((item, i) => {
    const q = BY_ID.get(item.q);
    return { item, q, no: i + 1, answer: attempt.answers[q.id] || {}, result: grade(q, attempt.answers[q.id], attempt.mode) };
  });
  const wrongIds = rows.filter(r => r.result === 'wrong').map(r => r.q.id);
  const shown = rows.filter(r => resultFilter === 'all' || (resultFilter === 'flagged' ? needsReview(r.q) : r.result === resultFilter));
  const setFilter = f => { resultFilter = f; renderResults(attempt); };

  const detail = r => h('div', { class: 'body' },
    optionList(r.q, r.item.o, r.answer, true), notes(r.q));
  // Bodies are built on first opening, so 587 rows stay light.
  const row = r => {
    const el = h('details', { class: 'item' },
      h('summary', {}, h('span', { class: 'no num' }, String(r.no)), h('span', { class: 't', lang: 'kk', id: 'qtext' + r.q.id }, r.q.question),
        needsReview(r.q) && h('span', { class: 'tag warn' }, r.q.flag === 'error' ? '❌' : '❓'),
        h('span', { class: 'tag ' + r.result }, t[r.result])));
    const fill = () => { if (el.children.length === 1) el.append(detail(r)); };
    el.addEventListener('toggle', () => { if (el.open) fill(); });
    if (resultsOpen) { fill(); el.open = true; }
    return el;
  };
  const stat = (label, value) => h('div', {}, h('dt', {}, label), h('dd', { class: 'num' }, String(value)));
  const filters = [['all', t.filterAll, s.total], ['correct', t.nCorrect, s.correct], ['wrong', t.nWrong, s.wrong],
    ['skipped', t.nSkipped, s.skipped], ['flagged', t.setFlagged, s.flagged]];

  app.replaceChildren(
    h('section', { class: 'panel' },
      h('div', { class: 'score' }, h('span', { class: 'big num' }, `${s.percent}%`), h('h1', { style: 'font-size:1.3rem' }, `${t.results}: ${t[attempt.mode]}`)),
      h('dl', { class: 'stats' }, stat(t.total, s.total), stat(t.nCorrect, s.correct), stat(t.nWrong, s.wrong), stat(t.nSkipped, s.skipped),
        stat(t.time, fmtTime(attempt.elapsed))),
      s.flagged > 0 && s.flagged < s.total && h('p', { class: 'fine' }, t.noFlag(s.percentWithoutFlagged, s.flagged))),
    h('div', { class: 'row actions' },
      btn(t.retry(wrongIds.length), () => begin(wrongIds, { mode: attempt.mode }), 'primary', { id: 'retry', disabled: !wrongIds.length }),
      btn(t.again, () => { setup.mode = 'exam'; store.set('setup', setup); go('start'); }, '', { id: 'again' }),
      btn(t.download, () => download(attempt), '', { id: 'download' }),
      btn(resultsOpen ? t.hideAll : t.showAll, () => { resultsOpen = !resultsOpen; if (resultsOpen) resultFilter = 'all'; renderResults(attempt); }, '', { id: 'showall' })),
    h('div', { class: 'row filters' }, filters.filter(f => f[0] === 'all' || f[2]).map(([key, label, n]) =>
      h('button', { type: 'button', 'aria-pressed': String(resultFilter === key), onclick: () => setFilter(key) }, `${label} (${n})`))),
    h('section', {}, shown.length ? shown.map(row) : h('p', { class: 'empty' }, t.empty)));
}

/* ---------- Clock: counts only while the quiz is on screen ---------- */
function tick() {
  const now = Date.now();
  if (active && view.name === 'quiz' && !document.hidden) active.elapsed += Math.min(now - lastTick, 5000);
  lastTick = now;
}
let ticks = 0;
setInterval(() => {
  tick();
  const el = $('timer');
  if (el && active) el.textContent = fmtTime(active.elapsed);
  if (++ticks % 5 === 0 && active && view.name === 'quiz') store.set('active', active);
}, 1000);
document.addEventListener('visibilitychange', () => {
  lastTick = Date.now();
  if (document.hidden && active) store.set('active', active);
});

/* ---------- Header and keyboard ---------- */
// The entrance animation belongs to a new screen, not to every redraw of the same one.
app.addEventListener('animationend', () => app.classList.remove('enter'));
function isDark() {
  const set = document.documentElement.dataset.theme;
  return set ? set === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
}
$('home').addEventListener('click', () => go('start'));
$('lang').addEventListener('click', () => { lang = lang === 'ru' ? 'kk' : 'ru'; store.set('lang', lang); render(); });
$('theme').addEventListener('click', () => {
  const theme = isDark() ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  store.set('theme', theme);
  render();
});
document.addEventListener('keydown', e => {
  if (view.name !== 'quiz' || !active || $('dialog').open || e.ctrlKey || e.metaKey || e.altKey) return;
  if (e.target.closest('button')) return;
  if (/^[1-9]$/.test(e.key)) {
    const input = app.querySelectorAll('.options input')[e.key - 1];
    if (input && !input.disabled) input.click();
  } else if (e.key === 'Enter') {
    e.preventDefault();
    const check = $('check');
    (check && !check.disabled ? check : $('next')).click();
  }
});

render();
