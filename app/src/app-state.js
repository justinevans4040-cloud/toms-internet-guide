function freshState() {
  return {
    ...defaults,
    completedLessons: [],
    passedQuizzes: [],
    scenarioResults: {},
    bookmarks: []
  };
}
function allowedNumber(value, allowed, fallback) {
  const number = Number(value);
  return allowed.includes(number) ? number : fallback;
}
function validIds(value, allowedIds) {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map(Number).filter(id => allowedIds.has(id)))];
}
function sanitizeState(raw) {
  const clean = freshState();
  if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return clean;
  const lessonIds = new Set(lessons.map(lesson => lesson.id));
  const scenarioIds = new Set(scenarios.map(scenario => String(scenario.id)));
  clean.completedLessons = validIds(raw.completedLessons, lessonIds);
  clean.passedQuizzes = validIds(raw.passedQuizzes, lessonIds);
  clean.bookmarks = validIds(raw.bookmarks, lessonIds);
  clean.scenarioResults = {};
  if (raw.scenarioResults && typeof raw.scenarioResults === 'object' && !Array.isArray(raw.scenarioResults)) {
    for (const [key, value] of Object.entries(raw.scenarioResults)) {
      if (scenarioIds.has(String(key)) && typeof value === 'boolean') clean.scenarioResults[key] = value;
    }
  }
  clean.textScale = allowedNumber(raw.textScale, [0.9, 1, 1.15, 1.3], 1);
  clean.speechRate = allowedNumber(raw.speechRate, [0.7, 0.9, 1, 1.15], 0.9);
  clean.highContrast = raw.highContrast === true;
  clean.reducedMotion = raw.reducedMotion === true;
  clean.installBannerDismissed = raw.installBannerDismissed === true;
  clean.streak = Number.isInteger(raw.streak) && raw.streak >= 1 && raw.streak <= 3650 ? raw.streak : 1;
  const correctScenarios = Object.values(clean.scenarioResults).filter(Boolean).length;
  clean.points = clean.completedLessons.length * 20 + clean.passedQuizzes.length * 10 + correctScenarios * 10;
  return clean;
}
function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    return sanitizeState(raw);
  } catch {
    return freshState();
  }
}
function saveState() {
  state = sanitizeState(state);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.warn('Progress could not be saved on this device:', error);
  }
  applySettings();
}
function applySettings() {
  document.documentElement.style.setProperty('--text-scale', state.textScale);
  document.body.classList.toggle('high-contrast', state.highContrast);
  document.body.classList.toggle('reduce-motion', state.reducedMotion);
}
function icon(key, size=20, extra='') {
  return `<span aria-hidden="true" class="app-icon symbol-icon ${extra}" style="font-size:${size}px">${iconMap[key] || '•'}</span>`;
}
function pct() { return Math.round((state.completedLessons.length / lessons.length) * 100); }
function currentLesson() { return lessons.find(l => l.id === ui.lessonId) || lessons[0]; }
function nextLesson() { return lessons.find(l => !state.completedLessons.includes(l.id)) || lessons.at(-1); }
function esc(value='') { return String(value).replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch])); }
function button(label, action, kind='primary-button', extra='') { return `<button class="${kind}" data-action="${action}" ${extra}>${label}</button>`; }
