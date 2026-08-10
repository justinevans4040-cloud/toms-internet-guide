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
  ui.helperMessages.push({role:'user',text:q.slice(0,500)},{role:'guide',text:answer}); ui.helperMessages=ui.helperMessages.slice(-41); ui.helperInput=''; render();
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
  else if(a==='apply-update') applyAvailableUpdate();
  else if(a==='check-update') checkForUpdates();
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
  else if(a==='reset-progress'){if(confirm('Reset all lesson, quiz, scenario, and points progress?')){state=freshState();saveState();render();}}
  else if(a==='install-app'&&deferredInstallPrompt){deferredInstallPrompt.prompt();const choice=await deferredInstallPrompt.userChoice;if(choice?.outcome==='accepted')installCompleted=true;deferredInstallPrompt=null;ui.installOpen=false;render();}
});

root.addEventListener('input', e => {
  if(e.target.id==='lesson-search'){ui.search=e.target.value.slice(0,100);const cursor=e.target.selectionStart;render();const input=document.getElementById('lesson-search');if(input){input.focus();input.setSelectionRange(cursor,cursor);}}
  if(e.target.id==='helper-input') ui.helperInput=e.target.value.slice(0,500);
});
root.addEventListener('submit', e => { if(e.target.id==='helper-form'){e.preventDefault();askHelper();} });
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstallPrompt=e;render();});
window.addEventListener('appinstalled',()=>{installCompleted=true;deferredInstallPrompt=null;ui.installOpen=false;render();});
window.matchMedia('(display-mode: standalone)').addEventListener?.('change',()=>render());
window.addEventListener('load', registerUpdateService);
window.addEventListener('beforeunload',()=>speechSynthesis?.cancel());

applySettings();
render();
