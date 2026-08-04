import { lessons, scenarios, glossary, helperKnowledge } from './content.js';

const root = document.getElementById('root');
const avatar = './src/assets/tom-avatar.png';
const iconMap = {
  home:'fa-house', lessons:'fa-book-open', practice:'fa-pencil', quizzes:'fa-circle-question', safety:'fa-shield-halved',
  tools:'fa-id-card', progress:'fa-chart-column', settings:'fa-gear', help:'fa-life-ring', arrowRight:'fa-arrow-right',
  arrowLeft:'fa-arrow-left', speaker:'fa-volume-high', speakerOff:'fa-volume-xmark', check:'fa-circle-check', lock:'fa-lock',
  tip:'fa-lightbulb', fire:'fa-fire', trophy:'fa-trophy', user:'fa-circle-user', email:'fa-envelope', robot:'fa-robot',
  key:'fa-key', cookie:'fa-cookie-bite', money:'fa-dollar-sign', flag:'fa-flag', eye:'fa-eye', phone:'fa-mobile-screen-button',
  map:'fa-location-dot', mic:'fa-microphone', camera:'fa-camera', bell:'fa-bell', warning:'fa-triangle-exclamation',
  wrong:'fa-circle-xmark', search:'fa-magnifying-glass', chat:'fa-comments', send:'fa-paper-plane', text:'fa-font',
  download:'fa-download', menu:'fa-bars', close:'fa-xmark', star:'fa-star', squareCheck:'fa-square-check', square:'fa-square',
  info:'fa-circle-info', trash:'fa-trash', pause:'fa-circle-pause', bookmark:'fa-bookmark', desktop:'fa-desktop',
  apple:'fa-apple', android:'fa-android'
};
const brandIcons = new Set(['apple','android']);
const lessonIconKeys = ['user','email','tools','eye','key','robot','cookie','money','flag','safety'];
const navItems = [
  ['home','Home'],['lessons','Lessons'],['practice','Practice'],['quizzes','Quizzes'],['safety','Safety Center'],
  ['tools','Account Tools'],['progress','Progress'],['settings','Settings']
];

const defaults = {
  completedLessons: [], passedQuizzes: [], scenarioResults: {}, points: 0,
  textScale: 1, highContrast: false, reducedMotion: false, speechRate: 0.9,
  streak: 1, bookmarks: [], installBannerDismissed: false
};

const ui = {
  view: 'home', lessonId: 1, lessonPage: 0, quizAnswer: null, quizChecked: false,
  scenarioIndex: 0, scenarioAnswer: null, scenarioChecked: false,
  mobileNav: false, helperOpen: false, installOpen: false, helperInput: '', search: '', speaking: false,
  helperMessages: [{ role:'guide', text:'Ask me about accounts, passwords, permissions, scams, cookies, or subscriptions. My answers come from this course.' }]
};
let state = loadState();
let deferredInstallPrompt = null;
let installCompleted = false;

const queryView = new URLSearchParams(location.search).get('view');
if (queryView && ['home','lessons','practice','quizzes','safety','tools','progress','settings','help'].includes(queryView)) ui.view = queryView;

function isStandalone() {
  // Microsoft Store build runs inside Electron and is always installed
  if (/electron/i.test(navigator.userAgent)) return true;
  return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
function isIos() { return /iphone|ipad|ipod/i.test(navigator.userAgent); }
function isAndroid() { return /android/i.test(navigator.userAgent); }
function isFireTablet() { return /silk|kindle|kf[a-z]{2,}/i.test(navigator.userAgent); }
function isSecureInstallContext() { return window.isSecureContext || ['localhost','127.0.0.1'].includes(location.hostname); }
function installPlatformLabel() {
  if (isFireTablet()) return 'Fire tablet';
  if (isIos()) return 'iPhone or iPad';
  if (isAndroid()) return 'Android phone or tablet';
  return 'this device';
}

function loadState() {
  try { return { ...defaults, ...(JSON.parse(localStorage.getItem('toms-guide-state')) || {}) }; }
  catch { return { ...defaults }; }
}
function saveState() {
  localStorage.setItem('toms-guide-state', JSON.stringify(state));
  applySettings();
}
function applySettings() {
  document.documentElement.style.setProperty('--text-scale', state.textScale);
  document.body.classList.toggle('high-contrast', state.highContrast);
  document.body.classList.toggle('reduce-motion', state.reducedMotion);
}
function icon(key, size=20, extra='') {
  const family = brandIcons.has(key) ? 'fa-brands' : (key === 'square' ? 'fa-regular' : 'fa-solid');
  return `<i aria-hidden="true" class="${family} ${iconMap[key] || 'fa-circle'} app-icon ${extra}" style="font-size:${size}px"></i>`;
}
function pct() { return Math.round((state.completedLessons.length / lessons.length) * 100); }
function currentLesson() { return lessons.find(l => l.id === ui.lessonId) || lessons[0]; }
function nextLesson() { return lessons.find(l => !state.completedLessons.includes(l.id)) || lessons.at(-1); }
function esc(value='') { return value.replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch])); }
function button(label, action, kind='primary-button', extra='') { return `<button class="${kind}" data-action="${action}" ${extra}>${label}</button>`; }


