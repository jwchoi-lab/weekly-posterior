// Both public URLs read the same live collection. Only the organizer origin
// sends a session cookie. The sign-up key stays on the participant's device.
(() => {
  const hosted='https://the-weekly-posterior.cjw7779.chatgpt.site';
  const pages=location.hostname==='jwchoi-lab.github.io';
  const base=pages?hosted:'';
  const endpoint=base+'/api/group';
  const adminURL=hosted+'/#manage';
  const get=k=>{try{return localStorage.getItem('weekly-presenter:'+k)}catch{return null}};
  const keep=(id,t)=>{try{localStorage.setItem('weekly-presenter:'+id,t);return true}catch{return false}};
  const random=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),n=>n.toString(16).padStart(2,'0')).join('');
  async function request(body,suffix=''){
    let resp,result;
    try{
      resp=await fetch(endpoint+suffix,{cache:'no-store',credentials:pages?'omit':'same-origin',signal:AbortSignal.timeout(12000),
        ...(body?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});
      result=await resp.json();
    }catch{
      throw Error('Could not reach the group. Check your connection and refresh to see whether the change was saved.');
    }
    if(!resp.ok || result.error)throw Error(result.error||'Could not save. Try again.');
    return result;
  }
  const W=window.Workspace={pages,adminURL,get,keep,random,request,
    refresh(hash,message){
      try{sessionStorage.setItem('posterior-saved',message)}catch{}
      history.replaceState(null,'',hash);
      location.reload();
    },
    flash(){
      let msg='';
      try{msg=sessionStorage.getItem('posterior-saved');sessionStorage.removeItem('posterior-saved')}catch{}
      if(!msg)return;
      const bar=document.getElementById('save-status');
      bar.textContent=msg;bar.hidden=false;setTimeout(()=>bar.hidden=true,6500);
    },
    row(id){return W.meetings.find(r=>r.id===id)},
    canEdit(r){return W.admin||!!(r&&!r.preReading&&W.get(r.id))},
    async send(button,err,task){
      if(button.disabled)return;
      const caption=button.textContent;
      button.disabled=true;button.textContent='Saving…';err.textContent='';
      try{await task()}
      catch(e){err.textContent=e.message;err.scrollIntoView({block:'nearest'});button.disabled=false;button.textContent=caption}
    },
    guard(){
      if(W.admin)return true;
      if(pages){location.replace(hosted+'/'+location.hash);return false}
      const link=W.signedIn?'/signout-with-chatgpt?return_to=%2F%23manage':'/signin-with-chatgpt?return_to='+encodeURIComponent('/'+location.hash);
      document.getElementById('main').innerHTML='<article class="prose"><h1>Organizer sign-in</h1><p>'+
        (W.signedIn?'This account does not have editing access. Sign out to switch accounts.':'Sign in with the account that owns The Weekly Posterior to edit the group’s pages.')+
        '</p><div class="actions"><a class="primary" target="_top" href="'+link+'">'+(W.signedIn?'Sign out':'Sign in with ChatGPT')+'</a><a href="#home">Home</a></div></article>';
      return false;
    }
  };
  W.ready=(async()=>{
    if(pages&&/^#(manage|plan)(\/|$)/.test(location.hash)){location.replace(hosted+'/'+location.hash);return false}
    const main=document.getElementById('main');
    main.innerHTML='<p class="loading-group" role="status">Loading The Weekly Posterior…</p>';
    try{
      const snapshot=await request();
      if(!snapshot.content?.group||!Array.isArray(snapshot.meetings))throw Error();
      W.current=snapshot.content;
      W.meetings=snapshot.meetings;
      W.version=snapshot.version;
      W.admin=snapshot.admin===true&&!pages;
      W.signedIn=snapshot.signedIn===true&&!pages;
      window.GROUP=W.current.group;
      const catalog=new Map();
      for(const p of W.current.papers){
        if(!catalog.has(p.topic))catalog.set(p.topic,[]);
        catalog.get(p.topic).push([p.id,p.title,p.authors,p.journal,p.year,p.doi||p.url,null,p.archived===true]);
      }
      window.SHELF=Array.from(catalog.entries());
      return true;
    }catch{
      if(pages){location.replace(hosted+'/'+location.hash);return false}
      main.innerHTML='<article class="prose"><h1>The Weekly Posterior</h1><p>The reading group could not load. Check your connection and try again.</p><button id="retry" class="primary">Try again</button></article>';
      document.getElementById('retry').onclick=()=>location.reload();
      return false;
    }
  })();
})();
