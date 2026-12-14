window.escapeGroupText=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');
window.paperChoices=function(picked,available) {
  const R=window.Records, h=window.escapeGroupText;
  const choices=available||R.choicesFor(picked);
  return R.topicNames(choices.map(p=>p.topic)).map(topic=>
    '<optgroup label="'+h(topic)+'">'+choices.filter(p=>p.topic===topic).map(p=>
      '<option value="'+p.id+'" '+(picked===p.id?'selected':'')+'>'+h(p.authors)+' ('+p.year+') · '+h(p.title)+'</option>'
    ).join('')+'</optgroup>').join('');
};

window.meetingEditor=function({main,item,h,byId:el}){
  const W=window.Workspace;
  if(!W.guard())return;
  const old=item&&W.row(item.id);
  main.innerHTML='<article class="prose editor">'+
    '<div class="crumb"><a href="#schedule">Schedule</a><a href="#manage/meetings">Manage meetings</a></div>'+
    '<h1>'+(old?'Edit meeting':'Add meeting')+'</h1>'+
    '<form id="editor-form"><div class="pair"><label>Date<input type="date" id="date" required value="'+h(old?.date||'')+'"></label>'+
    '<label>Time and time zone <small>Optional</small><input id="time" maxlength="80" value="'+h(old?.time||'')+'"></label></div>'+
    '<label>Presenter <small>Leave blank to allow signup</small><input id="by" maxlength="90" value="'+h(old?.by||'')+'"></label>'+
    '<label>Paper<select id="paper" required><option value="">Choose a paper</option>'+window.paperChoices(old?.paper)+'</select></label>'+
    '<p class="help">After the meeting date, a paper with a presenter is automatically removed from signup choices. It stays on the reading list.</p>'+
    '<p id="error" role="alert"></p><div class="actions"><button type="submit" id="save" class="primary">Save meeting</button>'+
    '<a class="secondary" href="#manage/meetings">Cancel</a>'+
    (old?'<button type="button" class="remove" id="remove-meeting">Remove meeting</button>':'')+'</div></form></article>';
  const val=k=>el(k).value.trim();
  el('editor-form').onsubmit=e=>{
    e.preventDefault();
    W.send(el('save'),el('error'),async()=>{
      const fields={date:val('date'),time:val('time'),by:val('by'),paper:val('paper')};
      await W.request({action:'plan',id:old?.id,before:old,item:fields});
      W.refresh('#manage/meetings','Meeting saved.');
    });
  };
  if(old)el('remove-meeting').onclick=()=>{
    if(!confirm('Remove this meeting? Its paper may become available for signup again.'))return;
    W.send(el('remove-meeting'),el('error'),async()=>{
      await W.request({action:'removeMeeting',id:old.id,before:old});
      W.refresh('#manage/meetings','Meeting removed.');
    });
  };
};
