window.presentationBoard=function({main,archive,h,byId:el,day,route}){
  const W=window.Workspace,R=window.Records,{term}=R;
  const sessions=new Map(archive.live.map(x=>[x.date,x]));
  const dates=[];
  for(let d=term.first;d<=term.last;d=new Date(Date.parse(d)+604800000).toISOString().slice(0,10))dates.push(d);
  for(const d of sessions.keys())if(!dates.includes(d))dates.push(d);
  dates.sort();
  const leader=W.presenter;
  function available(d,preset){
    const m=sessions.get(d);
    return R.inSession(d)&&d>=R.today()&&!leader(m)&&(!preset||!m||m.paper===preset.id);
  }
  function row(d,preset){
    const m=sessions.get(d),p=m&&R.resolve(m);
    const first='<th scope="row"><time datetime="'+d+'">'+day(d)+'</time>'+(m?.time?'<small>'+h(m.time)+'</small>':'')+'</th>';
    if(!m&&term.breaks[d])return '<tr class="break">'+first+'<td colspan="2">'+h(term.breaks[d])+' · No meeting</td></tr>';
    const open=available(d,preset);
    const mine=m&&(W.admin||W.get(m.id));
    const cancel=mine&&leader(m)&&(!m.note||m.preReading&&!m.presenterNote)&&(W.admin||d>=R.today());
    const sign=open?'<button type="button" data-join="'+d+'" aria-label="Sign up for '+day(d)+'">Sign up</button>':(d<R.today()?'—':m?'Paper set':'Closed');
    return '<tr>'+first+'<td>'+(leader(m)?h(leader(m)):sign)+
      (cancel?'<button type="button" class="withdraw" data-withdraw="'+m.id+'">Cancel signup</button>':'')+
      '</td><td>'+(p?'<a href="#'+route(m)+'">'+h(p.title)+'</a>':'<span class="open-paper">Open</span>')+
      (m&&W.canEdit(m)?'<a class="add-notes" href="#edit/'+m.id+'">'+(m.note?'Edit note':'Add notes')+'</a>':'')+
      (m?.preReading&&W.canPresent(m)?'<a class="add-notes" href="#present/'+m.id+'">'+(W.admin?'Presenter note':m.presenterNote?'Edit my note':'Add my note')+'</a>':'')+'</td></tr>';
  }
  function signup(start,preset){
    const dlg=el('signup'), open=dates.filter(d=>available(d,preset));
    if(!open.length)return;
    dlg.innerHTML='<h2 id="signup-title">Sign up to present</h2><form id="reserve">'+
      '<label>Your name<input name="name" id="presenter" autocomplete="name" maxlength="90" required autofocus></label>'+
      '<label>Meeting date<select id="slot-date" required>'+open.map(d=>'<option value="'+d+'" '+(start===d?'selected':'')+'>'+day(d)+'</option>').join('')+'</select></label>'+
      '<label>Paper<select id="slot-paper" required></select></label><p class="fixed-paper" id="choice"></p>'+
      '<p class="help">Your name and paper will appear on the schedule. You’ll get a private link to write or edit your note anytime.</p>'+
      '<div class="actions"><button id="reserve-save" type="submit" class="primary">Sign up</button><button type="button" id="slot-close" class="secondary">Cancel</button></div>'+
      '<p id="reserve-error" role="alert"></p><a href="#suggestions" class="text-link">Suggest a paper outside the list</a></form>';
    const date=el('slot-date'),paper=el('slot-paper'),caption=el('choice');
    let pick=preset?.id||'';
    function showTitle(){
      const title=R.find(paper.value)?.title||'';
      caption.hidden=!title;caption.textContent=title;
    }
    function chooseDate(){
      const fixed=sessions.get(date.value);
      paper.disabled=!!fixed;
      paper.innerHTML=fixed?'<option value="'+fixed.paper+'">'+h(R.resolve(fixed).title)+'</option>':
        '<option value="">Choose from the reading list</option>'+window.paperChoices(pick);
      showTitle();
    }
    chooseDate();date.onchange=chooseDate;
    paper.onchange=()=>{pick=paper.value;showTitle()};
    el('slot-close').onclick=()=>{if(!el('reserve-save').disabled)dlg.close()};
    const token=W.random(),noteToken=W.random();
    dlg.oncancel=e=>{if(el('reserve-save')?.disabled)e.preventDefault()};
    el('reserve').onsubmit=e=>{
      e.preventDefault();
      W.send(el('reserve-save'),el('reserve-error'),async()=>{
        const chosen=date.value;
        const {id}=await W.request({action:'signup',date:chosen,name:el('presenter').value.trim(),paper:paper.value,token,noteToken});
        const kept=W.keep(id,token),saved=W.rememberNote(id,noteToken);
        dlg.innerHTML='<h2 id="signup-title">You’re signed up for '+day(chosen)+'</h2>'+
          '<div class="signup-confirm"><p>Save your private link to write or edit your note on any device, even after the meeting.</p>'+
          '<p class="help">Anyone with this link can edit your note. Keep it private.'+
          (!saved?' This browser can’t save your link. Copy it before you leave.':'')+
          (!kept?' Contact the organizer if you need to cancel.':'')+'</p>'+
          '<div id="signup-private"></div><div class="actions"><button type="button" class="primary" id="signup-done">Done</button>'+
          (saved?'<button type="button" id="write-now" class="secondary">Write a note</button>':'')+'</div></div>';
        W.privateLinkControls(id,noteToken,el('signup-private'));
        dlg.oncancel=null;
        dlg.onclose=()=>W.refresh('#schedule','Signed up for '+day(chosen)+'.');
        el('signup-done').onclick=()=>dlg.close();
        if(saved)el('write-now').onclick=()=>W.refresh('#present/'+id,'');
        el('copy-private').focus();
      });
    };
    dlg.showModal();
  }
  function show(preset){
    const free=dates.filter(d=>available(d,preset));
    const start=dates.filter(d=>d>=R.today()||sessions.has(d));
    main.innerHTML='<section class="schedule"><div class="bar"><h1>Schedule</h1><div class="row-actions">'+
      (W.admin?'<a href="#plan">Add meeting</a>':'')+'<button class="refresh" id="refresh-slots">Refresh</button></div></div>'+
      '<p><strong>Spring 2027</strong> · Mondays at '+h(window.GROUP.venue)+' and online.</p>'+
      '<p class="help">'+(free.length?'Choose an open date to present '+(preset?'<em>'+h(preset.title)+'</em>':'a paper')+'. ':'There are no open dates right now. ')+
      (preset?'<a href="#schedule">All papers</a> · ':'')+'<a href="#suggestions">Suggest a paper</a></p>'+
      '<p id="signup-result" role="alert"></p><div id="board"><table class="schedule-table" aria-label="Presentation schedule">'+
      '<thead><tr><th scope="col">Date</th><th scope="col">Presenter</th><th scope="col">Paper</th></tr></thead><tbody>'+
      start.map(d=>row(d,preset)).join('')+'</tbody></table></div><dialog id="signup" class="editor" aria-labelledby="signup-title"></dialog></section>';
    el('refresh-slots').onclick=()=>location.reload();
    el('board').onclick=e=>{
      const b=e.target.closest('button');
      if(!b)return;
      const {join,withdraw}=b.dataset;
      if(join)signup(join,preset);
      if(withdraw&&confirm('Cancel the signup for '+day(W.row(withdraw).date)+'?')){
        W.send(b,el('signup-result'),async()=>{
          await W.request({action:'cancel',id:withdraw,token:W.get(withdraw)});
          W.forget(withdraw);
          W.refresh('#schedule','Signup canceled.');
        });
      }
    };
    if(preset&&free.length)signup(free[0],preset);
  }
  return {show};
};