function installBanner() {
  if (isStandalone() || state.installBannerDismissed || installCompleted) return '';
  const ready = isSecureInstallContext();
  return `<section class="install-banner" aria-label="Install Tom's Internet Guide">
    <div class="install-banner-icon">${icon('download',26)}</div>
    <div><strong>Put Tom’s Guide on ${installPlatformLabel()}</strong><p>${ready?'Install it for one-tap access and offline lessons.':'Phone installation becomes available from the secure HTTPS link.'}</p></div>
    <div class="install-banner-actions"><button class="secondary-button" data-action="open-install-guide">How to Install</button><button class="icon-button install-dismiss" data-action="dismiss-install-banner" aria-label="Dismiss installation message">${icon('close',18)}</button></div>
  </section>`;
}

function installModal() {
  const standalone = isStandalone() || installCompleted;
  const secure = isSecureInstallContext();
  let title = 'Install Tom’s Internet Guide';
  let body = '';
  let primary = '';

  if (standalone) {
    body = `<div class="install-success">${icon('check',42)}<div><strong>The app is installed.</strong><p>Open it from the Home Screen, app list, Start Menu, or desktop shortcut.</p></div></div>`;
  } else if (!secure) {
    body = `<div class="install-warning">${icon('warning',34)}<div><strong>A secure link is required.</strong><p>Phone installation and offline mode work after this package is placed on an HTTPS website. A downloaded HTML file cannot register the offline service worker.</p></div></div>`;
  } else if (deferredInstallPrompt) {
    body = `<ol class="install-steps"><li><span>1</span><p>Tap <strong>Install Now</strong>.</p></li><li><span>2</span><p>Confirm the installation when your browser asks.</p></li><li><span>3</span><p>Open Tom’s Guide from the new app icon.</p></li></ol>`;
    primary = `<button class="primary-button install-primary" data-action="install-app">Install Now</button>`;
  } else if (isIos()) {
    body = `<ol class="install-steps"><li><span>1</span><p>Open this page in <strong>Safari</strong>.</p></li><li><span>2</span><p>Tap the <strong>Share</strong> button—the square with an upward arrow.</p></li><li><span>3</span><p>Scroll and choose <strong>Add to Home Screen</strong>.</p></li><li><span>4</span><p>Tap <strong>Add</strong>. Tom’s Guide will appear like an app.</p></li></ol>`;
  } else if (isFireTablet()) {
    body = `<ol class="install-steps"><li><span>1</span><p>Open this page in the <strong>Silk browser</strong>.</p></li><li><span>2</span><p>Open the browser menu.</p></li><li><span>3</span><p>Choose <strong>Add to Home</strong>, <strong>Add to Home Screen</strong>, or <strong>Install</strong>.</p></li><li><span>4</span><p>Confirm the name and icon.</p></li></ol>`;
  } else if (isAndroid()) {
    body = `<ol class="install-steps"><li><span>1</span><p>Open this page in <strong>Chrome</strong>.</p></li><li><span>2</span><p>Tap the three-dot browser menu.</p></li><li><span>3</span><p>Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</p></li><li><span>4</span><p>Tap <strong>Install</strong> to add the app icon.</p></li></ol>`;
  } else {
    body = `<ol class="install-steps"><li><span>1</span><p>Open the browser menu.</p></li><li><span>2</span><p>Choose <strong>Install app</strong> or <strong>Add to Home Screen</strong>.</p></li><li><span>3</span><p>Confirm the installation.</p></li></ol>`;
  }

  return `<div class="install-overlay" role="dialog" aria-modal="true" aria-labelledby="install-title">
    <div class="install-sheet">
      <div class="install-sheet-header"><div>${icon('download',28)}<div><h2 id="install-title">${title}</h2><p>${installPlatformLabel()}</p></div></div><button data-action="close-install-guide" aria-label="Close installation guide">${icon('close',24)}</button></div>
      <div class="install-sheet-body">${body}${primary}<p class="install-note">Progress stays on this device. No Tom’s Guide account is required.</p></div>
    </div>
  </div>`;
}

