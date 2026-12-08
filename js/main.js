/* Anti-Procrastinator — клиентская логика: тест «какой вы прокрастинатор» + ссылки на демо. */

const CONFIG = {
  // Веб-приложение CutTails (PWA). Тот же адрес продублирован в href демо-кнопок (ru/index.html, en/index.html).
  demoUrl: 'https://app.cuttails.com'
};

// ── Тест: 3 вопроса, 4 типа ──────────────────────────────────────────────────
const QUIZ = [
  {
    q: { ru: `Задача стоит третий день. Что происходит в голове?`, en: `The task has been sitting for three days. What happens in your head?` },
    o: [
      { ru: `«Сначала надо довести до идеала — а я пока не готов(а)», — и снова переписываю план.`, en: `"It must be perfect first — and I'm not ready yet," so I keep rewriting the plan.`, t: `perfectionist` },
      { ru: `Думаю обо всём, что может пойти не так, и откладываю, чтобы не испытать это.`, en: `I imagine everything that could go wrong and postpone to avoid it.`, t: `fear` },
      { ru: `Список такой длинный, что я не понимаю, за что хвататься, — и не хватаюсь ни за что.`, en: `My list is so long I don't know where to grab — so I grab nothing.`, t: `overwhelmed` },
      { ru: `Скучно. Заведусь, когда будет гореть дедлайн — под давлением я в огне.`, en: `It's boring. I'll switch on when the deadline burns — pressure lights me up.`, t: `thrill` }
    ]
  },
  {
    q: { ru: `Что чаще всего «съедает» ваше намерение начать?`, en: `What usually "eats" your intention to start?` },
    o: [
      { ru: `Страх, что результат окажется недостаточно хорошим.`, en: `Fear that the result won't be good enough.`, t: `perfectionist` },
      { ru: `Тревога: задача в голове разрослась до монстра.`, en: `Anxiety: the task has grown into a monster in my head.`, t: `fear` },
      { ru: `Перегруз: всё важно, всё срочно, мозг завис.`, en: `Overload: everything is urgent, my brain freezes.`, t: `overwhelmed` },
      { ru: `Отсутствие азарта — без адреналина мотор не заводится.`, en: `No thrill — without adrenaline the engine won't start.`, t: `thrill` }
    ]
  },
  {
    q: { ru: `Когда вы наконец делаете дело, что вы чувствуете?`, en: `When you finally do it, what do you feel?` },
    o: [
      { ru: `«А точно ли достаточно хорошо?» — даже после завершения.`, en: `"Is it really good enough?" — even after it's done.`, t: `perfectionist` },
      { ru: `Облегчение и досаду: «зачем я так боялся(ась)».`, en: `Relief and annoyance: "why did I fear this so much".`, t: `fear` },
      { ru: `Истощение: я делал(а) всё и сразу до последнего.`, en: `Exhaustion: I did everything at once till the end.`, t: `overwhelmed` },
      { ru: `Кайф от гонки: «надо было раньше так не тянуть… а впрочем, было весело».`, en: `The rush: "should've started earlier... but that was fun".`, t: `thrill` }
    ]
  }
];

// ── Описание типов ───────────────────────────────────────────────────────────
const TYPE_INFO = {
  perfectionist: {
    name: { ru: `Перфекционист`, en: `The Perfectionist` },
    mech: { ru: `Установка «идеально или никак» парализует старт: первая версия кажется провалом, поэтому вы её не выпускаете.`, en: `The "perfect or nothing" rule paralyzes the start: a first draft feels like failure, so it never ships.` },
    tech: { ru: `Правило плохого черновика: первый вариант обязан быть неидеальным — это его работа. Таймер на 15 минут, правки только после.`, en: `The bad-draft rule: version one is supposed to be imperfect — that's its job. 15-minute timer, edits only after.` }
  },
  fear: {
    name: { ru: `Тревожный избегатель`, en: `The Anxious Avoider` },
    mech: { ru: `Избегание снимает тревогу на час и усиливает её на неделю: задача в голове разрастается до монстра.`, en: `Avoiding lowers anxiety for an hour and raises it for a week: the task grows into a monster in your head.` },
    tech: { ru: `Выпишите худший сценарий на бумагу и оцените его реальность по шкале 1–10. Затем один шаг, который нельзя сделать плохо.`, en: `Write the worst scenario down and rate how realistic it is, 1–10. Then one step that cannot be done badly.` }
  },
  overwhelmed: {
    name: { ru: `Перегруженный`, en: `The Overloaded` },
    mech: { ru: `Список из 30 пунктов парализует: мозг не видит точки входа и не начинает ни с чего.`, en: `A 30-item list paralyzes: the brain sees no entry point and starts nothing.` },
    tech: { ru: `Выберите одну навязчивую задачу и разрежьте на 3 части. Первая часть — действие с глаголом, на 5–10 минут.`, en: `Pick one nagging task, cut it into 3 pieces. Piece one is an action starting with a verb, 5–10 minutes.` }
  },
  thrill: {
    name: { ru: `Искатель азарта`, en: `The Thrill-Seeker` },
    mech: { ru: `Скучная задача не даёт дофамина, мозг ждёт дедлайн-адреналина — и получает его ценой качества и сна.`, en: `Boring tasks give no dopamine; the brain waits for deadline adrenaline — paying with quality and sleep.` },
    tech: { ru: `Обманите дедлайн: назначьте свой на день раньше с реальным последствием (расскажите другу). Гонка с таймером и рекордом.`, en: `Trick the deadline: set yours a day early with a real consequence (tell a friend). Race the timer, beat your record.` }
  }
};

