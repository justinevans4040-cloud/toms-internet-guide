const APP_VERSION = '1.2.0';
const STORAGE_KEY = 'toms-guide-state';
const root = document.getElementById('root');
const avatar = './icons/tom-avatar.svg';
const iconMap = {
  home:'⌂', lessons:'▤', practice:'✎', quizzes:'?', safety:'⬡', tools:'▣', progress:'▥', settings:'⚙', help:'?',
  arrowRight:'→', arrowLeft:'←', speaker:'◖', speakerOff:'×', check:'✓', lock:'▰', tip:'✦', fire:'◆', trophy:'★',
  user:'●', email:'✉', robot:'◇', key:'⚿', cookie:'◌', money:'$', flag:'⚑', eye:'◉', phone:'▯', map:'⌖', mic:'●',
  camera:'▣', bell:'◔', warning:'!', wrong:'×', search:'⌕', chat:'…', send:'➤', text:'A', download:'⇩', menu:'☰',
  close:'×', star:'★', squareCheck:'☑', square:'☐', info:'i', trash:'⌫', pause:'Ⅱ', bookmark:'▮', desktop:'▣',
  apple:'◆', android:'◆', rotate:'↻'
};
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
  updateReady: false, updateStatus: 'Updates install automatically when the app opens.',
  helperMessages: [{ role:'guide', text:'Ask me about accounts, passwords, permissions, scams, cookies, or subscriptions. My answers come from this course.' }]
};
let state = loadState();
let deferredInstallPrompt = null;
let installCompleted = false;
let serviceWorkerRegistration = null;
let reloadingForUpdate = false;
let automaticUpdateTimer = null;

const queryView = new URLSearchParams(location.search).get('view');
if (queryView && ['home','lessons','practice','quizzes','safety','tools','progress','settings','help'].includes(queryView)) ui.view = queryView;

function isStandalone() {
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
