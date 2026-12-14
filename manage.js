window.manageSite=function({main,notes,allPapers,h,byId:el,live,key:section}){
  const R=window.Records,W=window.Workspace;
  if(!W.guard())return;
  const draft=W.current;
  const g=draft.group;
  const topics=R.allTopics(draft.papers);
  let filter='';
  if(section==='papers'){
    try{filter=decodeURIComponent(location.hash.split('/')[2]||'')}catch{}
    if(!topics.includes(filter))filter='';
  }
  const managePath=key=>'#manage/'+key+(key==='papers'&&filter?'/'+encodeURIComponent(filter):'');
  const groups={
    people:{title:'People',singular:'reader',fields:[
      ['name','Name'],['role','Role','optional'],['website','Website','https?']
    ]},
    blogs:{title:'Blogs we read',singular:'blog',fields:[
      ['name','Display name'],['url','Blog address','https']
    ]},
    papers:{title:'Reading list',singular:'paper',fields:[
      ['title','Paper title'],['authors','Authors'],['journal','Journal'],['year','Year','year'],['doi','DOI or paper link'],['topic','Primary topic','topic']
    ]},
    suggestions:{title:'Reading suggestions',singular:'suggestion',fields:[
      ['title','Paper title'],['url','Paper link','https'],['by','Suggested by'],['date','Date','date'],['body','Why read it?','area']
    ]},
    comments:{title:'Comments',singular:'comment',fields:[
      ['noteId','Meeting note','note'],['by','Author'],['date','Date','date'],['body','Comment','area']
    ]}
  };
  const basics=[
    ['intro','Home introduction','area'],['about','About the group','area'],['welcome','Who the group is for','area'],
    ['venue','In-person location'],['schedule','Schedule announcement','area'],['duration','Meeting length'],['format','Meeting format']
  ];
  const host=[
    ['organizer','Organizer'],['email','Public contact','email'],['website','Organizer website','https']
  ];
  function field([key,label,t='text'],src,prefix){
    const id=prefix+key,value=src[key]??'';
    const required=t!=='optional'&&!t.endsWith('?');
    let control;
    const base=`id="${id}" ${required?'required':''}`;
    if(t.startsWith('area'))control=`<textarea ${base} rows="3" maxlength="3000">${h(value)}</textarea>`;
    else if(t==='note')control=`<select ${base}><option value="">Choose a note</option>${notes.map(n=>`<option value="${n.id}" ${value===n.id?'selected':''}>${n.date} · ${h(R.resolve(n).title)}</option>`).join('')}</select>`;
    else{
      const type=t.startsWith('https')?'url':t==='year'?'number':['email','date'].includes(t)?t:'text';
      const opts=t.startsWith('https')?'pattern="https://.+" placeholder="https://…"':t==='year'?'min="1500" max="2200"':t==='topic'?'list="topic-list"':'';
      control=`<input ${base} type="${type}" ${opts} value="${h(value)}" maxlength="500">`;
    }
    return `<label for="${id}">${h(label)}${required?'':' <small>Optional</small>'}${control}</label>`;
  }
  const fields=(list,src,prefix)=>list.map(q=>field(q,src,prefix)).join('');
  function values(def,prefix,obj){
    for(const [k,label,t] of def){
      const input=el(prefix+k);
      const val=input.value.trim();
      input.setCustomValidity('');
      if(input.required&&!val)input.setCustomValidity('Please enter '+label.toLowerCase()+'.');
      if(val&&t?.startsWith('https')&&!R.safeURL(val))input.setCustomValidity('Enter a valid https link.');
      if(!input.checkValidity()){
        const parent=input.closest('details');
        if(parent)parent.open=true;
        input.reportValidity();
        return false;
      }
      obj[k]=t==='year'?Number(val):val;
    }
    return true;
  }
  const selected=section==='add'||section.startsWith('paper-')?'papers':section||'papers';
  const panel=(slug,title,markup)=>'<details class="manage-part" '+(slug===selected?'open':'')+' id="section-'+slug+'"><summary>'+title+'</summary>'+markup+'</details>';
  main.innerHTML='<article class="prose editor manage">'+
    '<div class="crumb"><a href="#home">Home</a><a target="_top" href="/signout-with-chatgpt?return_to=%2F">Sign out</a></div>'+
    '<h1>Manage site</h1><div class="manage-actions"><a class="primary" href="#write">Write a note</a><a class="secondary" href="#plan">Add meeting</a><a href="#schedule">Schedule</a></div>'+
    '<p id="manage-message" role="alert"></p>'+
    panel('inbox','Inbox <span id="total"></span>','<div id="inbox" class="control-set">Loading…</div>')+
    panel('papers','Reading list','<div id="list-papers"></div>')+
    panel('meetings','Meetings &amp; notes','<div class="management-list">'+
      [...live].sort((a,b)=>b.date.localeCompare(a.date)).map(r=>'<div class="management-row"><span>'+r.date+' · '+h(R.resolve(r).title)+'</span>'+
      '<a href="#edit/'+r.id+'">'+(r.note?'Edit note':'Add notes')+'</a>'+(r.note?'':'<a href="#plan/'+r.id+'">Edit meeting</a>')+'</div>').join('')+'</div>')+
    panel('people','People','<div id="list-people"></div>')+
    panel('group','Home, About &amp; contact','<form id="group-form" class="control-set">'+fields([...basics,...host],g,'group-')+
      '<p id="group-error" role="alert"></p><button id="save-group" class="primary">Save changes</button></form>')+
    panel('blogs','Blogs we read','<div id="list-blogs"></div>')+
    panel('comments','Comments','<div id="list-comments"></div>')+
    panel('suggestions','Published suggestions','<div id="list-suggestions"></div>')+
    '<datalist id="topic-list"></datalist><dialog id="item-dialog" aria-labelledby="item-title"><div id="item-content"></div></dialog></article>';
  el('group-form').onsubmit=e=>{
    e.preventDefault();
    const item={};
    if(!values([...basics,...host],'group-',item))return;
    W.send(el('save-group'),el('group-error'),async()=>{
      await W.request({action:'content',key:'group',item,before:g});
      W.refresh('#manage/group','Changes published.');
    });
  };
  const dlg=el('item-dialog');
  const nameOf=i=>i.title||i.name||i.by+' · '+i.body;
  function paperRows(){
    el('manage-rows').innerHTML=R.paperGroups(draft.papers,filter).map(([name,rows])=>
      `<section class="manage-topic"><h3>${h(name)}</h3>${rows.map(p=>rowHTML(p,draft.papers.indexOf(p))).join('')}</section>`
    ).join('')||'<p class="help">No papers yet.</p>';
  }
  function rowHTML(item,i){
    return `<div class="management-row"><span>${h(nameOf(item))}${item.archived?' <small>(unlisted)</small>':''}</span>
      <button type="button" data-edit="${i}">Edit</button>
      <button type="button" data-remove="${i}">Remove</button></div>`;
  }
  function update(key){
    const items=draft[key],spec=groups[key];
    const panel=el('list-'+key);
    if(key==='papers'){
      el('topic-list').innerHTML=topics
        .map(t=>`<option value="${h(t)}"></option>`).join('');
    }
    const noComments=key==='comments'&&!notes.length;
    panel.innerHTML=`<div class="management-list">
    ${key==='people'?'<p class="help">The organizer appears first. Use the role “Co-organizer” to list someone next on People. Only a name is required.</p>':''}
    ${key==='papers'?`<div class="manage-filter">
      <select id="manage-topic" aria-label="Filter reading list by topic">
        <option value="">All topics</option>
        ${topics.map(t=>`<option ${filter===t?'selected':''}>${h(t)}</option>`).join('')}
      </select><button type="button" class="secondary" id="new-papers">Add paper</button>
      </div><div id="manage-rows" aria-live="polite"></div>`:`
    ${noComments?'<p>Publish a meeting note before adding a comment.</p>':`<button type="button" class="secondary" id="new-${key}">Add ${spec.singular}</button>`}
    ${items.map(rowHTML).join('')}`}</div>`;
    if(key==='papers'){
      paperRows();
      el('manage-topic').onchange=e=>{
        filter=e.target.value;
        history.replaceState(null,'',managePath('papers'));
        paperRows();
      };
    }
    panel.onclick=e=>{
      const t=e.target.closest('button');
      if(!t)return;
      if(t.id==='new-'+key){edit(key,-1,key==='papers'?{topic:filter}:{});return}
      if(t.dataset.edit!==undefined){edit(key,Number(t.dataset.edit));return}
      if(t.dataset.remove===undefined)return;
      const i=Number(t.dataset.remove);
      if(key==='papers'&&live.some(r=>r.paper===items[i].id)){
        window.alert('A meeting links to this paper. Choose Edit to hide it from the reading list.');return;
      }
      if(!confirm('Remove this '+spec.singular+' from the website?'))return;
      W.send(t,el('manage-message'),async()=>{
        await W.request({action:'content',key,item:items[i],before:items[i],remove:true});
        W.refresh(managePath(key),'Removed.');
      });
    };
  }
  function relatedPicker(item){
    const primary=el('edit-topic'),select=el('add-topic'),list=el('chosen-topics');
    primary.placeholder='Choose a topic or type a new one';
    primary.maxLength=200;
    const chosen=new Set(item.relatedTopics||[]);
    const same=t=>t.toLowerCase()===primary.value.trim().toLowerCase();
    function draw(){
      item.relatedTopics=R.topicNames([...chosen].filter(t=>!same(t)));
      const options=topics.filter(t=>!same(t)&&!chosen.has(t));
      select.innerHTML='<option value="">Add a topic</option>'+options.map(t=>`<option>${h(t)}</option>`).join('');
      select.disabled=!options.length;
      list.innerHTML=item.relatedTopics.map((t,i)=>
        `<button type="button" data-drop="${i}" aria-label="Remove ${h(t)}">${h(t)} <span aria-hidden="true">×</span></button>`
      ).join('');
    }
    select.onchange=()=>{if(select.value){chosen.add(select.value);draw()}};
    list.onclick=e=>{
      const button=e.target.closest('button[data-drop]');
      if(button){chosen.delete(item.relatedTopics[Number(button.dataset.drop)]);draw();select.focus()}
    };
    primary.oninput=draw;
    draw();
  }
  function edit(key,i,initial={},source){
    const spec=groups[key];
    const item=i<0?{id:'entry-'+crypto.getRandomValues(new Uint32Array(2)).join('-'),...(['comments','suggestions'].includes(key)?{date:R.today()}:{}),...initial}:{...draft[key][i]};
    if(key==='papers'&&!item.doi)item.doi=item.url||'';
    el('item-content').innerHTML=`<h2 id="item-title">${i<0?'Add':'Edit'} ${spec.singular}</h2>
      <form class="control-set" id="item-form" novalidate>
        ${fields(spec.fields,item,'edit-')}
        ${key==='papers'?`<div><label for="add-topic">Related topics <small>Optional</small><select id="add-topic"></select></label>
          <div id="chosen-topics" aria-live="polite"></div></div>
          <label class="consent"><input type="checkbox" id="edit-archived" ${item.archived?'checked':''}>Hide from the reading list</label>`:''}
        <p role="alert" id="item-error"></p>
        <div class="actions"><button class="primary" type="submit" id="save-item">Save changes</button><button class="secondary" type="button" id="item-cancel">Cancel</button></div>
      </form>`;
    el('item-cancel').onclick=()=>dlg.close();
    el('item-form').onsubmit=e=>{
      e.preventDefault();
      if(!values(spec.fields,'edit-',item))return;
      if(key==='papers'){
        item.topic=topics.find(t=>t.toLowerCase()===item.topic.toLowerCase())||item.topic;
        item.doi=item.doi.replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i,'');
        const link=R.safeURL(item.doi);
        if(!link&&!/^10\.\d{4,9}\/\S+$/i.test(item.doi)){el('item-error').textContent='Use a DOI starting with 10. or an https link.';return}
        if(draft.papers.some((p,j)=>j!==i&&(link?p.url===link:p.doi?.toLowerCase()===item.doi.toLowerCase()))){el('item-error').textContent='This paper is already on the list.';return}
        if(link){item.url=link;delete item.doi}else delete item.url;
        if(el('edit-archived').checked)item.archived=true;
        else delete item.archived;
      }
      W.send(el('save-item'),el('item-error'),async()=>{
        const result=await W.request({action:'content',key,item,before:draft[key][i]});
        if(source)await W.request({action:'dismiss',id:source}).catch(()=>{});
        W.refresh(section==='add'||section.startsWith('paper-')?'#readings/'+result.id:managePath(key),'Changes saved and published.');
      });
    };
    if(key==='papers'){
      relatedPicker(item);
      const input=el('edit-doi');
      const first=el('item-form').querySelector('label');
      const label=input.closest('label');
      first.before(label);
      label.insertAdjacentHTML('afterend','<button class="text-link" id="lookup-doi" type="button">Look up DOI</button>');
      el('lookup-doi').onclick=async e=>{
        const doi=input.value.trim().replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i,'');
        const err=el('item-error'),b=e.currentTarget;
        if(!/^10\.\d{4,9}\/\S+$/i.test(doi)){err.textContent='Enter a DOI to look up. For another link, fill in the details below.';return}
        b.disabled=true;b.textContent='Looking up…';
        try{
          const response=await fetch('https://api.crossref.org/works/'+encodeURIComponent(doi),{signal:AbortSignal.timeout(10000)});
          if(!response.ok)throw Error();
          const p=(await response.json()).message;
          if(el('edit-doi')!==input)return;
          const a=(p.author||[]).map(x=>x.family||x.name).filter(Boolean);
          const found={title:p.title?.[0],journal:p['container-title']?.[0],authors:a.length>3?a[0]+' et al.':a.join(' & '),year:(p['published-print']||p.published||p.issued)?.['date-parts']?.[0]?.[0]};
          for(const k in found)if(found[k]&&!el('edit-'+k).value)el('edit-'+k).value=found[k];
          err.textContent='Check the citation and choose or type a topic.';
        }catch{err.textContent='Could not find that DOI. You can still enter the details manually.'}
        finally{b.disabled=false;b.textContent='Look up DOI'}
      };
    }
    dlg.showModal();
  }
  Object.keys(groups).forEach(update);
  if(section==='add')edit('papers',-1);
  if(section.startsWith('paper-')){
    const idx=draft.papers.findIndex(p=>p.id===section.slice(6));
    if(idx>=0)edit('papers',idx);
  }
  dlg.onclose=()=>{if(section==='add'||section.startsWith('paper-'))history.replaceState(null,'','#manage/papers')};
  const inbox=el('inbox');
  W.request(null,'?inbox=1').then(({items})=>{
    if(inbox!==el('inbox'))return;
    el('total').textContent=items.length?'('+items.length+')':'';
    inbox.innerHTML=items.length?'':'<p class="help">No submissions waiting for review.</p>';
    for(const x of items){
      const d=x.data;
      const box=document.createElement('section');
      box.className='contribution';
      const title=d.title||R.find(d.paper)?.title||R.resolve(live.find(m=>m.id===d.noteId)||{})?.title||'Paper no longer listed';
      box.innerHTML='<p class="authors">'+h(x.kind)+' · '+h(d.by)+' · '+h(d.date)+'</p><h3>'+
        (d.url?'<a href="'+h(d.url)+'" target="_blank" rel="noopener noreferrer">'+h(title)+'</a>':h(title))+'</h3>'+
        '<p class="inbox-copy">'+h(d.body||[d.summary,d.note].filter(Boolean).join('\n\n'))+'</p>'+
        '<div class="actions"><button class="secondary" data-action="open">'+(x.kind==='suggestion'?'Add to reading list':x.kind==='note'?'Review note':'Review comment')+'</button>'+
        '<button class="remove" data-action="dismiss">Dismiss</button></div><p role="alert"></p>';
      inbox.append(box);
      box.onclick=e=>{
        const b=e.target.closest('button');if(!b)return;
        if(b.dataset.action==='dismiss'){
          if(confirm('Remove this submission from the inbox?'))W.send(b,box.querySelector('[role=alert]'),async()=>{
            await W.request({action:'dismiss',id:x.id});W.refresh('#manage/inbox','Removed from inbox.');
          });
        }else if(x.kind==='suggestion')edit('papers',-1,{title:d.title,url:d.url},x.id);
        else if(x.kind==='comment')edit('comments',-1,d,x.id);
        else{
          const old=live.find(r=>r.date===d.date);
          if(old?.note&&!confirm('There is a note for this date. Saving this submission will replace it. Continue to the editor?'))return;
          window.noteEditor({main,item:old,h,byId:el,submission:x});window.scrollTo(0,0);
        }
      };
    }
  }).catch(()=>inbox.textContent='Unable to load submissions. Reload the page to retry.');
};
