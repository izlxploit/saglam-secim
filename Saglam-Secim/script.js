/* ============================================================
   SAĞLAM SEÇİM – SPA Routing & Health Quiz
   ============================================================ */

/* ----- Constants ----- */
const VALID_TAB_IDS = [
  'home',
  'smoking',
  'alcohol',
  'lungs',
  'test',
  'advice',
  'statistics',
  'contact'
];

const RISK_THRESHOLDS = { LOW: 33, MEDIUM: 66 };
const CATEGORIES = ['smoking', 'alcohol', 'stress', 'lifestyle'];

const questions = [
  {
    category: 'smoking',
    text: 'Siqaret çəkirsinizmi?',
    options: [
      { text: 'Heç vaxt', icon: 'fa-ban', score: 0 },
      { text: 'Bəzən', icon: 'fa-smoking', score: 5 },
      { text: 'Hər gün', icon: 'fa-smoking', score: 10 }
    ]
  },
  {
    category: 'smoking',
    text: 'Gündə orta neçə siqaret çəkirsiniz?',
    options: [
      { text: 'Çəkmirəm', icon: 'fa-ban', score: 0 },
      { text: '1–5 ədəd', icon: 'fa-smoking', score: 5 },
      { text: '6+ ədəd', icon: 'fa-smoking', score: 10 }
    ]
  },
  {
    category: 'alcohol',
    text: 'Alkoqollu içki qəbul edirsinizmi?',
    options: [
      { text: 'Heç vaxt', icon: 'fa-ban', score: 0 },
      { text: 'Bəzən (ayda bir neçə dəfə)', icon: 'fa-wine-glass', score: 5 },
      { text: 'Tez-tez (həftədə bir neçə dəfə)', icon: 'fa-wine-bottle', score: 10 }
    ]
  },
  {
    category: 'alcohol',
    text: 'Bir oturumda neçə içki qəbul edirsiniz?',
    options: [
      { text: 'Heç birini / 1 içki', icon: 'fa-glass-water', score: 0 },
      { text: '2–3 içki', icon: 'fa-wine-glass', score: 5 },
      { text: '4+ içki', icon: 'fa-wine-bottle', score: 10 }
    ]
  },
  {
    category: 'stress',
    text: 'Stressli olanda nə edirsiniz?',
    options: [
      { text: 'İdman edirəm və ya gəzirəm', icon: 'fa-person-running', score: 0 },
      { text: 'Dostlarla danışıram', icon: 'fa-comments', score: 5 },
      { text: 'Siqaret/alkoqol və ya pis vərdiş', icon: 'fa-smoking', score: 10 },
      { text: 'Musiqi dinləyirəm', icon: 'fa-music', score: 0 }
    ]
  },
  {
    category: 'stress',
    text: 'Son bir ayda stress səviyyənizi necə qiymətləndirərdiniz?',
    options: [
      { text: 'Aşağı', icon: 'fa-face-smile', score: 0 },
      { text: 'Orta', icon: 'fa-face-meh', score: 5 },
      { text: 'Yüksək', icon: 'fa-face-frown', score: 10 }
    ]
  },
  {
    category: 'lifestyle',
    text: 'Həftədə neçə gün fiziki fəaliyyət edirsiniz?',
    options: [
      { text: '5+ gün', icon: 'fa-dumbbell', score: 0 },
      { text: '2–4 gün', icon: 'fa-person-walking', score: 5 },
      { text: 'Heç vaxt', icon: 'fa-couch', score: 10 }
    ]
  },
  {
    category: 'lifestyle',
    text: 'Gündə orta neçə saat yatırsınız?',
    options: [
      { text: '7–8 saat', icon: 'fa-bed', score: 0 },
      { text: '5–6 saat', icon: 'fa-moon', score: 5 },
      { text: '4 saatdan az', icon: 'fa-battery-quarter', score: 10 }
    ]
  },
  {
    category: 'lifestyle',
    text: 'Gündəlik qidalanma vərdişləriniz necədir?',
    options: [
      { text: 'Balanslı (meyvə, tərəvəz, su)', icon: 'fa-apple-whole', score: 0 },
      { text: 'Qismən balanslı', icon: 'fa-bowl-food', score: 5 },
      { text: 'Qeyri-sağlam (fast food, şirniyyat)', icon: 'fa-burger', score: 10 }
    ]
  },
  {
    category: 'smoking',
    text: 'Pasiv siqaretə (tütün tüstüsünə) məruz qalırsınızmı?',
    options: [
      { text: 'Heç vaxt / nadir hallarda', icon: 'fa-ban', score: 0 },
      { text: 'Bəzən (iş yeri, ev)', icon: 'fa-smoking', score: 5 },
      { text: 'Tez-tez', icon: 'fa-smoking', score: 10 }
    ]
  }
];

