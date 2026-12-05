'use strict';
const icons = {
math:'<path d="M7 3h10v18H7zM9 7h6M9 11h1m4 0h1m-6 4h1m4 0h1m-6 3h1m4 0h1"/>',
science:'<ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/><circle cx="12" cy="12" r="1"/>',
reading:'<path d="M12 6Q6 2 2 5v15q5-3 10 0 5-3 10 0V5q-5-3-10 1v14M5 8l4 1m-4 3 4 1m6-4 4-1m-4 5 4-1"/>',
writing:'<path d="m5 16 11-12 4 4L9 20l-6 1zM14 6l4 4M5 16l4 4M4 4h6M4 8h3"/>',
art:'<path d="M12 3C1 3 0 18 9 21c5 2 2-5 6-5 9 1 10-13-3-13z"/><circle cx="7" cy="10" r="1"/><circle cx="11" cy="7" r="1"/><circle cx="16" cy="8" r="1"/><circle cx="18" cy="12" r="1"/>',
engineering:'<path d="M4 8h16v11H4zM12 4v4m-2-4h4M1 11v5m22-5v5M8 19v3m8-3v3M9 15h6"/><circle cx="8" cy="11" r="1"/><circle cx="16" cy="11" r="1"/>',
teamwork:'<circle cx="12" cy="7" r="3"/><circle cx="4" cy="10" r="2"/><circle cx="20" cy="10" r="2"/><path d="M7 21v-4a5 5 0 0 1 10 0v4M1 19v-3a3 3 0 0 1 5-2m17 5v-3a3 3 0 0 0-5-2"/>'
};
const missions = [
{id:'math',subject:'Math',title:'Plot a course to the stars',description:'Count, add, and help your rocket find its way.',color:'#c4afe8',stamp:'✧',intro:'Space navigators use math to plan routes and track how far a spacecraft travels. Let’s start with a little counting.',steps:[
{teach:'Your rocket has 1 fuel cell. Add 1 more. Counting helps a navigator keep track of supplies.',q:'How many fuel cells do you have now?',options:['1 fuel cell','2 fuel cells','3 fuel cells'],answer:1,why:'Yes! 1 + 1 = 2 fuel cells.',hint:'Count them one at a time: one, two.'},
{teach:'Now you have 2 fuel cells. Your crew brings 1 more. We’re adding just one small step.',q:'What is 2 + 1?',options:['2','4','3'],answer:2,why:'That’s it! 2 + 1 = 3.',hint:'Start at 2 and count one more.'},
{teach:'On our pretend star map, each hop takes you 1 space closer to the Moon. You’ve made 2 hops, then 2 more.',q:'How many hops have you made altogether?',options:['4 hops','3 hops','2 hops'],answer:0,why:'You plotted the course! 2 + 2 = 4.',hint:'Count two hops, then two more: 1, 2, 3, 4.'}],bonusTitle:'Fuel up for your next adventure',bonusText:'Tap “Add fuel” until your pretend rocket has exactly 4 fuel cells. Then launch!'},
{id:'science',subject:'Science & astronomy',title:'Uncover cosmic wonders',description:'Explore gravity, sunlight, and the worlds beyond our own.',color:'#e0c294',stamp:'☼',intro:'Scientists ask questions, observe, and test ideas. Astronomers study objects in space. Let’s investigate our neighborhood.',steps:[
{teach:'The Sun is the star closest to Earth. It gives our planet light and warmth.',q:'Which one is a star?',options:['The Moon','Earth','The Sun'],answer:2,why:'Yes! Our Sun is a star.',hint:'Look for the object that makes its own light.'},
{teach:'Gravity pulls objects toward each other. Earth’s gravity pulls a dropped ball toward the ground.',q:'What makes a dropped ball fall on Earth?',options:['Gravity','Its color','Moonlight'],answer:0,why:'Correct! Gravity pulls the ball toward Earth.',hint:'It’s the same pull that helps keep us on the ground.'},
{teach:'Earth travels around the Sun. One trip around the Sun takes about one year.',q:'Which path does Earth follow?',options:['Around the Moon','Around the Sun','Around a rocket'],answer:1,why:'You discovered an orbit! Earth orbits the Sun.',hint:'Think about the star at the center of our solar system.'}],bonusTitle:'Make a tiny orbit',bonusText:'Move Earth along its pretend orbit. Tap “Move Earth” four times to complete a trip around the Sun.'},
{id:'reading',subject:'Reading',title:'Decode your next mission',description:'Read clues and instructions like a real space explorer.',color:'#a8c7db',stamp:'▤',intro:'Astronauts read checklists and equipment instructions. Practice reading a short pretend rover manual, one instruction at a time.',steps:[
{teach:'Our pretend rover manual says: “First, check the wheels.” Reading carefully helps a crew follow a plan.',q:'What should you check first?',options:['The flag','The wheels','The camera'],answer:1,why:'You found the first instruction: check the wheels.',hint:'Find the words right after “First.”'},
{teach:'The next line says: “After checking the wheels, switch on the camera.”',q:'What happens after the wheel check?',options:['Switch on the camera','Pack the rover away','Paint the wheels'],answer:0,why:'Exactly! Next, switch on the camera.',hint:'Read the words after the comma.'},
{teach:'The final line says: “If the path is clear, move forward. If there is a rock, stop.”',q:'There is a rock ahead. What does the manual say to do?',options:['Go faster','Close your eyes','Stop'],answer:2,why:'Good reading! You used the clue to stop safely.',hint:'Find the instruction that mentions a rock.'}],bonusTitle:'Put the checklist in order',bonusText:'Tap each instruction in the order you read: wheels, camera, then move.'},
{id:'writing',subject:'Writing',title:'Send a story back to Earth',description:'Keep a mission log and share your out-of-this-world discoveries.',color:'#e0acb8',stamp:'✎',intro:'Explorers write logs to record what they did and noticed. Clear notes help the whole team understand a mission.',steps:[
{teach:'An observation is something you notice. A useful log can start with “I saw…”',q:'Which sentence tells what you saw?',options:['I saw a small gray rock.','Maybe I will fly tomorrow.','What should I eat?'],answer:0,why:'Yes! You recorded an observation.',hint:'Look for a sentence describing something visible.'},
{teach:'Details help another explorer picture your discovery. “A small gray rock” tells us more than “a thing.”',q:'Which note has the clearest details?',options:['There is stuff.','I see a thing.','I see a round, dusty rock.'],answer:2,why:'Great detail! Now the team can picture the rock.',hint:'Look for words that tell shape and appearance.'},
{teach:'A log can tell events in order: “First I looked. Then I drew the rock.”',q:'Which word helps show what happened next?',options:['Purple','Then','Rock'],answer:1,why:'Exactly! “Then” helps put events in order.',hint:'Look for a word that connects two steps.'}],bonusTitle:'Write your first mission log',bonusText:'Imagine landing on a new world. Write a short note about something you see. Try “I saw…” and add a detail!'},
{id:'art',subject:'Art & design',title:'Imagine. Sketch. Blast off.',description:'Dream up spacecraft, spacesuits, and a whole new point of view.',color:'#adcbb4',stamp:'✺',intro:'Artists help us imagine space, and designers plan how equipment looks and works. Let’s think about a spacecraft design.',steps:[
{teach:'Designers start with a purpose. A spacecraft window helps the crew see outside.',q:'Which design feature helps astronauts see?',options:['A hidden sticker','A window','An extra blanket'],answer:1,why:'Yes! A window has a job in the design.',hint:'Think about what you look through.'},
{teach:'A sketch is a quick drawing of an idea. Designers can try several sketches before choosing one.',q:'What is a useful first step for a new design?',options:['Sketch an idea','Build without a plan','Hide your idea'],answer:0,why:'Your idea starts with a sketch!',hint:'Start by putting your idea on paper.'},
{teach:'Designers label their sketches so builders understand each part. A label can point to the window or the antenna.',q:'What helps a builder understand your sketch?',options:['Erasing every line','Covering the drawing','Adding clear labels'],answer:2,why:'Exactly! Labels make your design easier to understand.',hint:'Think about adding words to explain the parts.'}],bonusTitle:'Give your spacecraft some personality',bonusText:'Choose a color for your concept spacecraft, then save your design. Designers use colors to communicate ideas, too.'},
{id:'engineering',subject:'Engineering',title:'Build a little possibility',description:'Solve problems, build a rover, and put your ideas to the test.',color:'#ddb28b',stamp:'⚙',intro:'Space engineers design, build, and test spacecraft and robots. A rover is a robot that moves across the ground. Let’s build an idea.',steps:[
{teach:'A rover needs a way to move across the ground. Wheels are one way to do that.',q:'Which part helps a wheeled rover move?',options:['A notebook','A flag','Wheels'],answer:2,why:'Yes! Wheels help the rover move.',hint:'Think about the parts that roll.'},
{teach:'Engineers test ideas. A small model can help you find problems before building a full-size rover.',q:'What should you do after building a model?',options:['Test it','Never touch it','Guess that it works'],answer:0,why:'Right! Testing gives you useful information.',hint:'Try it out to see how it works.'},
{teach:'Your model tips over in a test. Engineers use results to improve a design, then test again.',q:'What is a helpful next step?',options:['Give up forever','Improve it and test again','Ignore the problem'],answer:1,why:'That’s engineering! Improve, test, and learn.',hint:'A test teaches you what to change.'}],bonusTitle:'Guide your test rover',bonusText:'Your rover starts at position 0. Use small moves to reach the sample at position 3, then collect it.'},
{id:'teamwork',subject:'Teamwork',title:'Go further, together',description:'Listen, share ideas, and help your space crew shine.',color:'#b1bce9',stamp:'⚑',intro:'Space missions bring together people with different skills. Listening and sharing information help a crew solve problems together.',steps:[
{teach:'A teammate has an idea for your rover. Listening lets you understand what they mean.',q:'What helps your teammate share?',options:['Talk over them','Listen and let them finish','Walk away'],answer:1,why:'Great teamwork starts with listening.',hint:'Give them time to explain.'},
{teach:'Your crew needs a map and a mission log. Different teammates can help with different tasks.',q:'How can the crew work together?',options:['Let one person do everything','Hide the supplies','Share the tasks'],answer:2,why:'Yes! Everyone can contribute a skill.',hint:'Think about giving each person a useful job.'},
{teach:'Your teammate is stuck on an instruction. A helpful crew checks in and works through it together.',q:'What could you say?',options:['Let’s read it together.','You can’t join us.','I won’t help.'],answer:0,why:'You helped your crew move forward together!',hint:'Choose the words that offer support.'}],bonusTitle:'Bring your crew together',bonusText:'Each crew member has a different strength. Match each person with the job they can help with.'}
];
const progressKey = 'orbit-academy-progress';
const certificateGoal = 6;
let completed = new Set();
let points = 0;
try {
 const saved = JSON.parse(localStorage.getItem(progressKey));
 const savedIds = Array.isArray(saved) ? saved : saved?.completed;
 if (Array.isArray(savedIds)) {
  completed = new Set(savedIds.filter(id => missions.some(m => m.id === id)));
 }
 points = Number.isSafeInteger(saved?.points) ? Math.max(saved.points, completed.size) : completed.size;
} catch { /* Learning remains available when storage is blocked. */ }
let activeMission = null, currentStep = 0, solved = false;
const dialog = document.querySelector('#mission-dialog');
const content = document.querySelector('#dialog-content');
const certificate = document.querySelector('#certificate');
const passportLink = document.querySelector('#passport-link');
function pointLabel(count) { return count === 1 ? '1 point' : `${count} points`; }
function certificateProgress() {
 if (points >= certificateGoal) {
  return '<a class="button primary" href="#certificate">View printable certificate</a>';
 }
 return `<p class="dialog-text">${pointLabel(certificateGoal - points)} to unlock your printable certificate.</p>`;
}
function showCertificateFromLink() {
 const wasViewing = !certificate.hidden;
 const shouldView = location.hash === '#certificate' && points >= certificateGoal;
 certificate.hidden = !shouldView;
 document.body.classList.toggle('viewing-certificate', shouldView);
 if (shouldView && !wasViewing) {
  if (dialog.open) dialog.close();
  document.querySelector('#certificate-title').focus({preventScroll:true});
  window.scrollTo({top:0, behavior:'instant'});
 } else if (wasViewing && !shouldView) {
  const missionsHeading = document.querySelector('#missions-heading');
  missionsHeading.tabIndex = -1;
  missionsHeading.focus();
 }
}
function svgIcon(id) { return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[id]}</svg>`; }
function renderCards() {
 document.querySelector('#nav-count').textContent = points;
 passportLink.setAttribute('aria-label', `My passport, ${pointLabel(points)}`);
 const sceneNotes = {math:'1 + 1 = liftoff',science:'Stay curious',reading:'A story in the stars',writing:'Dear planet Earth…',art:'Imagine the impossible',engineering:'Little ideas. Big builds.',teamwork:'Better, together'};
 document.querySelector('#mission-grid').innerHTML = missions.map(m => `<article class="mission-card" style="--accent:${m.color}"><div class="card-scene scene-${m.id}"><span class="scene-subject">${m.subject}</span><div class="scene-orbit"></div><span class="scene-star star-a" aria-hidden="true">✦</span><span class="scene-star star-b" aria-hidden="true">✧</span><span class="scene-dot"></span><span class="subject-icon">${svgIcon(m.id)}</span><span class="scene-note">${sceneNotes[m.id]}</span></div><div class="card-copy"><div class="card-status ${completed.has(m.id)?'completed-label':''}">${completed.has(m.id)?'✓ Discovery collected':'3 little steps + a discovery'}</div><h3>${m.title}</h3><p>${m.description}</p><div class="card-bottom"><span class="card-time">At your own pace</span><button class="card-start" data-mission="${m.id}" aria-label="${completed.has(m.id)?'Revisit':'Start'} ${m.subject} mission">${completed.has(m.id)?'Explore again':'Let’s explore'}</button></div></div></article>`).join('') + '<article class="mission-card invitation-card"><span class="invitation-star" aria-hidden="true">✧</span><div class="eyebrow">THERE’S SPACE FOR YOU HERE</div><h3>You bring something<br>the universe needs.</h3><p>A question. An idea. A little imagination.<br>That’s everything you need to begin.</p><span class="invitation-signature">See you among the stars.</span></article>';
 document.querySelectorAll('[data-mission]').forEach(btn=>btn.addEventListener('click',()=>startMission(btn.dataset.mission)));
}
function openDialog(label) { document.querySelector('#dialog-label').textContent=label; if (!dialog.open) dialog.showModal(); dialog.scrollTop=0; }
function focusHeading() { const heading=content.querySelector('h2'); if(heading){heading.tabIndex=-1;heading.focus({preventScroll:true});} dialog.scrollTop=0; }
function track(step){return `<div class="step-track" aria-label="Step ${step+1} of 4">${[0,1,2,3].map(i=>`<span class="${i<=step?'done':''}"></span>`).join('')}</div>`;}
function startMission(id) { activeMission=missions.find(m=>m.id===id); currentStep=0; const m=activeMission;
 content.innerHTML=`<div class="dialog-icon" aria-hidden="true">${m.stamp}</div><h2 class="dialog-title" id="dialog-title">${m.title}</h2><p class="dialog-text">${m.intro}</p><div class="bonus-area"><p class="dialog-text">3 little steps. One hands-on discovery.<br>Take your time. You can always try again.</p></div><button class="button primary" id="begin">Let’s explore</button>`;
 openDialog(m.subject.toUpperCase()+' · MISSION BRIEFING'); document.querySelector('#begin').onclick=renderStep; }
function renderStep(){
 solved=false; const m=activeMission,s=m.steps[currentStep];
 document.querySelector('#dialog-label').textContent=m.subject.toUpperCase()+' · MISSION IN PROGRESS';
 content.innerHTML=`${track(currentStep)}<div class="step-count">LITTLE STEP ${currentStep+1} OF 3</div><h2 class="dialog-title" id="dialog-title">${['Get curious','Build on it','Connect the dots'][currentStep]}</h2><p class="dialog-text">${s.teach}</p><p class="question">${s.q}</p><div class="choices">${s.options.map((o,i)=>`<button class="choice" data-answer="${i}">${o}</button>`).join('')}</div><p class="feedback" role="status"></p><button class="button primary next-button" id="next" hidden>Next little step</button>`;
 const next=document.querySelector('#next'); next.style.display='none';
 content.querySelectorAll('[data-answer]').forEach(btn=>btn.onclick=()=>{
  if(solved)return;
  const correct=Number(btn.dataset.answer)===s.answer;
  content.querySelectorAll('.choice').forEach(b=>b.classList.remove('incorrect'));
  btn.classList.add(correct?'correct':'incorrect');
  content.querySelector('.feedback').textContent=correct?s.why:`Let’s try again. ${s.hint}`;
  if(correct){solved=true;content.querySelectorAll('.choice').forEach(b=>{b.disabled=true;});next.hidden=false;next.style.display='inline-flex';next.innerHTML=currentStep===2?'Try your discovery activity':'Next little step';}
 });
 next.onclick=()=>{currentStep++;if(currentStep<3)renderStep();else renderBonus();};focusHeading();
}
function renderBonus(){const m=activeMission;document.querySelector('#dialog-label').textContent=m.subject.toUpperCase()+' · DISCOVERY LAB';content.innerHTML=`${track(3)}<div class="step-count">GOOD JOB, EXPLORER! ✦</div><h2 class="dialog-title" id="dialog-title">${m.bonusTitle}</h2><p class="dialog-text">${m.bonusText}</p><div class="bonus-area" id="bonus-area"></div><p class="feedback" role="status" id="bonus-feedback"></p>`;
 const area=document.querySelector('#bonus-area'),feedback=document.querySelector('#bonus-feedback');
 const finishButton=(label='Collect my mission stamp')=>{const b=document.createElement('button');b.className='button primary';b.textContent=label;b.onclick=completeMission;content.appendChild(b);return b;};
 if(m.id==='math') {let fuel=0;area.innerHTML='<div class="bonus-display" id="fuel" aria-hidden="true">🚀</div><p id="fuel-count" aria-live="polite">0 of 4 fuel cells</p><div class="tool-row"><button id="remove-fuel">− Remove fuel</button><button id="add-fuel">+ Add fuel</button></div>';const launch=finishButton('Launch my rocket');const update=()=>{document.querySelector('#fuel-count').textContent=`${fuel} of 4 fuel cells`;document.querySelector('#fuel').textContent='🚀'+'▰'.repeat(fuel);document.querySelector('#remove-fuel').disabled=fuel===0;document.querySelector('#add-fuel').disabled=fuel===5;};document.querySelector('#add-fuel').onclick=()=>{fuel=Math.min(5,fuel+1);update();};document.querySelector('#remove-fuel').onclick=()=>{fuel=Math.max(0,fuel-1);update();};launch.onclick=()=>{if(fuel===4)completeMission();else feedback.textContent=fuel<4?'A little more fuel! Aim for exactly 4 cells.':'One cell too many. Remove a fuel cell and try again.';};update();}
 if(m.id==='science') {let moves=0;area.innerHTML='<svg viewBox="0 0 280 150" width="280" style="max-width:100%" role="img" aria-label="A simplified diagram of Earth orbiting the Sun"><ellipse cx="140" cy="75" rx="100" ry="52" fill="none" stroke="#716782" stroke-dasharray="4 5"/><circle cx="140" cy="75" r="24" fill="#edcc86"/><text x="140" y="80" fill="#262035" font-size="12" text-anchor="middle">Sun</text><circle id="earth" cx="240" cy="75" r="12" fill="#9acbbb"/></svg><p id="orbit-count" aria-live="polite">Ready for one trip around the Sun?</p><div class="tool-row"><button id="orbit-move">Move Earth</button></div><p class="mini-label">A tiny model — sizes and distances are not to scale.</p>';document.querySelector('#orbit-move').onclick=()=>{moves++;const angle=moves*Math.PI/2;document.querySelector('#earth').setAttribute('cx',140+100*Math.cos(angle));document.querySelector('#earth').setAttribute('cy',75+52*Math.sin(angle));document.querySelector('#orbit-count').textContent=`${moves} of 4 moves`;if(moves===4){document.querySelector('#orbit-move').disabled=true;feedback.textContent='A full orbit! Earth takes about a year to make its real trip.';finishButton();}};}
 if(m.id==='reading'){let position=0;const labels=['Check the wheels','Switch on the camera','Move along the clear path'];area.innerHTML='<p id="checklist-progress" aria-live="polite">0 of 3 instructions ready</p><div class="choices">'+[2,0,1].map(i=>`<button class="choice" data-order="${i}">${labels[i]}</button>`).join('')+'</div>';area.querySelectorAll('[data-order]').forEach(b=>b.onclick=()=>{if(Number(b.dataset.order)===position){position++;b.disabled=true;b.classList.add('correct');b.textContent='✓ '+b.textContent;document.querySelector('#checklist-progress').textContent=`${position} of 3 instructions ready`;feedback.textContent='That’s the right next step!';if(position===3){feedback.textContent='Checklist complete! Your careful reading helped the rover crew.';finishButton();}}else feedback.textContent=`Try this next: ${labels[position].toLowerCase()}.`;});}
 if(m.id==='writing'){area.innerHTML='<label for="mission-log">My imaginary mission log</label><textarea id="mission-log" maxlength="500" placeholder="I saw a…" spellcheck="true"></textarea><p class="mini-label">Keep it imaginary — leave out names and personal details.</p>';const b=finishButton('Finish my mission log');b.onclick=()=>{if(document.querySelector('#mission-log').value.trim().length>=5)completeMission();else feedback.textContent='Add a few words about something you imagine seeing.';};}
 if(m.id==='art'){let chosen=false;area.innerHTML='<div class="ship-preview" aria-label="Your spacecraft color preview" role="img"></div><div class="tool-row" role="group" aria-label="Spacecraft colors">'+[['Lavender','#b8a3dd'],['Sage','#9bc6b3'],['Peach','#dfac8d'],['Sky blue','#94bbd7']].map(([name,color])=>`<button class="swatch" aria-label="${name}" aria-pressed="false" style="background:${color}" data-color="${color}"></button>`).join('')+'</div><p id="color-name" class="mini-label" aria-live="polite">Pick a color for your concept.</p>';area.querySelectorAll('[data-color]').forEach(b=>b.onclick=()=>{chosen=true;area.querySelector('.ship-preview').style.setProperty('--ship-color',b.dataset.color);area.querySelectorAll('[data-color]').forEach(s=>s.setAttribute('aria-pressed',String(s===b)));document.querySelector('#color-name').textContent=b.getAttribute('aria-label')+' spacecraft — ready to imagine!';});const b=finishButton('Finish my design');b.onclick=()=>{if(chosen)completeMission();else feedback.textContent='Choose a color to finish your spacecraft concept.';};}
 if(m.id==='engineering'){let position=0;area.innerHTML='<div class="rover" aria-hidden="true">🛻</div><p id="rover-position" aria-live="polite">Position 0 · Sample at 3</p><div class="tool-row"><button id="rover-left" aria-label="Move rover one position left">← One step</button><button id="rover-right" aria-label="Move rover one position right">One step →</button></div>';const update=()=>{document.querySelector('#rover-position').textContent=`Position ${position} · Sample at 3`;area.querySelector('.rover').style.transform=`translateX(${(position-1.5)*20}px)`;document.querySelector('#rover-left').disabled=position===0;document.querySelector('#rover-right').disabled=position===4;};document.querySelector('#rover-left').onclick=()=>{position=Math.max(0,position-1);update();};document.querySelector('#rover-right').onclick=()=>{position=Math.min(4,position+1);update();};const b=finishButton('Collect the sample');b.onclick=()=>{if(position===3)completeMission();else feedback.textContent='Move to position 3 to reach the sample. Small adjustments help!';};update();}
 if(m.id==='teamwork'){let member=0;const crew=[{name:'Alex loves drawing maps.',q:'Which job could Alex help with?',options:['Sketch the route','Record the log'],answer:0},{name:'Sam enjoys writing clear notes.',q:'Which job could Sam help with?',options:['Sketch the route','Record the log'],answer:1},{name:'Jo enjoys building models.',q:'Which job could Jo help with?',options:['Build the rover model','Record the log'],answer:0}];const renderCrew=()=>{const c=crew[member];area.innerHTML=`<p class="mini-label">CREWMATE ${member+1} OF 3</p><p class="question">${c.name}</p><p>${c.q}</p><div class="choices">${c.options.map((o,i)=>`<button class="choice" data-job="${i}">${o}</button>`).join('')}</div>`;area.querySelectorAll('[data-job]').forEach(b=>b.onclick=()=>{if(Number(b.dataset.job)===c.answer){member++;feedback.textContent='Great match! Everyone has something to contribute.';if(member===3){area.innerHTML='<div class="bonus-display" aria-hidden="true">⚑ ✦ ⚑</div><p>Your whole crew is ready!</p>';finishButton();}else renderCrew();}else feedback.textContent='Think about what this crewmate enjoys. Try again!';});};renderCrew();}
 focusHeading();
}
function chooseMission() {
 dialog.close();
 document.querySelector('#missions').scrollIntoView({behavior:'smooth'});
}
function completeMission() {
 const m = activeMission;
 completed.add(m.id);
 points++;
 let storageNote = 'Your progress is saved on this device.';
 try {
  localStorage.setItem(progressKey, JSON.stringify({completed:[...completed], points}));
 } catch {
  storageNote = 'Your progress is here for this visit. This browser could not save it.';
 }
 renderCards();
 content.innerHTML = `
  <div class="complete">
   <div class="completion-star" aria-hidden="true">${m.stamp}</div>
   <div class="eyebrow">MISSION ACCOMPLISHED</div>
   <h2 class="dialog-title" id="dialog-title">You earned 1 point!</h2>
   <p class="dialog-text">You discovered how ${m.subject.toLowerCase()} connects to space.</p>
   <p class="passport-status">${pointLabel(points)} total. ${storageNote}</p>
   ${certificateProgress()}
   <div class="tool-row">
    <button class="nav-link" id="see-passport">See my passport</button>
    <button class="nav-link" id="explore-more">Choose another mission</button>
   </div>
  </div>`;
 document.querySelector('#see-passport').onclick = showPassport;
 document.querySelector('#explore-more').onclick = chooseMission;
 focusHeading();
}
function showPassport() {
 content.innerHTML = `
  <div class="dialog-icon" aria-hidden="true">⚑</div>
  <h2 class="dialog-title" id="dialog-title">Your explorer passport</h2>
  <p class="dialog-text">${pointLabel(points)} earned. Finish any mission to earn 1 point.</p>
  <div class="badge-grid">${missions.map(m=>`<div class="badge ${completed.has(m.id)?'earned':''}"><b aria-hidden="true">${completed.has(m.id)?m.stamp:'◌'}</b>${m.subject}<span class="sr-only"> — ${completed.has(m.id)?'completed':'not yet completed'}</span></div>`).join('')}</div>
  <p class="passport-status">${completed.size} of ${missions.length} mission stamps collected.</p>
  ${certificateProgress()}
  <div class="tool-row">
   <button class="nav-link" id="passport-explore">Keep exploring</button>
   ${points ? '<button class="nav-link" id="passport-reset">Start a fresh passport</button>' : ''}
  </div>`;
 openDialog('ORBIT ACADEMY · MY PASSPORT');
 document.querySelector('#passport-explore').onclick = chooseMission;
 if (points) {
  const reset = document.querySelector('#passport-reset');
  reset.onclick = () => {
   reset.remove();
   const panel = document.createElement('div');
   panel.className = 'bonus-area';
   panel.innerHTML = '<p class="dialog-text">Start over? This clears your stamps and points on this device.</p><div class="tool-row"><button id="keep-passport">Keep my progress</button><button id="reset-passport">Clear progress</button></div>';
   content.appendChild(panel);
   const keep = document.querySelector('#keep-passport');
   keep.onclick = showPassport;
   keep.focus();
   document.querySelector('#reset-passport').onclick = () => {
    completed.clear();
    points = 0;
    try { localStorage.removeItem(progressKey); } catch {}
    renderCards();
    showPassport();
   };
  };
 }
 focusHeading();
}
document.querySelector('#close-dialog').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';});
const dialogObserver=new MutationObserver(()=>{document.body.style.overflow=dialog.open?'hidden':'';});dialogObserver.observe(dialog,{attributes:true,attributeFilter:['open']});
passportLink.onclick=showPassport;
document.querySelector('#passport-button').onclick=showPassport;
document.querySelector('#print-certificate').onclick=()=>window.print();
window.addEventListener('hashchange', showCertificateFromLink);
content.addEventListener('click', event => {
 if (event.target.closest('a[href="#certificate"]') && location.hash === '#certificate') {
  showCertificateFromLink();
 }
});
document.querySelector('#surprise').onclick=()=>{const available=missions.filter(m=>!completed.has(m.id));const pool=available.length?available:missions;startMission(pool[Math.floor(Math.random()*pool.length)].id);};
const stars=document.querySelector('.stars');let seed=49;function random(){seed=(seed*16807)%2147483647;return(seed-1)/2147483646;}for(let i=0;i<140;i++){const s=document.createElement('i');s.className='star';const size=random()>0.93?3:random()*1.5+0.7;s.style.cssText=`left:${random()*100}%;top:${random()*100}%;width:${size}px;height:${size}px;opacity:${random()*.45+.1}`;stars.appendChild(s);}
renderCards();
showCertificateFromLink();