function shell(content) {
  const nav = navItems.map(([id,label]) => `<button data-action="navigate" data-view="${id}" class="${ui.view===id?'active':''}">${icon(id,23)}<span>${label}</span></button>`).join('');
  return `
    <div class="app-shell">
      <button class="nav-scrim ${ui.mobileNav?'show':''}" data-action="close-nav" aria-label="Close menu"></button>
      <aside class="sidebar ${ui.mobileNav?'open':''}">
        <div class="brand-block"><div><p class="brand-title">Tom’s</p><p class="brand-title">Internet Guide</p></div><button class="mobile-close" data-action="close-nav" aria-label="Close menu">${icon('close',24)}</button></div>
        <img class="tom-avatar" src="${avatar}" alt="Friendly illustration of Tom in a country hat" />
        <p class="welcome-small">Welcome back,<br><strong>Tom!</strong></p>
        <nav aria-label="Main navigation">${nav}</nav>
        <button class="need-help" data-action="navigate" data-view="help">${icon('help',22)} Need Help?</button>
      </aside>
      <main class="main-content">
        <header class="topbar">
          <button class="menu-button" data-action="open-nav" aria-label="Open menu">${icon('menu',26)}</button>
          <div class="topbar-spacer"></div>
          <div class="top-stats"><span>${icon('fire',22)} ${state.streak} day streak</span><span>${icon('trophy',22)} ${state.points} points</span></div>
          <button class="top-help" data-action="open-helper">${icon('chat',22)} <span>Ask the Guide</span></button>
        </header>
        ${content}
      </main>
      <button class="floating-help" data-action="open-helper" aria-label="Open course helper">${icon('chat',28)}<span>Ask the Guide</span></button>
      ${ui.helperOpen ? helperPanel() : ''}
      ${ui.installOpen ? installModal() : ''}
    </div>`;
}

function dashboard() {
  const next = nextLesson();
  const rows = lessons.slice(0,5).map((lesson,index) => {
    const complete = state.completedLessons.includes(lesson.id);
    const status = complete ? icon('check',24,'status complete') : lesson.id <= next.id ? icon('arrowRight',22,'status') : icon('lock',22,'status locked');
    return `<button data-action="open-lesson" data-id="${lesson.id}" class="${lesson.id===next.id?'current':''}">
      <span class="lesson-badge ${lesson.color}">${lesson.id}</span>${icon(lessonIconKeys[index],23,'row-icon')}<span class="row-title">${lesson.title}</span><span class="row-description">${lesson.short}</span>${status}</button>`;
  }).join('');
  return `<div class="page dashboard-page">
    <section class="page-heading"><div><p class="eyebrow">TOM’S INTERNET GUIDE</p><h1>Learn. Understand. Stay Safe.</h1><p>Understand internet accounts, apps, and your information—one practical decision at a time.</p></div></section>
    ${installBanner()}
    <div class="dashboard-grid">
      <div class="dashboard-main">
        <section><div class="section-heading"><h2>Continue Learning</h2></div>
          <div class="continue-panel"><div class="lesson-visual purple">${icon('user',72)}${icon('safety',36)}</div>
            <div class="continue-copy"><span class="lesson-number">Lesson ${next.id}</span><h2>${next.title}</h2><p>${next.short}</p><div class="mini-progress"><span style="width:${state.completedLessons.includes(next.id)?100:15}%"></span></div></div>
            ${button(`Continue Lesson ${icon('arrowRight',20)}`,'open-next-lesson')}
          </div>
        </section>
        <section class="course-lessons"><div class="section-heading"><h2>Course Lessons</h2><button class="text-button" data-action="navigate" data-view="lessons">View All Lessons ${icon('arrowRight',18)}</button></div><div class="lesson-list compact">${rows}</div></section>
      </div>
      <aside class="dashboard-side">
        <section class="progress-card"><h2>Your Progress</h2><div class="progress-number"><strong>${pct()}%</strong><span>Course complete</span></div><div class="large-progress"><span style="width:${pct()}%"></span></div>
          <dl><div><dt>${icon('lessons',21)} Lessons completed</dt><dd>${state.completedLessons.length} / ${lessons.length}</dd></div><div><dt>${icon('squareCheck',21)} Quizzes passed</dt><dd>${state.passedQuizzes.length} / ${lessons.length}</dd></div><div><dt>${icon('trophy',21)} Points earned</dt><dd>${state.points}</dd></div></dl></section>
        <section class="tip-card"><div class="tip-title">${icon('tip',30)}<h2>Daily Tip</h2></div><p>Never share a verification code from your phone or email unless you personally started the action.</p><button class="secondary-button" data-action="navigate" data-view="safety">Learn More</button></section>
      </aside>
    </div>
    <section class="quick-actions"><button data-action="navigate" data-view="practice">${icon('practice',28)}<span><strong>Practice a Real Scenario</strong><small>Make a safe choice and see why.</small></span>${icon('arrowRight',22)}</button><button data-action="navigate" data-view="tools">${icon('tools',28)}<span><strong>Use an Account Checklist</strong><small>Review a request before you approve it.</small></span>${icon('arrowRight',22)}</button></section>
  </div>`;
}