// ── Логика теста ─────────────────────────────────────────────────────────────
const isEn = () => document.documentElement.lang === 'en';
const pick = (obj) => obj[isEn() ? 'en' : 'ru'];
const answers = {};

// URL приложения CutTails с параметрами источника (для квиза — выбранный тип)
function appUrl(type) {
  const params = new URLSearchParams();
  if (type) params.set('type', type);
  params.set('source', 'site-quiz');
  return CONFIG.demoUrl + '/?' + params.toString();
}

function renderQuiz() {
  const mount = document.getElementById('quizBlocks');
  if (!mount) return;

  QUIZ.forEach((item, qi) => {
    const block = document.createElement('div');
    block.className = 'qblock';

    const title = document.createElement('h3');
    title.textContent = `${qi + 1}. ${pick(item.q)}`;

    const opts = document.createElement('div');
    opts.className = 'opts';

    item.o.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = pick(opt);
      btn.setAttribute('aria-pressed', 'false');
      btn.addEventListener('click', () => {
        answers[qi] = opt.t;
        opts.querySelectorAll('button').forEach((b) => {
          b.classList.remove('chosen');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('chosen');
        btn.setAttribute('aria-pressed', 'true');
        if (Object.keys(answers).length === QUIZ.length) showResult();
      });
      opts.appendChild(btn);
    });

    block.appendChild(title);
    block.appendChild(opts);
    mount.appendChild(block);
  });
}

function showResult() {
  const counts = {};
  Object.values(answers).forEach((t) => { counts[t] = (counts[t] || 0) + 1; });
  const type = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
  const info = TYPE_INFO[type];
  const result = document.getElementById('quizResult');
  if (!info || !result) return;

  result.innerHTML = `
    <h3>${pick(info.name)}</h3>
    <p>${pick(info.mech)}</p>
    <div class="tech"><b>${isEn() ? 'First step:' : 'Первый шаг:'}</b> ${pick(info.tech)}</div>
    <p class="quiz-cta">
      <a class="btn btn-primary" href="${appUrl(type)}" target="_blank" rel="noopener">${isEn() ? 'Try it with the AI companion' : 'Попробовать с ИИ-компаньоном'}</a>
    </p>`;
  result.style.display = 'block';
  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

renderQuiz();

// ── Шлюз доступа (модалка с 3 путями: уведомить / бета / вход) ───────────────
(function () {
  var modal = document.getElementById('accessModal');
  if (!modal) return;

  var METRIKA_ID = 114655816;
  var lastFocused = null;

  function openAccess() {
    lastFocused = document.activeElement;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    var closeBtn = modal.querySelector('.ap-close');
    if (closeBtn) closeBtn.focus();
    if (typeof ym !== 'undefined') ym(METRIKA_ID, 'reachGoal', 'access_open');
  }

  function closeAccess() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocused) { lastFocused.focus(); lastFocused = null; }
  }

  document.querySelectorAll('.js-open-access').forEach(function (el) {
    el.addEventListener('click', function (e) { e.preventDefault(); openAccess(); });
  });

  var closeBtn = modal.querySelector('.ap-close');
  if (closeBtn) closeBtn.addEventListener('click', closeAccess);

  modal.addEventListener('click', function (e) { if (e.target === modal) closeAccess(); });

  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') { closeAccess(); return; }
    if (e.key === 'Tab') {
      var f = modal.querySelectorAll('button, a[href]');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  modal.querySelectorAll('.ap-access-card').forEach(function (card) {
    card.addEventListener('click', function () {
      var goal = card.getAttribute('data-goal');
      if (goal && typeof ym !== 'undefined') ym(METRIKA_ID, 'reachGoal', goal);
    });
  });
})();

