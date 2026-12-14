window.escapeGroupText=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
window.paperChoices=function(picked) {
  const R=window.Records, h=window.escapeGroupText;
  const choices=R.choicesFor(picked);
  return R.topicNames(choices.map(p=>p.topic)).map(topic=>
    '<optgroup label="'+h(topic)+'">'+choices.filter(p=>p.topic===topic).map(p=>
      '<option value="'+p.id+'" '+(picked===p.id?'selected':'')+'>'+h(p.authors)+' ('+p.year+') · '+h(p.title)+'</option>'
    ).join('')+'</optgroup>').join('');
};

window.noteEditor=function({main,item,preset,h,byId:el,scheduled=false,submission,asPresenter=false}){
  const W=window.Workspace,R=window.Records;
  const old=item&&W.row(item.id);
  if(asPresenter&&!W.canPresent(old)){
    main.innerHTML='<article class="prose"><h1>Presenter note</h1><p>Open the private edit link you saved when you signed up. If you lost it, ask the organizer for a replacement.</p><a href="#about">Contact the organizer</a></article>';
    return;
  }
  if((scheduled||(old&&!asPresenter&&!W.canEdit(old)))&&!W.guard())return;
  const fixed=old&&(asPresenter||!W.admin);
  const separate=asPresenter&&old?.preReading;
  const reviewed=!W.admin&&!fixed;
  const original=separate?{date:old.date,paper:old.paper,by:old.presenter,...old.presenterNote}:submission?.data||old;
  const chosen=original?.paper||preset||'';
  const options=window.paperChoices(chosen);
  const mine=W.meetings.filter(x=>W.editKey(x.id)&&W.canPresent(x));
  const name=original?.by||'';
  const title=scheduled?(old?'Edit meeting':'Schedule a meeting'):original?.note?'Edit a note':'Write a note';
  const label=reviewed?'Submit note':scheduled?'Save meeting':original?.note?'Save changes':'Save note';
  const links=old&&!scheduled&&W.canPresent(old)&&(!old.preReading||separate);
  main.innerHTML='<article class="prose editor">'+
    '<div class="crumb"><a href="#'+(scheduled?'schedule':'notes')+'">'+(scheduled?'Schedule':'Meeting notes')+'</a>'+
    (reviewed?'<a href="#manage">Organizer sign-in</a>':W.admin?'<a href="#manage">Manage site</a>':'')+'</div>'+
    '<h1>'+title+'</h1><p class="lead">'+(scheduled?'Choose a date, presenter and paper.':'Summarize the paper and share what stood out to you. A sentence or two for each is enough.')+'</p>'+
    (reviewed&&mine.length?'<div class="my-meetings"><strong>Your presentations</strong>'+mine.map(m=>'<a href="#present/'+m.id+'">'+h(m.date)+' · '+h(R.resolve(m).title)+'</a>').join('')+'</div>':'')+
    (separate?'<p>This note will appear below the pre-meeting note.</p>':'')+
    '<form id="editor-form"><div class="pair"><label>Meeting date<input type="date" id="date" required value="'+h(original?.date||R.today())+'" '+(fixed?'readonly':'')+'></label>'+
    '<label>'+(scheduled?'Discussion lead':'Your name')+'<input id="by" autocomplete="name" maxlength="90" value="'+h(name)+'" required '+(fixed?'readonly':'')+'></label></div>'+
    (scheduled?'<label>Time and time zone <small>Optional</small><input id="time" maxlength="80" value="'+h(old?.time)+'"></label>':'')+
    (W.admin&&!scheduled&&!fixed?'<label class="consent"><input type="checkbox" id="pre-reading" '+(original?.preReading?'checked':'')+'>Pre-meeting note</label>'+
      '<label id="presenter-wrap">Presenter <small>Leave blank to allow signup</small><input id="presenter" maxlength="90" value="'+h(old?.presenter)+'"></label>':'')+
    '<label>Paper<select id="paper" required '+(fixed?'disabled':'')+'><option value="">Choose from the reading list</option>'+options+'</select></label>'+
    '<p class="help" id="citation"></p>'+
    (scheduled?'':'<label>Summary<textarea id="summary" rows="4" required maxlength="2000" placeholder="What did the authors study and find?">'+h(original?.summary)+'</textarea></label>'+
    '<label>My thoughts<textarea id="note" rows="5" required maxlength="6000" placeholder="What stood out to you?">'+h(original?.note)+'</textarea></label>')+
    '<p class="help">'+(reviewed?'Your note goes to the organizer for review. Your name and note will be public once approved.':'Saving publishes this '+(scheduled?'meeting':'note')+' on the group website.')+'</p>'+
    '<p id="error" role="alert"></p><div class="actions"><button class="primary" id="save" type="submit">'+label+'</button>'+
    '<a class="secondary" href="#'+(old?.note?'notes/'+old.id:scheduled||old?'schedule':'notes')+'">Cancel</a>'+
    (W.admin&&old&&(!fixed||separate&&original.note)?'<button class="remove" type="button" id="remove-note">Remove '+(original.note?'note':'meeting')+'</button>':'')+'</div></form>'+
    (links?'<div class="private-tools"><div id="edit-link-controls"></div><p id="link-info" class="help"></p><p role="alert" id="link-error"></p></div>':'')+'</article>';
  if(links){
    const container=el('edit-link-controls');
    const show=key=>{
      W.privateLinkControls(old.id,key,container);
      el('link-info').textContent=W.admin?'Send this link privately to the presenter. It replaces any previous link.':'Keep this link private. Anyone with it can edit your note on any device.';
    };
    if(!W.admin&&W.noteKey(old.id))show(W.noteKey(old.id));
    else{
      container.innerHTML='<button class="text-link" id="issue-note-link" type="button">'+(W.admin?'Create replacement edit link':'Get private edit link')+'</button>';
      el('issue-note-link').onclick=()=>{
        if(W.admin&&!confirm('Create a new note link for '+W.presenter(old)+'? Their previous edit link will stop working.'))return;
        W.send(el('issue-note-link'),el('link-error'),async()=>{
          const key=W.random();
          await W.request({action:'issueNoteLink',id:old.id,before:old,token:W.admin?undefined:W.get(old.id),noteToken:key});
          if(!W.admin)W.rememberNote(old.id,key);
          show(key);
          el('copy-private').focus();
        });
      };
    }
  }
  const val=k=>el(k)?.value.trim()||'';
  const citation=()=>{
    const p=R.find(val('paper'));
    el('citation').innerHTML=p?h(p.title)+' · '+h(p.journal):fixed?'':(W.admin?'<a href="#manage/add">Add a paper to the list</a>':'<a href="#suggestions">Suggest a paper outside the list</a>');
  };
  el('paper').onchange=citation;citation();
  if(el('pre-reading')){
    const sync=()=>el('presenter-wrap').hidden=!el('pre-reading').checked;
    el('pre-reading').onchange=sync;sync();
  }
  el('editor-form').onsubmit=e=>{
    e.preventDefault();
    const data={date:val('date'),by:val('by'),time:val('time')||old?.time||'',paper:val('paper'),note:val('note'),summary:val('summary')};
    if(el('pre-reading')?.checked){data.preReading=true;data.presenter=val('presenter')}
    const err=el('error');
    if(!data.by||(!scheduled&&(!data.summary||!data.note))){err.textContent='Please complete all required fields.';return}
    W.send(el('save'),err,async()=>{
      if(reviewed){
        await W.request({action:'submit',kind:'note',item:data});
        W.refresh('#notes','Your note was sent to the organizer for review.');return;
      }
      const {id}=await W.request({action:scheduled?'plan':'saveNote',id:old?.id,item:data,before:old,asPresenter,token:fixed&&!W.admin?W.editKey(old.id):undefined});
      if(submission)await W.request({action:'dismiss',id:submission.id}).catch(()=>{});
      W.refresh(scheduled?'#schedule':'#notes/'+id,scheduled?'Meeting saved.':'Note saved and published.');
    });
  };
  if(el('remove-note'))el('remove-note').onclick=()=>{
    if(!confirm(separate?'Remove the presenter’s note? The pre-meeting note and comments will stay.':old.note?'Remove this note and its comments from the public site?':'Remove this meeting from the schedule?'))return;
    W.send(el('remove-note'),el('error'),async()=>{
      await W.request({action:'removeNote',id:old.id,before:old,asPresenter});
      W.refresh(old.note?'#notes':'#schedule','Removed from the website.');
    });
  };
};