function lessonsView() {
  const filtered = lessons.filter(l => `${l.title} ${l.short} ${l.category}`.toLowerCase().includes(ui.search.toLowerCase()));
  const cards = filtered.map((lesson,index) => {
    const complete = state.completedLessons.includes(lesson.id), passed = state.passedQuizzes.includes(lesson.id);
    return `<article class="lesson-card"><div class="catalog-icon ${lesson.color}">${icon(lessonIconKeys[index],36)}</div><div class="catalog-copy"><span class="lesson-number">Lesson ${lesson.id} · ${lesson.minutes} min</span><h2>${lesson.title}</h2><p>${lesson.short}</p><div class="catalog-status"><span class="${complete?'done':''}">${icon(complete?'check':'lessons',18)} ${complete?'Lesson complete':'Lesson not complete'}</span><span class="${passed?'done':''}">${icon(passed?'check':'quizzes',18)} ${passed?'Quiz passed':'Quiz not passed'}</span></div></div><button class="primary-button" data-action="open-lesson" data-id="${lesson.id}">${complete?'Review Lesson':'Start Lesson'} ${icon('arrowRight',19)}</button></article>`;
  }).join('');
  return `<div class="page"><section class="page-heading split-heading"><div><p class="eyebrow">COMPLETE COURSE</p><h1>Lessons</h1><p>Start at the beginning or open the subject that matters today.</p></div><label class="search-box">${icon('search',22)}<input id="lesson-search" value="${esc(ui.search)}" placeholder="Search lessons" aria-label="Search lessons"></label></section><div class="lesson-catalog">${cards || '<p>No lessons match that search.</p>'}</div></div>`;
}

function lessonView() {
  const lesson = currentLesson();
  const total = lesson.sections.length + 1;
  const takeaway = ui.lessonPage === lesson.sections.length;
  const section = lesson.sections[ui.lessonPage];
  const body = takeaway ? `<div class="takeaway-panel">${icon('safety',64)}<p class="eyebrow">KEY TAKEAWAY</p><h2>${lesson.takeaway}</h2><ul><li>Pause before sharing information.</li><li>Use the official app or website.</li><li>Ask whether the request matches the service.</li></ul></div>` : `<h2>${section.heading}</h2>${section.paragraphs.map(p=>`<p>${p}</p>`).join('')}${ui.lessonPage===0?`<div class="plain-language-box">${icon('info',28)}<div><strong>Plain-language comparison</strong><p>Think of an account as a digital identity card plus a storage locker. It tells the service who you are and which information belongs to you.</p></div></div>`:''}`;
  return `<div class="page lesson-page"><div class="lesson-toolbar"><button class="back-button" data-action="navigate" data-view="lessons">${icon('arrowLeft',20)} Back to Lessons</button><span>Lesson ${lesson.id} of ${lessons.length}</span><div><button class="icon-button" data-action="bookmark" aria-label="Bookmark lesson">${icon('bookmark',23)}</button><button class="listen-button" data-action="speak-lesson">${icon(ui.speaking?'speakerOff':'speaker',22)} ${ui.speaking?'Stop':'Read Aloud'}</button></div></div><div class="lesson-progress"><span style="width:${((ui.lessonPage+1)/total)*100}%"></span></div><article class="lesson-reading"><div class="lesson-kicker"><span class="lesson-badge ${lesson.color}">${lesson.id}</span>${lesson.category}</div><h1>${lesson.title}</h1>${body}</article><div class="lesson-footer"><button class="secondary-button" data-action="previous-page" ${ui.lessonPage===0?'disabled':''}>${icon('arrowLeft',20)} Previous</button><span>Page ${ui.lessonPage+1} of ${total}</span>${takeaway?`<button class="primary-button" data-action="complete-lesson">${state.completedLessons.includes(lesson.id)?'Retake Quiz':'Complete & Take Quiz'} ${icon('arrowRight',20)}</button>`:`<button class="primary-button" data-action="next-page">Next ${icon('arrowRight',20)}</button>`}</div></div>`;
}

function lessonQuizView() {
  const lesson = currentLesson();
  const correct = ui.quizAnswer === lesson.quiz.answer;
  const options = lesson.quiz.options.map((opt,index)=>{
    const selected = ui.quizAnswer===index, showCorrect=ui.quizChecked&&index===lesson.quiz.answer, showWrong=ui.quizChecked&&selected&&!correct;
    return `<button data-action="choose-quiz" data-index="${index}" class="${selected?'selected':''} ${showCorrect?'correct':''} ${showWrong?'wrong':''}" ${ui.quizChecked?'disabled':''}><span class="answer-letter">${String.fromCharCode(65+index)}</span><span>${opt}</span>${showCorrect?icon('check',24):showWrong?icon('wrong',24):''}</button>`;
  }).join('');
  return `<div class="page narrow-page"><div class="lesson-toolbar"><button class="back-button" data-action="open-lesson" data-id="${lesson.id}">${icon('arrowLeft',20)} Back to Lesson</button><span>Lesson ${lesson.id} Quiz</span><span>${icon('trophy',20)} 10 points</span></div><section class="quiz-panel"><p class="eyebrow">KNOWLEDGE CHECK</p><h1>${lesson.quiz.question}</h1><div class="answer-list">${options}</div>${ui.quizChecked?`<div class="feedback-box ${correct?'success':'error'}">${icon(correct?'check':'warning',30)}<div><strong>${correct?'Correct.':'Not quite.'}</strong><p>${lesson.quiz.explanation}</p></div></div>`:''}<div class="quiz-actions">${!ui.quizChecked?`<button class="primary-button" data-action="check-quiz" ${ui.quizAnswer===null?'disabled':''}>Check Answer</button>`:`<button class="primary-button" data-action="next-after-quiz">${lesson.id===lessons.length?'View Progress':'Next Lesson'} ${icon('arrowRight',20)}</button>`}</div></section></div>`;
}

