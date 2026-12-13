// Public contributions are drafts until a repository editor approves them.
window.makeCommunity=function({main,notes,g,h,plain,day,byId:el,top,ext,contact}){
  const W=window.Workspace, R=window.Records, data=W.current;
  const clean=s=>typeof s==='string'?s.trim():'';
  const text=id=>clean(el(id)?.value);
  const norm=s=>s.trim().toLowerCase();
  const label=t=>t==='suggestion'?'Reading suggestion':'Comment';
  const isCoOrganizer=p=>/^co[- ]?organizer$/i.test(clean(p.role));
  const organizers=[{name:g.organizer,website:g.website,role:'Organizer'},...data.people.filter(isCoOrganizer)];
  const roster=[...organizers,...data.people.filter(p=>!isCoOrganizer(p))];
  const personLink=p=>R.safeURL(p.website)?ext(p.website,p.name):h(p.name);
  function people(){
    main.innerHTML=`<article class="prose profiles">
      <h1>People</h1>
      <ul class="roster" role="list">${roster.map(person=>{
        const written=notes.filter(n=>norm(n.by)===norm(person.name));
        return `<li>
          <div class="person"><span>${personLink(person)}</span><span>${h(person.role||'Reader')}</span></div>
          ${written.length?`<details class="person-notes"><summary>${written.length} ${written.length===1?'note':'notes'}</summary>
            ${written.map(row=>`<a href="#notes/${row.id}">${h(R.resolve(row).title)} <time datetime="${row.date}">${day(row.date)}</time></a>`).join('')}</details>`:''}
        </li>`;
      }).join('')}</ul>
    </article>`;
  }
  function check(raw){
    if(!raw||!['comment','suggestion'].includes(raw.kind))return;
    const common={id:clean(raw.id),by:clean(raw.by),date:clean(raw.date),body:clean(raw.body)};
    if(!/^[a-z0-9_-]{4,65}$/.test(common.id)||!common.by||!common.body||!R.isDate(common.date)||common.by.length>100||common.body.length>1000)return;
    if(raw.kind==='comment'){
      const row=notes.find(r=>r.id===raw.noteId);
      if(!row)return;
      return {...common,noteId:row.id};
    }
    const url=R.safeURL(clean(raw.url)),title=clean(raw.title);
    if(!url||!title||title.length>350)return;
    return {...common,title,url};
  }
  const signed=item=>`<p class="authors">${h(item.by)} · ${day(item.date)}</p>`;
  const feedback=item=>`<article class="contribution">
    ${item.title?`<h3>${ext(item.url,item.title)}</h3>`:''}${signed(item)}
    <p>${plain(item.body)}</p></article>`;
  const form=kind=>`<form id="community-form" class="public-form">
    <label>Your name<input id="contributor" type="text" required maxlength="100" placeholder="Name to display publicly" autocomplete="name"></label>
    ${kind==='suggestion'?`<label>Paper title<input id="suggest-title" required maxlength="350"></label>
      <label>DOI or link<input id="suggest-url" required placeholder="10.… or https://…"></label>`:''}
    <label>${kind==='suggestion'?'Why read it?':'Your comment'}<textarea id="message" required maxlength="1000" rows="3" placeholder="${kind==='suggestion'?'What would you like us to discuss?':'Share a reaction or a different example.'}"></textarea></label>
    <p class="help">Only include text and a name you’re happy to share publicly. The organizer reviews submissions before posting.</p>
    <button class="secondary" type="submit">Preview ${kind}</button>
    <p id="community-error" role="alert"></p></form>
    <div id="send" hidden></div>`;
  function wire(kind,row){
    const f=el('community-form'),send=el('send');
    if(!f)return;
    f.onsubmit=e=>{
      e.preventDefault();
      const raw={kind,id:kind+'-'+crypto.getRandomValues(new Uint32Array(2)).join('-'),by:text('contributor'),body:text('message'),date:R.today()};
      if(kind==='comment')raw.noteId=row.id;
      else{
        raw.title=text('suggest-title');
        const link=text('suggest-url').replace(/^doi:\s*/i,'');
        raw.url=/^10\.\d{4,9}\/\S+$/i.test(link)?'https://doi.org/'+link:link;
      }
      const entry=check(raw);
      if(!entry){el('community-error').textContent=kind==='comment'?'Enter a name and comment.':'Please check your name, paper title, DOI or https link and suggestion.';return}
      el('community-error').textContent='';
      const subject='The Weekly Posterior · '+label(kind);
      const context=row?R.resolve(row).title:entry.title;
      const direct=[context,entry.url||location.href,entry.by+' · '+entry.date,entry.body].join('\n\n');
      const review=location.href.split('#')[0]+'#moderate/'+encodeURIComponent(JSON.stringify(raw));
      const mail=body=>contact(subject)+'&body='+encodeURIComponent(body);
      const target=mail('Please review my '+kind+' for '+context+'.\n\n'+review+'\n\n'+entry.by);
      const quick=R.repo()&&target.length<1850;
      const message=quick?target:mail(direct);
      f.hidden=true;send.hidden=false;
      send.innerHTML=`<h3>Preview</h3>${feedback(entry)}
        <p class="help">Send this ${kind} to ${h(g.email)} for review. ${quick?'The draft email contains a review link. Anyone with that link can read the submission.':'You can also copy the text below into your email app.'}</p>
        <div class="actions">${message.length<1850?`<a class="primary" href="${h(message)}">Open email draft</a>`:''}<button type="button" id="community-copy" class="secondary">Copy text</button>
        <button type="button" id="community-back">Keep editing</button></div>`;
      el('community-back').onclick=()=>{send.hidden=true;f.hidden=false;el('message').focus()};
      el('community-copy').onclick=async()=>{
        try{await navigator.clipboard.writeText(direct);el('community-copy').textContent='Copied'}catch{window.prompt('Copy for your email',direct)}
      };
    };
  }
  function suggestions(){
    main.innerHTML=`<article class="prose">
      <div class="crumb"><a href="#readings">Reading list</a></div>
      <h1>Reading suggestions</h1><p class="lead">What should we read next? Share a paper and one reason you’d like to talk about it.</p>
      ${data.suggestions.length?`<h2>From our readers</h2>${data.suggestions.map(feedback).join('')}`:''}
      <h2>Suggest a paper</h2>${form('suggestion')}</article>`;
    wire('suggestion');
  }
  function comments(row){
    const comments=data.comments.filter(c=>c.noteId===row.id);
    const github=[g.giscusRepo,g.giscusRepoId,g.giscusCategory,g.giscusCategoryId].every(Boolean);
    el('comments').innerHTML=`<section class="comments">
      ${comments.length||github?'<h2>Comments</h2>':''}${comments.map(feedback).join('')}
      ${github?'<div class="giscus" id="discussion"></div>':''}
      <details class="respond"><summary>${github?'Send a comment by email':'Leave a comment'}</summary>${form('comment')}</details>
    </section>`;
    wire('comment',row);
    if(github){
      const script=document.createElement('script');
      script.src='https://giscus.app/client.js';script.async=true;script.crossOrigin='anonymous';
      const props={repo:g.giscusRepo,'repo-id':g.giscusRepoId,category:g.giscusCategory,'category-id':g.giscusCategoryId,
        mapping:'specific',term:'Weekly Posterior / '+row.id,strict:'1',lang:'en',theme:'light',loading:'lazy',
        'reactions-enabled':'1','emit-metadata':'0','input-position':'top'};
      for(const [k,v] of Object.entries(props))script.setAttribute('data-'+k,v);
      el('discussion').append(script);
    }
  }
  function moderate(key){
    let raw=null;
    try{if(key.length<12000)raw=JSON.parse(key)}catch{}
    const item=check(raw);
    if(!item){main.innerHTML=top('Invalid review link','Ask the sender for the complete message or a new review link.');return}
    const field=raw.kind==='comment'?'comments':'suggestions', row=notes.find(n=>n.id===item.noteId);
    main.innerHTML=`<article class="prose"><h1>Review ${raw.kind}</h1>
      ${row?`<p><a href="#notes/${row.id}">${h(R.resolve(row).title)}</a></p>`:''}
      ${feedback(item)}
      <p>Verify the sender and content before publishing. Adding this to a draft only affects your browser tab.</p>
      <div class="actions"><button class="primary" id="approve" type="button">Add to site draft</button><a href="#home">Close</a></div><p id="approval-status" role="status"></p></article>`;
    el('approve').onclick=()=>{
      if(data[field].some(s=>s.id===item.id)){el('approval-status').textContent='This item is already in the draft or on the site.';return}
      const edit=JSON.parse(JSON.stringify(data));edit[field].unshift(item);
      if(W.save(edit)){location.replace('#manage');location.reload()}
      else{el('approval-status').textContent='This browser cannot keep a draft. Downloading the proposed site file instead.';W.download(edit)}
    };
  }
  function searchItems(){
    return [...roster.map(x=>['People',x.name,'people',x.role||'Reader']),
      ...data.suggestions.map(x=>['Suggestion',x.title,'suggestions',x.body+' '+x.by])];
  }
  return {people,suggestions,comments,moderate,searchItems};
};