const categoryMaxScores = CATEGORIES.reduce((acc, cat) => {
  acc[cat] = questions.filter((q) => q.category === cat).length * 10;
  return acc;
}, {});

const TOTAL_MAX_SCORE = questions.length * 10;

const CATEGORY_RECOMMENDATIONS = {
  smoking: {
    low: 'Siqaretə münasibətiniz əladır — bu intizamı qoruyun və ətrafınız üçün sağlam seçimlərin nümunəsi olun.',
    medium:
      'Siqaret riskiniz ortadır. Həftəlik siqaret sayını mərhələli azaldın və siqaret anlarını gəzinti və ya dərin nəfəs ilə əvəz edin.',
    high:
      'Siqaret istifadəniz yüksək risk daşıyır. Təcili olaraq bu vərdişi dayandırmaq və UNEC Psixologiya Mərkəzi ilə əlaqə saxlayaraq dəstək almaq gələcəyiniz üçün həyati əhəmiyyət daşıyır.'
  },
  alcohol: {
    low: 'Alkoqol istifadəniz sağlam həddədir. Spirtsiz günləri davam etdirin və sosial tədbirlərdə məsuliyyətli seçimlər edin.',
    medium:
      'Alkoqol riskiniz ortadır. Həftədə 3–4 spirtsiz gün planlaşdırın və bir oturumda içki sayını 1–2 ilə məhdudlaşdırın.',
    high:
      'Alkoqol istifadəniz yüksək təhlükə yaradır. İstifadəni dərhal azaldın və həkim və ya UNEC Psixologiya Mərkəzindən peşəkar dəstək alın.'
  },
  stress: {
    low: 'Stressi yaxşı idarə edirsiniz. Gündəlik qısa sakitlik anları bu balansı qorumağa kömək edəcək.',
    medium:
      'Stress riskiniz ortadır. Gündə 30 dəqiqə açıq havada gəzin və 4-7-8 nəfəs texnikası ilə gərginliyi azaldın.',
    high:
      'Stress səviyyəniz yüksəkdir və digər pis vərdişləri gücləndirə bilər. UNEC Psixologiya Mərkəzinə müraciət edərək peşəkar dəstək alın.'
  },
  lifestyle: {
    low: 'Həyat tərziniz güclüdür. Müntəzəm hərəkət, balanslı qidalanma və 7–8 saat yuxunu davam etdirin.',
    medium:
      'Həyat tərzi riskiniz ortadır. Həftədə 5 gün 30 dəqiqəlik fəaliyyət və daha sağlam qida ilə kiçik addımlar atın.',
    high:
      'Həyat tərziniz yüksək risk göstərir. Bu gün həkimə müraciət edin, gündəlik hərəkəti artırın və emal olunmuş qidalardan uzaqlaşın.'
  }
};

const OVERALL_LOW_RECOMMENDATION =
  'Ümumi nəticəniz çox müsbətdir! Bu yolu qoruyun, nailiyyətlərinizi qeyd edin və sağlam həyat tərzini ətrafınızla paylaşın.';

/* ----- App state ----- */
const quizState = {
  currentQuestionIndex: 0,
  userAnswers: new Array(questions.length).fill(null),
  finished: false,
  scores: {
    totalScore: 0,
    smoking: 0,
    alcohol: 0,
    stress: 0,
    lifestyle: 0
  }
};

/* ----- DOM cache (lazy) ----- */
let dom = null;

function getDom() {
  if (dom) return dom;

  dom = {
    tabSections: document.querySelectorAll('.tab-content'),
    navLinks: document.querySelectorAll('.main-nav .nav-link'),
    tabTriggers: document.querySelectorAll(
      '.main-nav a[data-tab], a.logo[data-tab], button[data-tab], .footer-links a[data-tab], a.btn-support[data-tab]'
    ),
    quiz: {
      questionTag: document.getElementById('questionTag'),
      questionText: document.getElementById('questionText'),
      optionsGrid: document.getElementById('optionsGrid'),
      prevBtn: document.getElementById('prevBtn'),
      nextBtn: document.getElementById('nextBtn'),
      questionNav: document.querySelector('.question-nav'),
      quizActive: document.getElementById('quizActive'),
      quizComplete: document.getElementById('quizComplete'),
      stepResult: document.getElementById('stepResult'),
      stepAdvice: document.getElementById('stepAdvice')
    },
    results: {
      riskSummary: document.getElementById('riskSummary'),
      riskIcon: document.getElementById('riskIcon'),
      riskLevel: document.getElementById('riskLevel'),
      riskMessage: document.getElementById('riskMessage'),
      scoreValue: document.getElementById('scoreValue'),
      scoreBarFill: document.getElementById('scoreBarFill')
    },
    recommendationsList: document.getElementById('recommendationsList'),
    recommendationsSection: document.getElementById('recommendationsSection'),
    contactForm: document.querySelector('.contact-form')
  };

  return dom;
}