function practiceView() {
  const s = scenarios[ui.scenarioIndex];
  const correct = ui.scenarioAnswer===s.answer;
  const opts = s.options.map((opt,index)=>{
    const selected=ui.scenarioAnswer===index, showCorrect=ui.scenarioChecked&&index===s.answer, showWrong=ui.scenarioChecked&&selected&&!correct;
    return `<button data-action="choose-scenario" data-index="${index}" class="${selected?'selected':''} ${showCorrect?'correct':''} ${showWrong?'wrong':''}" ${ui.scenarioChecked?'disabled':''}>${icon(showCorrect?'check':showWrong?'wrong':'quizzes',34)}<span>${opt}</span></button>`;
  }).join('');
  return `<div class="page narrow-page"><section class="page-heading"><div><p class="eyebrow">REAL-LIFE PRACTICE</p><h1>What would you do?</h1><p>Choose the safest practical response. Every answer includes an explanation.</p></div></section><section class="scenario-panel"><div class="scenario-top"><span>Scenario ${ui.scenarioIndex+1} of ${scenarios.length}</span><span>${icon('star',20)} +10 points</span></div><div class="scenario-icon">${icon('phone',56)}</div><p class="eyebrow">${s.title}</p><h2>${s.prompt}</h2><div class="scenario-options">${opts}</div>${ui.scenarioChecked?`<div class="feedback-box ${correct?'success':'error'}">${icon(correct?'check':'warning',30)}<div><strong>${correct?'Good decision.':'Safer choice available.'}</strong><p>${s.explanation}</p></div></div>`:''}<div class="scenario-actions">${!ui.scenarioChecked?`<button class="primary-button" data-action="check-scenario" ${ui.scenarioAnswer===null?'disabled':''}>Check My Choice</button>`:`<button class="primary-button" data-action="next-scenario">Next Scenario ${icon('arrowRight',20)}</button>`}</div></section></div>`;
}

function quizzesView() {
  const cards = lessons.map((lesson,index)=>{const passed=state.passedQuizzes.includes(lesson.id);return `<article class="quiz-card"><div class="catalog-icon ${lesson.color}">${icon(lessonIconKeys[index],34)}</div><span class="lesson-number">LESSON ${lesson.id}</span><h2>${lesson.title}</h2><p>One question with an immediate explanation.</p><div class="quiz-status ${passed?'passed':''}">${icon(passed?'check':'quizzes',18)} ${passed?'Passed':'Not passed yet'}</div><button class="${passed?'secondary-button':'primary-button'}" data-action="start-quiz" data-id="${lesson.id}">${passed?'Retake Quiz':'Start Quiz'}</button></article>`;}).join('');
  return `<div class="page"><section class="page-heading"><div><p class="eyebrow">REVIEW AND RETAKE</p><h1>Quiz Center</h1><p>Each quiz is short, direct, and explains the answer.</p></div></section><div class="quiz-grid">${cards}</div></div>`;
}

function safetyView() {
  const flags = [['Unexpected urgency','A message says you must act immediately or lose money, service, or freedom.'],['Verification-code request','Someone asks for the temporary code sent to your phone or email.'],['Gift cards or cryptocurrency','A caller demands unusual payment methods that are hard to reverse.'],['Remote-control software','An unexpected caller wants to control your phone or computer.'],['Secret instructions','They tell you not to speak with family, your bank, or the police.'],['Mismatched information','A simple app asks for contacts, microphone, Social Security number, or banking access.']];
  return `<div class="page"><section class="page-heading"><div><p class="eyebrow">STOP · CHECK · VERIFY</p><h1>Safety Center</h1><p>Use this page when a message, call, website, or app makes you uncertain.</p></div></section><div class="safety-grid"><section class="safety-steps"><h2>The three-step safety routine</h2><ol><li><span>1</span><div><strong>Stop</strong><p>Do not click, pay, install, or share a code while someone is pressuring you.</p></div></li><li><span>2</span><div><strong>Check</strong><p>Ask who wants what, why it is needed, and what happens if you say no.</p></div></li><li><span>3</span><div><strong>Verify</strong><p>Open the official app or use a known phone number. Do not use the route supplied by the unexpected message.</p></div></li></ol><button class="primary-button" data-action="navigate" data-view="practice">Practice These Decisions ${icon('arrowRight',20)}</button></section><section class="emergency-card">${icon('warning',50)}<h2>Already shared something?</h2><p>End the call or chat. Change the affected password from a trusted device. Contact the real company. Review transactions and sign-in activity.</p><p><strong>If remote-control software was installed:</strong> disconnect the device from the internet and get trusted technical help before banking.</p></section></div><section class="red-flags-section"><h2>Red flags worth remembering</h2><div class="red-flag-grid">${flags.map(([t,p])=>`<article>${icon('flag',28)}<div><h3>${t}</h3><p>${p}</p></div></article>`).join('')}</div></section></div>`;
}

