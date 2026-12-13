// Both editions show one table. The hosted edition stores signups in D1.
// GitHub Pages uses open public issues, allowing signups without write access.
window.presentationBoard=function({main,archive,h,byId:el,day,route,ext,contact,review}){
  const R=window.Records;
  const hosted=document.documentElement?.dataset?.signups==='hosted';
  const repo=hosted||location.protocol==='file:'?'':R.repo();
  const {term,inSession:monday}=R;
  const plus=(d,n)=>new Date(Date.parse(d+'T12:00:00Z')+n*86400000).toISOString().slice(0,10);
  const bookedBy=r=>r.preReading?r.presenter:r.by;
  const meetings=new Map(archive.live.filter(r=>monday(r.date)).map(r=>[r.date,r]));
  const clean=(s,max)=>typeof s==='string'&&s.length<=max&&!/[\u0000-\u001f\u007f]/.test(s)?s.trim():'';
  const safeLink=s=>/^10\.\d{4,9}\/\S+$/i.test(s)?R.safeURL('https://doi.org/'+s):R.safeURL(s);
  const valid=x=>monday(x?.date)&&clean(x.presenter,90)&&clean(x.title,350)&&(!x.url||R.safeURL(clean(x.url,600)));
  let saved=new Map(),login='',pending=null,checked=0,failed=false;
  const issueTitle=d=>'[Presentation] '+d;
  const issueUrl=item=>{
    const body=['```','Presenter: '+item.presenter,'Paper: '+item.title,'Link: '+(item.url||''),'```'].join('\n');
    return repo+'/issues/new?title='+encodeURIComponent(issueTitle(item.date))+'&body='+encodeURIComponent(body);
  };
  function readIssue(issue){
    if(issue.pull_request||issue.state!=='open'||!Number.isInteger(issue.number))return;
    if(typeof issue.title!=='string'||typeof issue.body!=='string')return;
    const date=issue.title.match(/^\[Presentation\] (\d{4}-\d\d-\d\d)$/)?.[1];
    const body=issue.body?.trim().replace(/\r/g,'').match(/^```\nPresenter: (.+)\nPaper: (.+)\nLink: *(.*)\n```$/);
    if(!date||!body)return;
    const item={date,presenter:body[1].trim(),title:body[2].trim(),url:body[3].trim(),issue:issue.number};
    if(valid(item))return item;
  }
  async function readSignups(){
    const opts={cache:'no-store',signal:AbortSignal.timeout(9000)};
    if(hosted){
      const result=await fetch('./api/signups',opts);
      if(!result.ok)throw Error();
      const data=await result.json();
      login=data.signIn||'';
      return data.items.filter(valid);
    }
    if(!repo)return [];
    const api=repo.replace('https://github.com/','https://api.github.com/repos/')+'/issues';
    const items=[];
    for(let page=1;page<=10;page++){
      const result=await fetch(api+'?state=open&sort=created&direction=asc&per_page=100&page='+page,opts);
      if(!result.ok)throw Error();
      const batch=await result.json();
      if(!Array.isArray(batch))throw Error();
      for(const issue of batch){
        const item=readIssue(issue);
        if(item)items.push(item);
      }
      if(batch.length<100)return items.sort((a,b)=>a.issue-b.issue);
    }
    throw Error();
  }
  function refresh(force=false){
    if(pending)return pending;
    if(!force&&checked&&Date.now()-checked<30000)return Promise.resolve();
    pending=readSignups().then(list=>{
      const updated=new Map();
      for(const x of list)if(!updated.has(x.date))updated.set(x.date,x);
      saved=updated;
      checked=Date.now();
      failed=false;
    }).catch(()=>{failed=true;checked=0}).finally(()=>{pending=null});
    return pending;
  }
  function session(d){
    const meeting=meetings.get(d);
    const item=meeting&&bookedBy(meeting)?null:saved.get(d);
    const p=meeting&&R.resolve(meeting);
    return {date:d,meeting,item,presenter:item?.presenter||(meeting&&bookedBy(meeting))||'',
      title:p?.title||item?.title||'',url:p?.url||item?.url||''};
  }
  function dates(){
    const now=R.today(),all=[];
    for(let d=term.first;d<=term.last;d=plus(d,7))all.push(d);
    return {
      past:all.filter(d=>d<now&&(meetings.has(d)||saved.has(d))).reverse(),
      upcoming:all.filter(d=>d>=now)
    };
  }
  async function next(){
    const panel=el('next-meeting');
    if(!panel)return;
    await refresh();
    if(panel!==el('next-meeting'))return;
    const d=dates().upcoming.find(d=>session(d).title);
    if(!d)return;
    const x=session(d);
    const p=x.meeting&&R.resolve(x.meeting);
    panel.innerHTML=`${panel.querySelector('h2')?.outerHTML||'<h2>Next meeting</h2>'}
      <div class="timing">${day(d)}${x.meeting?.time?' · '+h(x.meeting.time):''}</div>
      <h3><a href="${x.meeting?'#'+route(x.meeting):'#schedule'}">${h(x.title)}</a></h3>
      ${p?`<p>${h(p.authors)} · <em>${h(p.journal)}</em> (${p.year})</p>`:''}
      ${x.presenter?`<p>Led by ${h(x.presenter)}</p>`:''}
      <div class="meeting-more"><a class="text-link" href="#schedule">Schedule</a><a class="text-link" href="#about">How to join</a></div>`;
  }
  function row(d,old,preset){
    if(term.breaks[d])return `<tr class="break"><th scope="row"><time datetime="${d}">${day(d)}</time></th>
      <td colspan="2">${h(term.breaks[d])} · No meeting</td></tr>`;
    const x=session(d);
    const m=x.meeting, issue=x.item?.issue;
    const title=m?`<a href="#${route(m)}">${h(x.title)}</a>`:
      x.url?ext(x.url,x.title):x.title?h(x.title):'<span class="open-paper">Open</span>';
    let person=old?'—':'Open';
    if(x.presenter)person=issue?ext(repo+'/issues/'+issue,x.presenter):h(x.presenter);
    else if(!old&&monday(d)){
      if(m&&preset&&preset.url!==x.url)person='Paper set';
      else if(archive.error||failed)person='Unavailable';
      else if(login)person=`<a target="_top" href="${h(login)}">Sign in to present</a>`;
      else person=`<button type="button" data-join="${d}" aria-label="Sign up for ${day(d)}">Sign up</button>`;
    }
    return `<tr><th scope="row"><time datetime="${d}">${day(d)}</time>${m?.time?'<small>'+h(m.time)+'</small>':''}</th>
      <td>${person}${x.item?.mine&&!old?`<button class="withdraw" type="button" data-withdraw="${d}">Cancel</button>`:''}</td>
      <td>${title}${x.item&&!m?`<button class="add-notes" type="button" data-write="${d}">Add notes</button>`:''}</td></tr>`;
  }
  function table(list,old=false,preset){
    return `<table class="schedule-table" aria-label="${old?'Past meetings':'Presentation schedule'}">
      <thead><tr><th scope="col">Date</th><th scope="col">Presenter</th><th scope="col">Paper</th></tr></thead>
      <tbody>${list.map(d=>row(d,old,preset)).join('')}</tbody></table>`;
  }
  function show(preset){
    const closed=R.today()>term.last;
    main.innerHTML=`<section class="schedule">
      <div class="bar"><h1>Schedule</h1><button class="refresh" id="refresh-slots" type="button">Refresh</button></div>
      <p><strong>Spring 2027</strong> · Mondays at ${h(window.GROUP.venue)} and online.</p>
      ${closed?'<p>Signups for Spring 2027 have closed.</p>':`<p>Choose an open date to present ${preset?`<em>${h(preset.title)}</em>`:'a paper'}.</p>
      <p class="help">${repo?'Confirm your signup on GitHub. Click your name to manage the issue. The earliest open signup for each date appears here.':hosted?'Your name and paper will appear here when you sign up.':'Offline preview. Open the live schedule to reserve a date.'}</p>`}
      <p role="status" id="signup-result"></p>
      <div id="board" aria-live="polite">Checking availability…</div>
      <dialog id="signup" class="editor" aria-labelledby="signup-title"></dialog>
    </section>`;
    const board=el('board'),dlg=el('signup'),msg=el('signup-result'),reload=el('refresh-slots');
    async function draw(force=false){
      reload.disabled=true;
      await refresh(force);
      if(el('board')!==board)return;
      reload.disabled=false;
      const {upcoming,past}=dates();
      const error=archive.error||(failed?'Couldn’t check signups. Refresh to try again.':'');
      board.innerHTML=`${error?`<p class="warning" role="alert">${h(error)} <a href="${contact('Presentation signup')}">Contact the organizer</a></p>`:''}
      ${upcoming.length?table(upcoming,false,preset):''}
      ${past.length?'<h2>Past meetings</h2>'+table(past,true):''}`;
    }
    reload.onclick=()=>draw(true);
    board.onclick=async e=>{
      const b=e.target.closest('button');
      if(!b)return;
      const {join,withdraw,write}=b.dataset;
      if(join)signup(session(join),preset,dlg,msg,draw);
      if(withdraw&&window.confirm('Cancel your presentation on '+day(withdraw)+'?')){
        b.disabled=true;
        try{
          await send({date:withdraw},'DELETE');
          msg.textContent='Your signup for '+day(withdraw)+' was canceled.';
        }catch(err){msg.textContent=err.message}
        await draw(true);
      }
      if(write)location.hash='#write-slot/'+write;
    };
    return draw(true);
  }
  async function send(item,method){
    const res=await fetch('./api/signups',{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(item),signal:AbortSignal.timeout(12000)});
    const data=await res.json();
    if(!res.ok||!data.ok)throw Error(data.error||'Refresh the schedule to check your signup.');
  }
  function signup(slot,preset,dlg,msg,draw){
    if(!monday(slot.date)||slot.date<R.today()||slot.presenter||failed||archive.error)return;
    const date=slot.date,fixed=!!slot.meeting;
    if(fixed&&preset&&slot.url!==preset.url)return;
    const choices=R.choicesFor(preset?.id).map(p=>`<option value="${h(p.id)}" ${preset?.id===p.id?'selected':''}>${h(p.authors)} (${p.year}) · ${h(p.title)}</option>`).join('');
    const given=preset&&!R.find(preset.id);
    dlg.innerHTML=`<h2 id="signup-title">Present on ${day(date)}</h2>
    <form id="signup-form">
      <label>Your name<input id="slot-name" autocomplete="name" required maxlength="90" placeholder="Name to show on the schedule"></label>
      ${fixed?`<p class="fixed-paper">${h(slot.title)}</p>`:`<label>Paper<select id="slot-paper" required>
      <option value="">Choose from the reading list</option><option value="custom" ${given?'selected':''}>Enter another paper</option>${choices}</select></label>
      <fieldset id="slot-other" hidden disabled>
        <label>Paper title<input id="slot-title" required maxlength="350" value="${given?h(preset.title):''}"></label>
        <label>DOI or link <small>Optional</small><input id="slot-url" maxlength="600" placeholder="10.… or https://…" value="${given?h(preset.url):''}"></label>
      </fieldset>`}
      <p class="help">${repo?'GitHub will open a public issue draft. Click Create without changing the format, then return here and refresh. To withdraw, close the issue.':hosted?'Your name and paper will be visible on the schedule. You can cancel your own signup.':'This offline copy can only prepare an email. The organizer will need to confirm your date.'}</p>
      <p id="slot-error" role="alert"></p>
      <div class="actions"><button class="primary" id="slot-submit" type="submit">${repo?'Continue on GitHub':hosted?'Confirm signup':'Prepare email'}</button>
      <button class="secondary" id="slot-close" type="button">Cancel</button></div>
    </form>`;
    const field=el('slot-paper'),form=el('signup-form'),error=el('slot-error'),submit=el('slot-submit');
    if(!fixed){
      field.onchange=()=>{el('slot-other').disabled=el('slot-other').hidden=field.value!=='custom'};
      field.onchange();
    }
    el('slot-close').onclick=()=>dlg.close();
    form.onsubmit=async e=>{
      e.preventDefault();
      const p=fixed?slot:R.find(field.value);
      const presenter=el('slot-name').value.trim();
      const link=p?'':el('slot-url').value.trim();
      const item={date,presenter,title:p?p.title:el('slot-title').value.trim(),url:p?p.url:link?safeLink(link):''};
      if((link&&!item.url)||!valid(item)||[presenter,item.title,item.url].some(x=>x.includes('```'))){
        error.textContent='Check your name, paper title and any DOI or https link.';return;
      }
      if(repo){
        const destination=issueUrl(item);
        if(destination.length>7500){error.textContent='Shorten the title or use a DOI.';return}
        msg.textContent='Finish creating the issue on GitHub, then refresh this schedule to check your date.';
        window.open(destination,'_blank','noopener,noreferrer');
        dlg.close();return;
      }
      if(!hosted){
        window.location.href=contact('Present on '+day(date))+'&body='+encodeURIComponent([presenter,item.title,item.url].join('\n'));dlg.close();return;
      }
      submit.disabled=true;
      try{
        await send(item,'POST');
        msg.textContent='You’re signed up for '+day(date)+'.';
        dlg.close();
      }catch(err){error.textContent=err.message||'Refresh the schedule and try again.'}
      finally{submit.disabled=false;await draw(true)}
    };
    dlg.showModal();
    el('slot-name').focus();
  }
  async function writeSlot(date){
    main.innerHTML='<p class="page-top">Loading presentation…</p>';
    await refresh();
    if(location.hash!=='#write-slot/'+date)return;
    const x=session(date);
    if(failed||!x.item||x.meeting){
      main.innerHTML='<div class="page-top"><h1>Presentation unavailable</h1><a href="#schedule">Return to schedule</a></div>';return;
    }
    const p=R.shelf.find(p=>p.url===x.url||p.title===x.title);
    const item={date,by:x.presenter,paper:p?.id||'',id:date+'-presentation'};
    if(!p)item.custom={title:x.title,url:x.url};
    window.noteEditor({main,item,h,byId:el,review});
    document.title='Write a note · The Weekly Posterior';
    main.focus();
  }
  return {show,next,writeSlot};
};