/* ============================================================
   ROUTING (hash-based SPA)
   ============================================================ */

function isValidTab(tabId) {
  return VALID_TAB_IDS.includes(tabId);
}

function resolveTabId(hash) {
  const tabId = (hash || '').replace(/^#/, '');
  return isValidTab(tabId) ? tabId : 'home';
}

/** Hash-dən tab ID; DOMContentLoaded-dan əvvəl işləyir */
function getTabFromHash() {
  return resolveTabId(window.location.hash);
}

function setLocationHash(tabId) {
  const newHash = `#${tabId}`;
  if (window.location.hash === newHash) return;

  if (history.replaceState) {
    history.replaceState(null, '', newHash);
  } else {
    window.location.hash = tabId;
  }
}

function clearInitialTabHint() {
  document.documentElement.removeAttribute('data-initial-tab');
}

/**
 * Tab UI-ni yeniləyir.
 * @param {string} tabId
 * @param {{ updateHash?: boolean, scroll?: boolean }} options
 */
function showTab(tabId, { updateHash = false, scroll = false } = {}) {
  const resolvedId = isValidTab(tabId) ? tabId : 'home';
  const { tabSections, navLinks } = getDom();

  tabSections.forEach((section) => section.classList.remove('active-section'));
  navLinks.forEach((link) => link.classList.remove('active'));

  const targetSection = document.getElementById(resolvedId);
  if (targetSection) {
    targetSection.classList.add('active-section');
  }

  const activeNav = document.querySelector(`.main-nav .nav-link[data-tab="${resolvedId}"]`);
  if (activeNav) {
    activeNav.classList.add('active');
  }

  clearInitialTabHint();

  if (updateHash) {
    setLocationHash(resolvedId);
  }

  if (scroll) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

function closeMobileMenu() {
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');

  if (nav) nav.classList.remove('is-open');
  if (toggle) toggle.setAttribute('aria-expanded', 'false');
  document.body.classList.remove('nav-open');
}

function openMobileMenu() {
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');

  if (nav) nav.classList.add('is-open');
  if (toggle) toggle.setAttribute('aria-expanded', 'true');
  document.body.classList.add('nav-open');
}

function toggleMobileMenu() {
  const nav = document.getElementById('mainNav');
  if (nav?.classList.contains('is-open')) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');

  if (!toggle || !nav) return;

  toggle.addEventListener('click', toggleMobileMenu);

  nav.querySelectorAll('a[data-tab]').forEach((link) => {
    link.addEventListener('click', () => {
      closeMobileMenu();
    });
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
      closeMobileMenu();
    }
  });
}

function handleNavigation(tabId, options = {}) {
  const { updateHash = true, scroll = true } = options;
  closeMobileMenu();
  showTab(tabId, { updateHash, scroll });
}

function isExternalLink(link) {
  const href = link.getAttribute('href') || '';
  return /^https?:\/\//i.test(href);
}

function onRouteChange() {
  showTab(getTabFromHash(), { updateHash: false, scroll: false });
}

function initRouting() {
  const tabId = getTabFromHash();
  showTab(tabId, { updateHash: false, scroll: false });

  const rawHash = window.location.hash.replace(/^#/, '');
  if (rawHash && !isValidTab(rawHash)) {
    setLocationHash('home');
  }

  const { tabTriggers } = getDom();
  tabTriggers.forEach((link) => {
    link.addEventListener('click', (e) => {
      if (link.closest('.social-icons') || isExternalLink(link)) {
        return;
      }
      e.preventDefault();
      if (link.dataset.tab) {
        handleNavigation(link.dataset.tab);
      }
    });
  });

  window.addEventListener('hashchange', onRouteChange);
  window.addEventListener('popstate', onRouteChange);
}

/* ============================================================
   QUIZ – Helpers
   ============================================================ */

function scoreToColor(score) {
  if (score === 0) return 'icon-green';
  if (score <= 5) return 'icon-yellow';
  return 'icon-red';
}

function normalizeTo100(rawScore, maxScore) {
  if (maxScore === 0) return 0;
  return Math.round((rawScore / maxScore) * 100);
}

function getRiskLevel(percent) {
  if (percent <= RISK_THRESHOLDS.LOW) {
    return {
      key: 'low',
      label: 'Aşağı Risk',
      fillClass: 'fill-low',
      statusClass: 'status-low',
      icon: 'fa-shield-halved',
      message:
        'Təbrik edirik! Sağlam həyat tərziniz risk səviyyənizi aşağı saxlayır. Bu yolu davam etdirin!'
    };
  }
  if (percent <= RISK_THRESHOLDS.MEDIUM) {
    return {
      key: 'medium',
      label: 'Orta Risk',
      fillClass: 'fill-medium',
      statusClass: 'status-medium',
      icon: 'fa-circle-exclamation',
      message:
        'Bəzi sahələrdə diqqətli olmağınız lazımdır. Kiçik dəyişikliklər riskinizi əhəmiyyətli dərəcədə azalda bilər.'
    };
  }
  return {
    key: 'high',
    label: 'Yüksək Risk',
    fillClass: 'fill-high',
    statusClass: 'status-high',
    icon: 'fa-triangle-exclamation',
    message:
      'Sağlamlıq riskiniz yüksəkdir. Peşəkar dəstək almağı və zərərli vərdişləri tərgitməyi düşünün.'
  };
}

function getCategoryRiskKey(category) {
  const percent = normalizeTo100(
    quizState.scores[category],
    categoryMaxScores[category]
  );
  return getRiskLevel(percent).key;
}

function getRecommendationForCategory(category, riskKey) {
  return CATEGORY_RECOMMENDATIONS[category]?.[riskKey] ?? '';
}

/* ============================================================
   QUIZ – UI
   ============================================================ */

function renderQuestion(index) {
  const { quiz } = getDom();
  if (!quiz.questionTag || !quiz.optionsGrid) return;

  const q = questions[index];

  quiz.questionTag.textContent = `SUAL ${index + 1} / ${questions.length}`;
  quiz.questionText.textContent = q.text;

  quiz.optionsGrid.innerHTML = q.options
    .map(
      (opt, i) => `
      <div class="option-box" data-index="${i}">
        <i class="fa-solid ${opt.icon} option-icon ${scoreToColor(opt.score)}"></i>
        <span class="option-text">${opt.text}</span>
      </div>
    `
    )
    .join('');

  quiz.optionsGrid.querySelectorAll('.option-box').forEach((box) => {
    box.addEventListener('click', () => selectOption(box, index));
  });

  restoreSelection(index);
  updateQuizNavButtons();
}

function restoreSelection(index) {
  const { quiz } = getDom();
  const saved = quizState.userAnswers[index];

  if (saved === null) {
    if (quiz.nextBtn) quiz.nextBtn.disabled = true;
    return;
  }

  const box = quiz.optionsGrid?.querySelector(`[data-index="${saved}"]`);
  if (box) box.classList.add('selected');
  if (quiz.nextBtn) quiz.nextBtn.disabled = false;
}

function selectOption(box, questionIndex) {
  const { quiz } = getDom();
  if (!quiz.optionsGrid) return;

  quiz.optionsGrid.querySelectorAll('.option-box').forEach((b) => b.classList.remove('selected'));
  box.classList.add('selected');
  quizState.userAnswers[questionIndex] = parseInt(box.dataset.index, 10);
  if (quiz.nextBtn) quiz.nextBtn.disabled = false;
}

function updateQuizNavButtons() {
  const { quiz } = getDom();
  if (!quiz.prevBtn || !quiz.nextBtn) return;

  const isFirst = quizState.currentQuestionIndex === 0;
  const isLast = quizState.currentQuestionIndex === questions.length - 1;

  quiz.prevBtn.classList.toggle('hidden', isFirst);
  if (quiz.questionNav) {
    quiz.questionNav.classList.toggle('has-prev', !isFirst);
  }

  quiz.nextBtn.innerHTML = isLast
    ? 'Bitir <i class="fa-solid fa-check"></i>'
    : 'Növbəti sual <i class="fa-solid fa-arrow-right"></i>';

  quiz.nextBtn.disabled = quizState.userAnswers[quizState.currentQuestionIndex] === null;
}

function goToNextQuestion() {
  if (quizState.userAnswers[quizState.currentQuestionIndex] === null) return;

  if (quizState.currentQuestionIndex < questions.length - 1) {
    quizState.currentQuestionIndex += 1;
    renderQuestion(quizState.currentQuestionIndex);
  } else {
    finishQuiz();
  }
}

function goToPrevQuestion() {
  if (quizState.currentQuestionIndex > 0) {
    quizState.currentQuestionIndex -= 1;
    renderQuestion(quizState.currentQuestionIndex);
  }
}

function showCompletionState() {
  const { quiz, recommendationsSection } = getDom();

  if (quiz.stepResult) quiz.stepResult.classList.add('active');
  if (quiz.stepAdvice) quiz.stepAdvice.classList.add('active');
  if (quiz.quizActive) quiz.quizActive.classList.add('hidden');
  if (quiz.quizComplete) quiz.quizComplete.classList.remove('hidden');
  if (recommendationsSection) recommendationsSection.classList.remove('hidden');
}

/* ============================================================
   QUIZ – Results & Recommendations
   ============================================================ */

function calculateScores() {
  const { scores } = quizState;
  scores.totalScore = 0;
  CATEGORIES.forEach((cat) => {
    scores[cat] = 0;
  });

  quizState.userAnswers.forEach((optionIndex, qIndex) => {
    if (optionIndex === null) return;
    const q = questions[qIndex];
    const optionScore = q.options[optionIndex].score;
    scores.totalScore += optionScore;
    scores[q.category] += optionScore;
  });
}

function updateOverallResults() {
  const { results } = getDom();
  if (!results.riskSummary) return;

  const totalPercent = normalizeTo100(quizState.scores.totalScore, TOTAL_MAX_SCORE);
  const risk = getRiskLevel(totalPercent);

  results.riskSummary.className = `risk-summary risk-${risk.key}`;
  results.riskIcon.className = `risk-icon risk-${risk.key}`;
  results.riskIcon.innerHTML = `<i class="fa-solid ${risk.icon}"></i>`;
  results.riskLevel.className = `risk-level risk-${risk.key}`;
  results.riskLevel.textContent = risk.label;
  results.riskMessage.textContent = risk.message;
  results.scoreValue.textContent = `${totalPercent} / 100`;
  results.scoreBarFill.style.width = `${totalPercent}%`;
  results.scoreBarFill.className = `score-bar-fill ${risk.fillClass}`;
}

function updateCategoryAnalysis() {
  CATEGORIES.forEach((cat) => {
    const percent = normalizeTo100(quizState.scores[cat], categoryMaxScores[cat]);
    const risk = getRiskLevel(percent);

    const statusEl = document.getElementById(`status-${cat}`);
    const progressEl = document.getElementById(`progress-${cat}`);

    if (statusEl) {
      statusEl.textContent = risk.label;
      statusEl.className = `status-badge ${risk.statusClass}`;
    }
    if (progressEl) {
      progressEl.style.width = `${percent}%`;
      progressEl.className = `progress-fill ${risk.fillClass}`;
    }
  });
}

function calculateResults() {
  calculateScores();
  updateOverallResults();
  updateCategoryAnalysis();
}

function renderRecommendations() {
  const { recommendationsList } = getDom();
  if (!recommendationsList) return;

  const tips = [];

  CATEGORIES.forEach((category) => {
    const riskKey = getCategoryRiskKey(category);
    const tip = getRecommendationForCategory(category, riskKey);
    if (tip) tips.push(tip);
  });

  const allLow = CATEGORIES.every((cat) => getCategoryRiskKey(cat) === 'low');
  if (allLow) {
    tips.push(OVERALL_LOW_RECOMMENDATION);
  }

  recommendationsList.innerHTML = tips
    .map(
      (tip) =>
        `<li><i class="fa-solid fa-circle-check" aria-hidden="true"></i><span>${tip}</span></li>`
    )
    .join('');
}

function finishQuiz() {
  if (quizState.finished) return;
  quizState.finished = true;

  calculateResults();
  renderRecommendations();
  showCompletionState();
}

function initQuiz() {
  const { quiz } = getDom();
  if (!quiz.questionTag || !quiz.nextBtn) return;

  quiz.prevBtn?.addEventListener('click', goToPrevQuestion);
  quiz.nextBtn.addEventListener('click', goToNextQuestion);

  renderQuestion(quizState.currentQuestionIndex);
}

function initContactForm() {
  const { contactForm } = getDom();
  if (!contactForm) return;

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
  });
}

/* ============================================================
   APP INIT
   ============================================================ */

function initApp() {
  initRouting();
  initMobileNav();
  initQuiz();
  initContactForm();
}

document.addEventListener('DOMContentLoaded', initApp);