function toolsView() {
  const checks = ui.toolChecks || [false,false,false,false,false];
  const items = ['I recognize the company or verified the official website.','The requested information makes sense for the service.','I checked whether optional marketing boxes can stay unchecked.','I know the price, renewal date, and cancellation method.','No one is rushing, threatening, or asking for a verification code.'];
  const done = checks.filter(Boolean).length;
  return `<div class="page"><section class="page-heading"><div><p class="eyebrow">PRACTICAL TOOLS</p><h1>Account Tools</h1><p>Use these checklists before creating an account or approving access.</p></div></section><div class="tools-grid"><section class="checklist-card"><div class="section-heading"><h2>Before I create this account</h2><span>${done} / ${checks.length} checked</span></div><div class="large-progress"><span style="width:${done/checks.length*100}%"></span></div><div class="checklist-items">${items.map((item,index)=>`<button data-action="toggle-tool-check" data-index="${index}">${icon(checks[index]?'squareCheck':'square',27)}<span>${item}</span></button>`).join('')}</div></section><section class="permission-guide"><h2>Permission match guide</h2>${[['camera','Camera','Photos, scanning checks, video calls'],['mic','Microphone','Calls, recording, voice commands'],['map','Location','Maps, weather, delivery, nearby services'],['tools','Contacts','Calling, messaging, or inviting people'],['bell','Notifications','Reminders and alerts you choose']].map(([i,t,s])=>`<div>${icon(i,28)}<span><strong>${t}</strong><small>${s}</small></span></div>`).join('')}</section></div><section class="glossary-section"><h2>Plain-language glossary</h2><div class="glossary-grid">${glossary.map(([t,d])=>`<article><h3>${t}</h3><p>${d}</p></article>`).join('')}</div></section></div>`;
}

function progressView() {
  const scenarioCount=Object.values(state.scenarioResults).filter(Boolean).length;
  return `<div class="page"><section class="page-heading"><div><p class="eyebrow">YOUR LEARNING RECORD</p><h1>Progress</h1><p>Everything is stored on this device. No account is required.</p></div></section><div class="stat-grid"><article>${icon('lessons',34)}<strong>${state.completedLessons.length}</strong><span>Lessons completed</span></article><article>${icon('check',34)}<strong>${state.passedQuizzes.length}</strong><span>Quizzes passed</span></article><article>${icon('practice',34)}<strong>${scenarioCount}</strong><span>Scenarios solved</span></article><article>${icon('trophy',34)}<strong>${state.points}</strong><span>Points earned</span></article></div><section class="progress-detail-card"><div class="section-heading"><h2>Course completion</h2><strong>${pct()}%</strong></div><div class="large-progress"><span style="width:${pct()}%"></span></div><div class="progress-lesson-list">${lessons.map(l=>{const c=state.completedLessons.includes(l.id),q=state.passedQuizzes.includes(l.id);return `<button data-action="open-lesson" data-id="${l.id}"><span class="lesson-badge ${l.color}">${l.id}</span><span><strong>${l.title}</strong><small>${c?'Lesson complete':'Lesson not complete'} · ${q?'Quiz passed':'Quiz not passed'}</small></span>${icon(c&&q?'check':'arrowRight',26)}</button>`;}).join('')}</div></section></div>`;
}

function settingsView() {
  const segment=(values,current,labels,action)=>`<div class="segmented-control">${values.map((v,i)=>`<button class="${current===v?'active':''}" data-action="${action}" data-value="${v}">${labels[i]}</button>`).join('')}</div>`;
  const toggle=(key,title,desc,checked)=>`<section class="toggle-setting"><div class="setting-heading">${icon(key==='highContrast'?'eye':'pause',28)}<div><h2>${title}</h2><p>${desc}</p></div></div><button role="switch" aria-checked="${checked}" class="toggle ${checked?'on':''}" data-action="toggle-setting" data-key="${key}"><span></span></button></section>`;
  return `<div class="page narrow-page"><section class="page-heading"><div><p class="eyebrow">MAKE IT COMFORTABLE</p><h1>Settings</h1><p>Adjust reading, listening, contrast, and installation.</p></div></section><div class="settings-list"><section><div class="setting-heading">${icon('text',28)}<div><h2>Text size</h2><p>Increase or decrease all text in the app.</p></div></div>${segment([0.9,1,1.15,1.3],state.textScale,['Small','Normal','Large','Extra Large'],'set-text-scale')}</section><section><div class="setting-heading">${icon('speaker',28)}<div><h2>Read-aloud speed</h2><p>Choose a comfortable speaking rate.</p></div></div>${segment([0.7,0.9,1,1.15],state.speechRate,['Slow','Relaxed','Normal','Faster'],'set-speech-rate')}</section>${toggle('highContrast','High contrast','Increase the contrast between text, controls, and backgrounds.',state.highContrast)}${toggle('reducedMotion','Reduce motion','Turn off smooth scrolling and interface movement.',state.reducedMotion)}<section><div class="setting-heading">${icon('download',28)}<div><h2>Install this app</h2><p>${isStandalone()||installCompleted?'Installed on this device.':'Add a one-tap app icon and keep lessons available offline.'}</p></div></div>${isStandalone()||installCompleted?`<div class="installed-badge">${icon('check',21)} Installed</div>`:`<button class="primary-button" data-action="open-install-guide">Install on ${installPlatformLabel()}</button>`}</section><section class="danger-setting"><div class="setting-heading">${icon('trash',28)}<div><h2>Reset progress</h2><p>Erase lesson, quiz, scenario, and point history stored on this device.</p></div></div><button class="danger-button" data-action="reset-progress">Reset All Progress</button></section></div></div>`;
}

