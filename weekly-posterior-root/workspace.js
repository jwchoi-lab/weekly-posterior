// Drafts are tab-local. Only a new file deployed by the repository owner changes the public site.
(() => {
  const key='weekly-posterior-draft-v5:'+location.pathname;
  const published=window.SITE_CONTENT;
  let current=published;
  try{
    const draft=JSON.parse(sessionStorage.getItem(key)||'null');
    if(draft && draft.base===JSON.stringify(published) && draft.data)current=draft.data;
    else if(draft)sessionStorage.removeItem(key);
  }catch{}
  function save(data){
    try{
      sessionStorage.setItem(key,JSON.stringify({base:JSON.stringify(published),data}));
      return true;
    }catch{return false}
  }
  function reset(){
    try{sessionStorage.removeItem(key)}catch{}
    location.reload();
  }
  function source(data){
    return 'window.SITE_CONTENT = '+JSON.stringify(data,null,2).replace(/</g,'\\u003c')+';\n';
  }
  function download(data){
    const a=document.createElement('a');
    const url=URL.createObjectURL(new Blob([source(data)],{type:'text/javascript;charset=utf-8'}));
    a.href=url;a.download='site-data.js';document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),12000);
  }
  window.Workspace={save,reset,source,download,current,published};
  window.GROUP=current.group;
  const catalog=new Map();
  for(const p of current.papers){
    if(!catalog.has(p.topic))catalog.set(p.topic,[]);
    catalog.get(p.topic).push([p.id,p.title,p.authors,p.journal,p.year,p.doi||p.url,p.hint,p.archived===true]);
  }
  window.SHELF=Array.from(catalog.entries());
  if(current!==published){
    const bar=document.getElementById('draft-status');
    bar.hidden=false;
    bar.innerHTML='<span>Draft preview · Only in this tab</span><a href="#manage">Edit site</a><button type="button" id="reset-draft">Exit preview</button>';
    document.getElementById('reset-draft').onclick=reset;
  }
})();
