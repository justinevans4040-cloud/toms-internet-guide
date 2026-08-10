function lessonsView() {
  const filtered = lessons.filter(l => `${l.title} ${l.short} ${l.category}`.toLowerCase().includes(ui.search.toLowerCase()));
  const cards = filtered.map((lesson,index) => {
    const complete = state.completedLessons.includes(lesson.id), passed = state.passedQuizzes.includes(lesson.id);
    return `<article class="lesson-card"><div class="catalog-icon ${lesson.color}">${icon(lessonIconKeys[index],36)}</div><div class="catalog-copy"><span class="lesson-number">Lesson ${lesson.id} · ${lesson.minutes} min</span><h2>${lesson.title}</h2><p>${lesson.short}</p><div class="catalog-status"><span class="${complete?'done':''}">${icon(complete?'check':'lessons',18)} ${complete?'Lesson complete':'Lesson not complete'}</span><span class="${passed?'done':''}">${icon(passed?'check':'quizzes',18)} ${passed?'Quiz passed':'Quiz not passed'}</span></div></div><button class="primary-button" data-action="open-lesson" data-id="${lesson.id}">${complete?'Review Lesson':'Start Lesson'} ${icon('arrowRight',19)}</button></article>`;
  }).join('');
  return `<div class="page"><section class="page-heading split-heading"><div><p class="eyebrow">COMPLETE COURSE</p><h1>Lessons</h1><p>Start at the beginning or open the subject that matters today.</p></div><label class="search-box">${icon('search',22)}<input id="lesson-search" value="${esc(ui.search)}" maxlength="100" autocomplete="off" placeholder="Search lessons" aria-label="Search lessons"></label></section><div class="lesson-catalog">${cards || '<p>No lessons match that search.</p>'}</div></div>`;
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