function helpView() {
  return `<div class="page narrow-page"><section class="page-heading"><div><p class="eyebrow">HELP WITHOUT PRESSURE</p><h1>Need Help?</h1><p>Use the course helper, install the app, or return to a topic.</p></div></section><div class="help-grid"><article>${icon('chat',42)}<h2>Ask the Guide</h2><p>Ask a plain-language question. Answers come from the course material and work without an internet connection.</p><button class="primary-button" data-action="open-helper">Open Course Helper</button></article><article>${icon('download',42)}<h2>Install on this device</h2><p>Add Tom’s Guide to the Home Screen, app list, Start Menu, or desktop. Your progress stays private on the device.</p><button class="primary-button" data-action="open-install-guide">Show Installation Steps</button></article><article>${icon('android',42)}<h2>Android and Fire tablets</h2><p>Chrome can show a direct Install button. On a Fire tablet, use Silk’s menu and look for Add to Home or Install.</p></article><article>${icon('apple',42)}<h2>iPhone and iPad</h2><p>Use Safari’s Share button, then Add to Home Screen. Apple does not use the Windows installer file.</p></article></div></div>`;
}

function helperPanel() {
  return `<div class="helper-overlay" role="dialog" aria-modal="true" aria-label="Ask the Guide"><div class="helper-panel"><div class="helper-header"><div>${icon('chat',28)}<div><strong>Ask the Guide</strong><small>Course-based help · works offline</small></div></div><button data-action="close-helper" aria-label="Close helper">${icon('close',24)}</button></div><div class="helper-messages" aria-live="polite">${ui.helperMessages.map(m=>`<div class="message ${m.role}"><span>${m.role==='guide'?'Guide':'You'}</span><p>${esc(m.text)}</p></div>`).join('')}</div><div class="helper-suggestions">${['Why do apps need accounts?','Is this permission reasonable?','What makes a message suspicious?'].map(s=>`<button data-action="helper-suggestion" data-text="${esc(s)}">${s}</button>`).join('')}</div><form class="helper-form" id="helper-form"><input id="helper-input" value="${esc(ui.helperInput)}" placeholder="Type a question" aria-label="Question for the course guide"><button type="submit" aria-label="Send question">${icon('send',24)}</button></form></div></div>`;
}

function render() {
  applySettings();
  let content;
  switch (ui.view) {
    case 'home': content=dashboard(); break;
    case 'lessons': content=lessonsView(); break;
    case 'lesson': content=lessonView(); break;
    case 'lessonQuiz': content=lessonQuizView(); break;
    case 'practice': content=practiceView(); break;
    case 'quizzes': content=quizzesView(); break;
    case 'safety': content=safetyView(); break;
    case 'tools': content=toolsView(); break;
    case 'progress': content=progressView(); break;
    case 'settings': content=settingsView(); break;
    case 'help': content=helpView(); break;
    default: content=dashboard();
  }
  root.innerHTML = shell(content);
  if (ui.helperOpen) setTimeout(()=>document.querySelector('.helper-messages')?.scrollTo(0,99999),0);
}

function navigate(view) {
  window.speechSynthesis?.cancel(); ui.speaking=false; ui.view=view; ui.mobileNav=false;
  window.scrollTo({top:0,behavior:state.reducedMotion?'auto':'smooth'}); render();
}
function openLesson(id) { ui.lessonId=Number(id); ui.lessonPage=0; ui.quizAnswer=null; ui.quizChecked=false; navigate('lesson'); }
function startQuiz(id) { ui.lessonId=Number(id); ui.quizAnswer=null; ui.quizChecked=false; navigate('lessonQuiz'); }
function speakLesson() {
  if (!('speechSynthesis' in window)) return;
  if (ui.speaking) { speechSynthesis.cancel(); ui.speaking=false; render(); return; }
  const l=currentLesson(); const text=[l.title,...l.sections.flatMap(s=>[s.heading,...s.paragraphs]),`Key takeaway: ${l.takeaway}`].join('. ');
  const u=new SpeechSynthesisUtterance(text); u.rate=state.speechRate; u.onend=()=>{ui.speaking=false;render();}; u.onerror=u.onend; speechSynthesis.cancel(); speechSynthesis.speak(u); ui.speaking=true; render();
}
function askHelper() {
  const q=ui.helperInput.trim(); if(!q)return;
  const lower=q.toLowerCase();
  const match=helperKnowledge.map(item=>({item,score:item.keys.reduce((n,k)=>n+(lower.includes(k)?1:0),0)})).sort((a,b)=>b.score-a.score)[0];
  const answer=match?.score>0?match.item.answer:'I could not match that to a course topic yet. Try asking about accounts, email, phone numbers, permissions, passwords, scams, cookies, or subscriptions.';
  ui.helperMessages.push({role:'user',text:q},{role:'guide',text:answer}); ui.helperInput=''; render();
}

