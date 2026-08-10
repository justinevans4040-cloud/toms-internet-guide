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
