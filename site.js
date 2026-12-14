(async () => {
'use strict';
const W=window.Workspace;
if(!await W.ready)return;
window.loadRecords();
W.flash();
const g=window.GROUP, R=window.Records;
const byId = id => document.getElementById(id);
const main = byId('main');
const h = str => String(str ?? '').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
const pathId = v => encodeURIComponent(v);
const day = date => date ? new Date(date+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}) : '';
const paths={
  calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18M7 14h2m4 0h3m-9 3h2"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20v-1a6 5 0 0 1 6-5h2a6 5 0 0 1 6 5v1m0-15a3 3 0 0 1 0 6m2 3q4 1 4 6"/>',
  book:'<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14"/>',
  down:'<path d="m6.5 9 5.5 5.5L17.5 9"/>',
  pen:'<path d="m4 16-1 5 5-1L21 7l-4-4zM14 6l4 4"/>',
  copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V3H4v13h1"/>',
  saved:'<path d="m5 11 5 5 9-10"/>',
};
const icon = k => `<svg class="sym" aria-hidden="true" viewBox="0 0 24 24">${paths[k]}</svg>`;
const homePerson = () => `<a href="${h(g.website)}">${h(g.organizer)}</a>`;
const contact = (subject='Joining The Weekly Posterior') => `mailto:${h(g.email)}?subject=${encodeURIComponent(subject)}`;
const separator = '<span class="dot" aria-hidden="true">·</span>';
const info = () => `<div class="facts"><span>${icon('calendar')} Weekly, ${h(g.duration)}</span><span>${icon('users')} ${h(g.format)}</span></div>`;
const top = (title,detail) => `<header class="page-top"><h1>${h(title)}</h1><p>${detail}</p></header>`;
function breadcrumb(section,name,editId){
  return `<div class="crumb"><a href="#${section}">${h(name)}</a>
  <div class="note-tools">${editId&&W.canEdit(W.row(editId))?`<a href="#edit/${editId}">Edit note</a>`:''}<button class="copy">${icon('copy')}Copy link</button></div></div>`;
}

const archive=await R.read();
const {notes,upcoming,error,live}=archive;
const norm=v=>String(v).normalize('NFD').replace(/\p{M}/gu,'').replace(/[’']/g,'').toLowerCase().trim();
const match=(s,q)=>norm(q).split(/\s+/).every(t=>norm(s).includes(t));
const person=row=>row.presenterNote?row.presenter:row.preReading?'':row.by;
const paperInfo=p=>`${h(p.authors)} ${separator} <em>${h(p.journal)}</em> (${p.year})`;
function listAuthors(authors){
  if(/\bet\s+al\.?$/i.test(authors))return authors;
  const names=authors.split(/[,;&]|\s+and\s+/i).map(s=>s.trim()).filter(Boolean);
  return names.length>=3?names[0]+' et al.':authors;
}
const paperSearchText=p=>[...Object.values(p),listAuthors(p.authors),'('+p.year+')'].join(' ');
const ext=(url,label)=>`<a href="${h(url)}" target="_blank" rel="noopener noreferrer">${h(label)}</a>`;
const refs=p=>p.url?ext(p.url,'Paper'):ext('https://scholar.google.com/scholar?q='+encodeURIComponent(p.title),'Find paper');
const allPapers=[...R.shelf];
for(const r of live){
  if(r.custom&&!allPapers.find(p=>p.url===r.custom.url))allPapers.push({...r.custom,id:'added-'+r.id});
}
const getPaper=id=>R.find(id)||allPapers.find(p=>p.id===id);
const topics=R.allTopics(allPapers);
// Keep older topic bookmarks pointing to the closest current subject.
const oldTopics=new Map([
  ['Foundations','Predictive Inference'],['Modeling','Priors & Regularization'],
  ['Bayesian Experimental Design & Active Learning','Experimental Design & Active Learning'],
  ['Model Evaluation','Model Criticism & Selection'],['Computation','Bayesian Computation'],
  ['Theory','Asymptotic Theory'],['Posterior theory','Asymptotic Theory'],
  ['Posterior Asymptotics','Asymptotic Theory'],
  ['Model checking & comparison','Model Criticism & Selection'],
  ['Generalized Bayes & robustness','Generalized Bayes & Robustness'],
  ['Priors & shrinkage','Priors & Regularization'],['Shrinkage & Variable Selection','Priors & Regularization'],
  ['Monte Carlo & approximation','Bayesian Computation'],
  ['Nonparametrics & prediction','Bayesian Nonparametrics']
]);
const topicLink=topic=>topics.includes(topic)?`<a href="#topic/${pathId(topic)}">${h(topic)}</a>`:h(topic);
const route=r=>r.note?'notes/'+r.id:'schedule/'+r.id;
const allRecords=[...live].sort((a,b)=>b.date.localeCompare(a.date));
const pen=`<a class="actionlink" href="#write">${icon('pen')}Write a note</a>`;
const dateLine=row=>`<time datetime="${row.date}">${day(row.date)}</time>${row.time?' · '+h(row.time):''}`;
const options=(items,selected)=>items.map(t=>`<option ${selected===t?'selected':''}>${h(t)}</option>`).join('');
const select=(id,aria,items,selected)=>`<label class="selectbox"><select id="${id}" aria-label="${aria}">${options(items,selected)}</select>${icon('down')}</label>`;
const warn=error?`<p role="alert" class="warning">${h(error)}</p>`:'';
const noteText=row=>[person(row),row.date,day(row.date),row.summary,row.note,row.presenter,row.presenterNote?.summary,row.presenterNote?.note,...Object.values(R.resolve(row))].join(' ');
const plain=s=>h(s).replace(/\n/g,'<br>');
const clip=(s,len)=>s.length>len?s.slice(0,len).replace(/\s+\S*$/,'')+'…':s;
function entry(row){
  const p=R.resolve(row),href='#'+route(row),author=person(row);
  return `<article class="entry">
    <div class="byline"><time datetime="${row.date}">${day(row.date)}</time>${author?'<span>'+h(author)+'</span>':''}</div>
    <div class="entry-copy"><h3><a href="${href}">${h(p.title)}</a></h3>
    <div class="authors">${paperInfo(p)}</div>
    <p>${h(clip(row.presenterNote?.summary||row.summary||row.note,230))}</p>
    <div class="entry-end">${topicLink(p.topic)}${separator}${ext(p.url,'Paper')}</div></div>
  </article>`;
}
function empty(){
  return `<div class="empty"><p>Notes will appear here after the first discussion.</p><a href="#readings">Explore the reading list</a></div>`;
}
function nextMeeting(){
  const next=upcoming.find(x=>R.inSession(x.date)),p=next&&R.resolve(next);
  return `<section class="upcoming" id="next-meeting">
    <h2>${icon('calendar')}Next meeting</h2>
    ${next?`<div class="timing">${dateLine(next)}</div><h3><a href="#${route(next)}">${h(p.title)}</a></h3>
       <p>${paperInfo(p)}</p>`:`<p>${R.today()>R.term.last?'Spring 2027 has ended.':h(g.schedule)}</p>`}
    <div class="meeting-more"><a class="text-link" href="#schedule">Schedule</a><a class="text-link" href="#about">How to join</a></div>
  </section>`;
}
function indexTopics(){
  return `<section class="recent"><h2>${icon('book')}Reading list</h2>
    ${topics.map(topic=>`<a class="topic-row" href="#topic/${pathId(topic)}">${h(topic)}<span>${allPapers.filter(p=>p.topic===topic).length}</span></a>`).join('')}
    <a class="text-link" href="#suggestions">Suggest a paper</a></section>`;
}
function home(){
  main.innerHTML=`<div class="hero">
    <div class="hero-copy"><h1>The Weekly <em>Posterior</em></h1>
      <p>${h(g.intro)}</p>
      ${info()}
    </div>
    <img class="engraving" src="./assets/book.webp" alt="" width="1816" height="866">
  </div>
  ${warn}<div class="split">
    <section class="feed"><div class="bar"><h2>Meeting notes</h2>${pen}</div>
      ${notes.length?notes.slice(0,5).map(entry).join(''):empty()}
      ${notes.length>5?'<a class="text-link" href="#notes">Browse all notes</a>':''}
    </section>
    <aside>${nextMeeting()}${indexTopics()}</aside>
  </div>`;
}
function noteArchive(){
  main.innerHTML=`<div class="page-top"><div class="bar"><h1>Meeting notes</h1>${pen}</div></div>${warn}
    <div class="split"><section class="feed">
    ${notes.length?`<div class="filters">
      <input id="filter-notes" type="search" aria-label="Filter meeting notes" placeholder="Search by paper, member or date">
      ${select('tag','Topic',['All topics',...R.allTopics(notes.map(R.resolve))])}
    </div>`:''}
    <div id="entries" aria-live="polite"></div></section>
    <aside>${nextMeeting()}${indexTopics()}</aside></div>`;
  const draw=()=>{
    const filtered=notes.filter(n=>(!byId('tag').selectedIndex||R.resolve(n).topic===byId('tag').value)&&match(noteText(n),byId('filter-notes').value));
    byId('entries').innerHTML=filtered.length?filtered.map(entry).join(''):notes.length?'<p class="empty">No notes match. Try a different topic or shorter search.</p>':empty();
  };
  for(const id of ['filter-notes','tag'])byId(id)?.addEventListener('input',draw);
  draw();
}
function meetingMarkup(r){
  const p=R.resolve(r);
  return `<div class="reading-meta">${dateLine(r)}${r.preReading?'':' '+separator+(r.note?' Notes by ':' Led by ')+h(r.by)}</div>
    <h1>${h(p.title)}</h1>
    <div class="authors">${paperInfo(p)}</div>
    <div class="reading-line">${refs(p)}${separator}${topicLink(p.topic)}</div>
    ${r.note?`<section class="note-body">
      ${r.summary?`<h2>Summary</h2><p>${plain(r.summary)}</p>`:''}
      <h2>${r.summary?'My thoughts':'Meeting note'}</h2><p>${plain(r.note)}</p></section>`:`<p>${h(g.format)} · ${h(g.duration)}. Contact ${homePerson()} for meeting details.</p>`}`;
}
function recordPage(r){
  const p=R.resolve(r);
  main.innerHTML=`<article class="prose">${r.note?breadcrumb('notes','Meeting notes',r.id):breadcrumb('schedule','Schedule')}
  ${meetingMarkup(r)}
  ${r.presenterNote?`<section class="note-body"><div class="reading-meta">Notes by ${h(r.presenter)}</div>
    <h2>Summary</h2><p>${plain(r.presenterNote.summary)}</p><h2>My thoughts</h2><p>${plain(r.presenterNote.note)}</p></section>`:''}
  ${r.preReading&&W.canPresent(r)?`<div class="endlinks"><a href="#present/${r.id}">${W.admin?'Presenter note':r.presenterNote?'Edit my note':'Add my note'}</a></div>`:''}
  ${r.note?'<div id="comments"></div>':`<div class="endlinks">${W.canEdit(r)?`<a href="#edit/${r.id}">Add meeting notes</a>`:""}${W.admin?`<a href="#plan/${r.id}">Edit meeting</a>`:""}<a href="#schedule">View schedule</a></div>`}
  </article>`;
  if(r.note)community.comments(r);
}
function datedRow(r){
  const p=R.resolve(r),author=person(r);
  return `<article class="dated"><div class="byline">${dateLine(r)}</div>
  <div><h3><a href="#${route(r)}">${h(p.title)}</a></h3><p class="authors">${paperInfo(p)}</p>
  ${author?'<p>'+(r.note?'Notes by ':'Led by ')+h(author)+'</p>':''}</div></article>`;
}
const board=window.presentationBoard({main,archive,h,byId,day,route,ext,contact});
function schedule(){board.show()}
function citations(papers){
  return `<ul class="citations" role="list">${papers.map(p=>`<li>
    <span>${h(listAuthors(p.authors))} (${p.year}).</span>
    <a href="#readings/${p.id}">${h(p.title)}</a>.
    <em>${h(p.journal)}</em>${W.admin?` <a class="edit-row" href="#manage/paper-${p.id}">Edit</a>`:""}
  </li>`).join('')}</ul>`;
}
function readingList(topic){
  main.innerHTML=`<article class="library">
    <div class="bar"><h1>Reading list</h1><div class="row-actions">${W.admin?'<a class="primary" href="#manage/add">Add paper</a><a id="manage-papers" href="#manage/papers">Manage list</a>':""}<a class="text-link" href="#suggestions">Suggest a paper</a></div></div>
    <div class="filters">
      <input type="search" id="paper-query" aria-label="Find a paper" placeholder="Search by title, author, journal or year">
      ${select('paper-tag','Filter by topic',['All topics',...topics],topic)}
    </div><div id="papers" aria-live="polite"></div>
  </article>`;
  const field=byId('paper-query'),sel=byId('paper-tag');
  function show(){
    const list=allPapers.filter(p=>match(paperSearchText(p),field.value));
    const filter=sel.selectedIndex>0?sel.value:'';
    byId('papers').innerHTML=R.paperGroups(list,filter).map(([t,group])=>
      `<section class="paper-group"><h2>${h(t)}</h2>${citations(group)}</section>`
    ).join('')||'<p class="empty">No results. Try another topic or a shorter search.</p>';
    const manage=byId('manage-papers');
    if(manage)manage.href='#manage/papers'+(filter?'/'+pathId(filter):'');
  }
  field.oninput=show;sel.onchange=()=>{
    history.replaceState(null,'',sel.selectedIndex?'#topic/'+pathId(sel.value):'#readings');
    show();
  };show();
}
function paperPage(p){
  const related=allRecords.filter(n=>n.note&&n.paper===p.id);
  main.innerHTML=`<article class="prose">
    ${breadcrumb('readings','Reading list')}${topicLink(p.topic)}
    <h1>${h(p.title)}</h1><div class="authors">${paperInfo(p)}</div>
    <div class="reading-line">${refs(p)}${W.admin?`<a href="#manage/paper-${p.id}">Edit paper</a>`:""}</div>
    <div class="endlinks"><a href="#write/${p.id}">Write a note</a><a href="#schedule/paper-${p.id}">Sign up to present</a></div>
    ${related.length?'<h2>From the group</h2>'+related.map(datedRow).join(''):''}
    </article>`;
}

function about(){
  const blogs=(W.current.blogs||[]).filter(blog=>R.safeURL(blog.url));
  main.innerHTML=`<article class="prose about">
    <h1>About</h1>
    <p>${h(g.about)} Join us in person at ${h(g.venue)} or online.</p>
    <p>${h(g.welcome)}</p>
    <p>To join, email <a href="${contact()}">${h(g.organizer)}</a>.</p>
    ${blogs.length?`<section class="blogroll" aria-labelledby="blogs-heading">
      <h2 id="blogs-heading">Blogs we read</h2>
      <ul role="list">${blogs.map(blog=>`<li>${ext(blog.url,blog.name)}</li>`).join('')}</ul>
    </section>`:''}
    <p class="site-credit">This site was built and is maintained with help from ChatGPT.</p>
    <p class="help organizer-link"><a href="#manage">${W.admin?"Manage site":"Organizer sign-in"}</a></p>
  </article>`;
}
const community=window.makeCommunity({main,notes,g,h,plain,day,byId,top,ext,contact});
const dialog=byId('search-modal'), query=byId('query');
function showResults(){
  const hay=[
    ...community.searchItems(),
    ...allRecords.map(r=>[day(r.date)+' · '+(r.note?'Note':'Meeting'),R.resolve(r).title,route(r),noteText(r)]),
    ...allPapers.map(p=>[p.journal+' · '+p.year,p.title,'readings/'+p.id,paperSearchText(p)])
  ];
  const found=query.value.trim()?hay.filter(x=>match(x.join(' '),query.value)):hay.slice(0,5);
  byId('results').innerHTML=found.map(([type,title,url])=>`<a href="#${url}"><span class="label">${h(type)}</span>${h(title)}</a>`).join('')||'<p>No results. Try another paper, topic or author.</p>';
}
function toggleMenu(value){
  byId('menu').setAttribute('aria-expanded',value);
  byId('nav').classList.toggle('active',value);
}
function search(){
  toggleMenu(false);query.value='';showResults();dialog.showModal();query.focus();
}
byId('search').onclick=search;
byId('menu').onclick=()=>toggleMenu(!byId('nav').classList.contains('active'));
byId('close-search').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{
  const box=dialog.getBoundingClientRect();
  if(e.target.closest('a')||e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)dialog.close();
});
query.oninput=showResults;
query.onkeydown=e=>{if(e.key==='Enter')byId('results').querySelector('a')?.click()};
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
  if(e.key==='Escape')toggleMenu(false);
});
document.addEventListener('click',async e=>{
  const target=e.target;
  if(!target.closest('#menu'))toggleMenu(false);
  const link=target.closest('a');
  if(link?.hash&&link.href===location.href&&!e.metaKey&&!e.ctrlKey) window.scrollTo(0,0);
  if(link?.classList.contains('skip')){e.preventDefault();main.focus();return}
  const copy=target.closest('.copy');
  if(copy&&!location.hash.startsWith('#private-note/')){
    try{
      await navigator.clipboard.writeText(location.href);
      copy.innerHTML=icon('saved')+'Copied';
      setTimeout(()=>{copy.innerHTML=icon('copy')+'Copy link'},1800);
    }catch{window.prompt('Copy this address',location.href)}
  }
});
function render(){
  if(dialog.open)dialog.close();
  toggleMenu(false);
  const [tab,part]=location.hash.slice(1).split('/');
  let key='';
  try{key=decodeURIComponent(part||'')}catch{}
  let active=tab||'home';
  const row=allRecords.find(r=>r.id===key);
  const paper=getPaper(key);
  if(tab==='notes'&&row?.note)recordPage(row);
  else if(tab==='notes'&&!key)noteArchive();

  else if(tab==='schedule'&&row)recordPage(row);
  else if(tab==='schedule'&&!key)schedule();
  else if(tab==='schedule'&&key.startsWith('paper-'))board.show(getPaper(key.slice(6)));
  else if(tab==='readings'&&paper)paperPage(paper);
  else if(tab==='readings'&&!part)readingList();
  else if(tab==='topic'&&(topics.includes(key)||oldTopics.has(key))){active='readings';readingList(topics.includes(key)?key:oldTopics.get(key))}
  else if(tab==='present'&&row){
    active='notes';
    window.noteEditor({main,item:row,asPresenter:true,h,byId});
  }
  else if(['write','edit','plan'].includes(tab)&&(!key||paper||row)){
    active=tab==='plan'?'schedule':'notes';
    const mine=tab==='write'&&paper&&!W.admin?live.filter(m=>m.paper===paper.id&&W.canPresent(m)):[];
    if(mine.length===1){
      history.replaceState(null,'','#present/'+mine[0].id);
      window.noteEditor({main,item:mine[0],asPresenter:true,h,byId});
    }else{
      const existing=row?row:(paper&&!R.find(key)?{custom:paper,date:R.today()}:undefined);
      window.noteEditor({main,item:existing,preset:paper?.id||row?.paper,h,byId,scheduled:tab==='plan'&&!row?.note});
    }
  }
  else if(tab==='people')community.people();
  else if(tab==='suggestions'){active='readings';community.suggestions()}

  else if(tab==='manage')window.manageSite({main,notes,allPapers,h,byId,live,key});
  else if(tab==='about')about();
  else if(!tab||tab==='home')home();
  else main.innerHTML=top('Page not found','This entry may have moved. <a href="#home">Return home</a> or <a href="#notes">browse the notes</a>.');
  document.querySelectorAll('#nav a').forEach(a=>{
    if(a.hash==='#'+active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');
  });
  document.title=active==='home'?'The Weekly Posterior · Bayesian Statistics Reading Group':(main.querySelector('h1')?.textContent||'Reading group')+' · The Weekly Posterior';

  window.scrollTo(0,0);
  main.focus({preventScroll:true});
}
byId('footer').innerHTML=`<span>The Weekly Posterior</span><div>${W.admin?'<a href="#manage">Manage site</a>':""}<a href="${contact('The Weekly Posterior')}">Contact</a></div>`;
async function navigate(link){
  // Check stored links before opening the editor, including after a replacement.
  if(!link&&!W.admin){
    const [tab,key]=location.hash.slice(1).split('/');
    let id=['present','edit'].includes(tab)?key:null;
    if(tab==='write'&&key){
      const mine=live.filter(m=>m.paper===key&&W.canPresent(m));
      if(mine.length===1)id=mine[0].id;
    }
    if(id&&W.noteKey(id))link={id,token:W.noteKey(id)};
  }
  if(link&&!await W.openLink(link))return;
  render();
}
window.addEventListener('hashchange',()=>navigate(W.takeLink()));
// Refresh availability without interrupting an editor.
let checking=false;
async function checkForUpdates(){
  const idle=()=>!document.hidden&&!document.querySelector('dialog[open],#editor-form,#suggest-form,.manage,details.respond[open]')&&
    /^#(schedule|home|readings|notes)?$/.test(location.hash||'#')&&!document.activeElement?.matches('input,textarea,select');
  if(checking||!idle())return;
  checking=true;
  try{
    const data=await W.request();
    if(W.version!==data.version&&idle()) location.reload();
  }catch{}finally{checking=false}
}
window.addEventListener('focus',checkForUpdates);
window.addEventListener('hashchange',()=>{if(location.hash==='#schedule')checkForUpdates()});
setInterval(()=>{if(location.hash==='#schedule')checkForUpdates()},30000);
const initialLink=W.initialLink;
delete W.initialLink;
await navigate(initialLink||W.takeLink());
})();