root.addEventListener('click', async e => {
  const el=e.target.closest('[data-action]'); if(!el)return;
  const a=el.dataset.action;
  if(a==='navigate') navigate(el.dataset.view);
  else if(a==='open-nav'){ui.mobileNav=true;render();}
  else if(a==='close-nav'){ui.mobileNav=false;render();}
  else if(a==='open-helper'){ui.helperOpen=true;render();}
  else if(a==='close-helper'){ui.helperOpen=false;render();}
  else if(a==='open-install-guide'){ui.installOpen=true;render();}
  else if(a==='close-install-guide'){ui.installOpen=false;render();}
  else if(a==='dismiss-install-banner'){state.installBannerDismissed=true;saveState();render();}
  else if(a==='helper-suggestion'){ui.helperInput=el.dataset.text;render();setTimeout(()=>document.getElementById('helper-input')?.focus(),0);}
  else if(a==='open-next-lesson') openLesson(nextLesson().id);
  else if(a==='open-lesson') openLesson(el.dataset.id);
  else if(a==='start-quiz') startQuiz(el.dataset.id);
  else if(a==='previous-page'){ui.lessonPage=Math.max(0,ui.lessonPage-1);render();}
  else if(a==='next-page'){ui.lessonPage++;render();}
  else if(a==='bookmark'){const id=ui.lessonId;state.bookmarks=state.bookmarks.includes(id)?state.bookmarks.filter(x=>x!==id):[...state.bookmarks,id];saveState();render();}
  else if(a==='speak-lesson') speakLesson();
  else if(a==='complete-lesson'){const id=ui.lessonId;if(!state.completedLessons.includes(id)){state.completedLessons.push(id);state.points+=20;saveState();}startQuiz(id);}
  else if(a==='choose-quiz'){if(!ui.quizChecked){ui.quizAnswer=Number(el.dataset.index);render();}}
  else if(a==='check-quiz'){ui.quizChecked=true;const l=currentLesson();if(ui.quizAnswer===l.quiz.answer&&!state.passedQuizzes.includes(l.id)){state.passedQuizzes.push(l.id);state.points+=10;saveState();}render();}
  else if(a==='next-after-quiz'){const l=currentLesson();const next=lessons.find(x=>x.id===l.id+1);next?openLesson(next.id):navigate('progress');}
  else if(a==='choose-scenario'){if(!ui.scenarioChecked){ui.scenarioAnswer=Number(el.dataset.index);render();}}
  else if(a==='check-scenario'){ui.scenarioChecked=true;const s=scenarios[ui.scenarioIndex],correct=ui.scenarioAnswer===s.answer,prior=state.scenarioResults[s.id]===true;state.scenarioResults[s.id]=correct;if(correct&&!prior)state.points+=10;saveState();render();}
  else if(a==='next-scenario'){ui.scenarioIndex=(ui.scenarioIndex+1)%scenarios.length;ui.scenarioAnswer=null;ui.scenarioChecked=false;render();}
  else if(a==='toggle-tool-check'){ui.toolChecks=ui.toolChecks||[false,false,false,false,false];const i=Number(el.dataset.index);ui.toolChecks[i]=!ui.toolChecks[i];render();}
  else if(a==='set-text-scale'){state.textScale=Number(el.dataset.value);saveState();render();}
  else if(a==='set-speech-rate'){state.speechRate=Number(el.dataset.value);saveState();render();}
  else if(a==='toggle-setting'){state[el.dataset.key]=!state[el.dataset.key];saveState();render();}
  else if(a==='reset-progress'){if(confirm('Reset all lesson, quiz, scenario, and points progress?')){state={...defaults};saveState();render();}}
  else if(a==='install-app'&&deferredInstallPrompt){deferredInstallPrompt.prompt();const choice=await deferredInstallPrompt.userChoice;if(choice?.outcome==='accepted')installCompleted=true;deferredInstallPrompt=null;ui.installOpen=false;render();}
});

root.addEventListener('input', e => {
  if(e.target.id==='lesson-search'){ui.search=e.target.value;const cursor=e.target.selectionStart;render();const input=document.getElementById('lesson-search');if(input){input.focus();input.setSelectionRange(cursor,cursor);}}
  if(e.target.id==='helper-input') ui.helperInput=e.target.value;
});
root.addEventListener('submit', e => { if(e.target.id==='helper-form'){e.preventDefault();askHelper();} });
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstallPrompt=e;render();});
window.addEventListener('appinstalled',()=>{installCompleted=true;deferredInstallPrompt=null;ui.installOpen=false;render();});
window.matchMedia('(display-mode: standalone)').addEventListener?.('change',()=>render());
if('serviceWorker' in navigator) window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(error=>console.warn('Offline mode unavailable:',error)));
window.addEventListener('beforeunload',()=>speechSynthesis?.cancel());

applySettings();
render();
