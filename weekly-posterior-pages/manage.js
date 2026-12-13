// The file editor has no write access to the live site.
window.manageSite=function({main,notes,allPapers,h,byId:el,live}){
  const R=window.Records,W=window.Workspace;
  const draft=JSON.parse(JSON.stringify(W.current));
  const g=draft.group;
  const groups={
    people:{title:'People',singular:'reader',fields:[
      ['name','Name'],['role','Role','optional'],['website','Website','https?']
    ]},
    papers:{title:'Reading list',singular:'paper',fields:[
      ['title','Paper title'],['authors','Authors'],['journal','Journal'],['year','Year','year'],['doi','DOI or paper link'],['topic','Topic','topic'],['hint','Where to start','area?']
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
  const connection=[
    ['repo','GitHub repository (owner/repository)','optional'],['branch','Publishing branch'],['timeZone','Time zone, e.g. America/New_York'],
    ['giscusRepo','data-repo','optional'],['giscusRepoId','data-repo-id','optional'],['giscusCategory','data-category','optional'],['giscusCategoryId','data-category-id','optional']
  ];
  const allGroup=[...basics,...host,...connection];
  let openEditor=false;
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
  const upload=R.repo()?`<a class="text-link" href="${h(R.repo())}/upload/${encodeURIComponent(g.branch)}" target="_blank" rel="noopener noreferrer">Open GitHub upload</a>`:'';
  main.innerHTML=`<article class="prose editor manage">
    <div class="crumb"><a href="#home">Home</a><a href="#write">Write a note</a></div>
    <h1>Edit site</h1>
    <p class="lead">Preview changes in this tab. Only someone with repository access can publish them.</p>
    <div class="publish-guide">
      <h2>How to publish</h2>
      <ol><li>Edit a section. Select <strong>Apply</strong> after editing a list item.</li>
      <li>Choose <strong>Preview changes</strong> to check the draft. Use <strong>Edit site</strong> in the draft preview bar to return.</li>
      <li>Download <strong>site-data.js</strong> and replace that file in the root of the GitHub repository. Commit the change.</li></ol>
      <details><summary lang="ko">한국어로 수정 방법 보기</summary>
      <div lang="ko"><p>소개글과 모임 정보는 <b>Home &amp; About</b>, 멤버는 <b>People</b>, 논문은 <b>Reading list</b>에서 바꿉니다. 목록에 항목을 추가하거나 수정한 뒤 <b>Apply</b>를 누르세요.</p>
      <p><b>Preview changes</b>를 누르면 이 탭에서만 변경된 화면을 볼 수 있습니다. 미리보기 상단의 <b>Edit site</b>로 돌아와 <b>Download site-data.js</b>를 누르세요. GitHub 저장소 첫 화면에서 <b>Add file → Upload files</b>로 같은 이름의 파일을 올리고 <b>Commit changes</b>를 누르세요.</p>
      <p>일정과 모임 기록은 별도로 관리합니다. <b>Schedule</b>에서 날짜별로 <b>Sign up</b>을 선택해 발표를 신청하세요. <b>Write a note</b>에서 만든 JSON 파일을 <b>_data/meetings/</b>에 올리세요. 이미 올린 노트는 해당 글 상단의 <b>Edit note</b>를 사용하세요.</p></div></details>
    </div>
    <div class="manage-actions">
      <button type="button" id="preview-site" class="secondary">Preview changes</button>
      <button type="button" id="export-site" class="primary">Download site-data.js</button>${upload}
    </div>
    <p id="manage-message" role="status"></p>
    <details class="manage-part" open><summary>Home &amp; About</summary><div class="control-set">
      ${fields(basics,g,'group-')}
    </div></details>
    <details class="manage-part"><summary>Organizer &amp; contact</summary><div class="control-set">${fields(host,g,'group-')}</div></details>
    ${Object.entries(groups).map(([key,spec])=>`<details class="manage-part" id="section-${key}"><summary>${spec.title}</summary>
      <div id="list-${key}"></div></details>`).join('')}
    <details class="manage-part"><summary>GitHub &amp; comments</summary><div class="control-set">
      <p>On a github.io site the repository is detected automatically. Fill it in for a custom domain.</p>
      ${fields(connection.slice(0,3),g,'group-')}
      <h3>GitHub Discussions</h3>
      <p>Leave all four fields empty to use email review. For live threads, enable Discussions in a public repository, install the <a href="https://github.com/apps/giscus" target="_blank" rel="noopener noreferrer">giscus app</a> and copy the four values from <a href="https://giscus.app/" target="_blank" rel="noopener noreferrer">giscus.app</a>. Use only the public values. Never enter a token.</p>
      ${fields(connection.slice(3),g,'group-')}
    </div></details>
    <datalist id="topic-list">${R.topics.map(t=>`<option value="${h(t)}"></option>`).join('')}</datalist>
    <dialog id="item-dialog" aria-labelledby="item-title"><div id="item-content"></div></dialog>
    <div class="endlinks"><a href="#plan">Add a meeting</a><a href="#write">Write a note</a><a href="#notes">Edit a published note</a></div>
  </article>`;
  const msg=(text,problem=false)=>{
    const p=el('manage-message');
    p.textContent=text;p.classList.toggle('warning',problem);
  };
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
  function groupValues(){
    if(openEditor||!values(allGroup,'group-',g))return false;
    try{new Intl.DateTimeFormat('en',{timeZone:g.timeZone})}catch{msg('Check the time zone under GitHub & comments.',true);return false}
    const ids=[g.giscusRepo,g.giscusRepoId,g.giscusCategory,g.giscusCategoryId];
    const repoPattern=/^[a-z0-9_.-]+\/[a-z0-9_.-]+$/i;
    if(g.repo&&!repoPattern.test(g.repo)){msg('Enter owner/repository or leave the field blank.',true);return false}
    if(ids.some(Boolean)&&(!ids.every(Boolean)||!repoPattern.test(g.giscusRepo))){msg('Complete the four giscus fields or clear all four.',true);return false}
    return true;
  }
  const dlg=el('item-dialog');
  const nameOf=i=>i.title||i.name||i.by+' · '+i.body;
  function update(key){
    const items=draft[key],spec=groups[key];
    const panel=el('list-'+key);
    const noComments=key==='comments'&&!notes.length;
    panel.innerHTML=`<div class="management-list">
    ${key==='people'?'<p class="help">The organizer appears first. Use the role “Co-organizer” to list someone next on People. Only a name is required.</p>':''}
    ${key==='papers'?'<p class="help">Type a new topic to create a group. To keep a citation available for older notes, choose Edit and hide it from the reading list.</p>':''}
    ${noComments?'<p>Publish a meeting note before adding a comment.</p>':`<button type="button" class="secondary" id="new-${key}">Add ${spec.singular}</button>`}
    ${items.map((item,i)=>`<div class="management-row"><span>${h(nameOf(item))}${key==='papers'&&item.archived?' <small>(unlisted)</small>':''}</span>
      <button type="button" data-edit="${i}">Edit</button>
      <button type="button" data-remove="${i}">Remove</button></div>`).join('')}</div>`;
    panel.onclick=e=>{
      const t=e.target.closest('button');
      if(!t)return;
      if(t.id==='new-'+key){edit(key,-1);return}
      if(t.dataset.edit!==undefined){edit(key,Number(t.dataset.edit));return}
      if(t.dataset.remove===undefined)return;
      const i=Number(t.dataset.remove);
      if(key==='papers'&&live.some(r=>r.paper===items[i].id)){
        window.alert('A meeting links to this paper. Choose Edit to hide it from the reading list.');return;
      }
      if(!window.confirm('Remove this entry from your draft?'))return;
      items.splice(i,1);update(key);msg('Removed from the working copy. Preview or download to keep your change.');
    };
  }
  function edit(key,i){
    const spec=groups[key];
    const item=i<0?{id:'entry-'+crypto.getRandomValues(new Uint32Array(2)).join('-'),...(['comments','suggestions'].includes(key)?{date:R.today()}:{})}:{...draft[key][i]};
    if(key==='papers'&&!item.doi)item.doi=item.url||'';
    el('item-content').innerHTML=`<h2 id="item-title">${i<0?'Add':'Edit'} ${spec.singular}</h2>
      <form class="control-set" id="item-form" novalidate>
        ${fields(spec.fields,item,'edit-')}
        ${key==='papers'?`<label class="consent"><input type="checkbox" id="edit-archived" ${item.archived?'checked':''}>Hide from the reading list</label>`:''}
        <p role="alert" id="item-error"></p>
        <div class="actions"><button class="primary" type="submit">Apply</button><button class="secondary" type="button" id="item-cancel">Cancel</button></div>
      </form>`;
    el('item-cancel').onclick=()=>dlg.close();
    el('item-form').onsubmit=e=>{
      e.preventDefault();
      if(!values(spec.fields,'edit-',item))return;
      if(key==='papers'){
        item.doi=item.doi.replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i,'');
        const link=R.safeURL(item.doi);
        if(!link&&!/^10\.\d{4,9}\/\S+$/i.test(item.doi)){el('item-error').textContent='Use a DOI starting with 10. or an https link.';return}
        if(draft.papers.some((p,j)=>j!==i&&(link?p.url===link:p.doi?.toLowerCase()===item.doi.toLowerCase()))){el('item-error').textContent='This paper is already on the list.';return}
        if(link){item.url=link;delete item.doi}else delete item.url;
        if(el('edit-archived').checked)item.archived=true;
        else delete item.archived;
      }
      if(i>=0)draft[key][i]=item;
      else if(key==='people')draft[key].push(item);
      else draft[key].unshift(item);
      dlg.close();update(key);msg('Applied to the working copy. Preview or download to keep your changes.');
    };
    openEditor=true;dlg.showModal();
  }
  dlg.onclose=()=>{openEditor=false};
  Object.keys(groups).forEach(update);
  el('preview-site').onclick=()=>{
    if(!groupValues())return;
    if(W.save(draft)){location.replace('#home');location.reload()}
    else msg('This browser cannot keep a preview. You can still download the file.',true);
  };
  el('export-site').onclick=()=>{
    if(!groupValues())return;
    W.download(draft);
    msg('File prepared. Replace site-data.js in the root of your repository to publish it.');
  };
};
