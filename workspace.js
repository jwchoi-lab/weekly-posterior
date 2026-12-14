// Both public URLs read the same live collection. Only the organizer origin
// sends a session cookie. The signup key stays on the participant's device.
// A separate private link allows editing just the presentation note.
(() => {
  const hosted='https://the-weekly-posterior.cjw7779.chatgpt.site';
  const pages=location.hostname==='jwchoi-lab.github.io';
  const base=pages?hosted:'';
  const endpoint=base+'/api/group';
  const adminURL=hosted+'/#manage';
  const memory=new Map();
  const read=k=>{try{return memory.get(k)||localStorage.getItem(k)}catch{return memory.get(k)}};
  const store=(k,t)=>{
    try{localStorage.setItem(k,t);memory.delete(k);return true}
    catch{memory.set(k,t);return false}
  };
  const get=id=>read('weekly-presenter:'+id);
  const keep=(id,t)=>store('weekly-presenter:'+id,t);
  const noteKey=id=>read('weekly-note:'+id);
  const rememberNote=(id,t)=>store('weekly-note:'+id,t);
  function forget(id){
    for(const prefix of ['weekly-presenter:','weekly-note:']){
      memory.delete(prefix+id);
      try{localStorage.removeItem(prefix+id)}catch{}
    }
  }
  function takeLink(){
    if(!location.hash.startsWith('#private-note/'))return null;
    const found=/^#private-note\/([a-z0-9][a-z0-9_-]{0,125})\/([a-f0-9]{64})$/.exec(location.hash);
    history.replaceState(null,'',found?'#present/'+found[1]:'#schedule');
    return found?{id:found[1],token:found[2]}:{};
  }
  const initialLink=takeLink();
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
  const W=window.Workspace={pages,adminURL,get,keep,random,request,rememberNote,forget,noteKey,takeLink,initialLink,
    editKey:id=>noteKey(id)||get(id),
    presenter:r=>r?.preReading?r.presenter:r?.presenter||r?.by,
    canPresent(r){return !!(W.presenter(r)&&(W.admin||W.editKey(r.id)))},
    async openLink(link){
      const main=document.getElementById('main');
      const route=location.hash;
      main.innerHTML='<p class="loading-group" role="status">Checking your private edit link…</p>';
      try{
        if(!link.token)throw Error('This edit link is incomplete. Open the full private link from your signup.');
        const {version}=await request({action:'checkNoteLink',...link});
        if(location.hash!==route)return false;
        const saved=rememberNote(link.id,link.token);
        if(version!==W.version&&saved){location.reload();return false}
        if(!W.row(link.id))throw Error('Refresh the schedule, then open your private link again.');
        return true;
      }catch(e){
        if(location.hash!==route)return false;
        main.innerHTML='<article class="prose"><h1>Private edit link</h1><p id="link-problem" role="alert"></p><a href="#schedule">Schedule</a> · <a href="#about">Contact the organizer</a></article>';
        document.getElementById('link-problem').textContent=e.message;
        return false;
      }
    },
    privateLinkControls(id,key,container){
      const address=location.origin+location.pathname+'#private-note/'+id+'/'+key;
      container.innerHTML='<div class="actions"><button type="button" class="secondary" id="copy-private">Copy private edit link</button><span role="status" id="copy-status"></span></div>'+
        '<div id="copy-manually" hidden><label>Copy this private link<input id="private-address" readonly autocomplete="off"></label></div>';
      const el=k=>document.getElementById(k);
      el('copy-private').onclick=async()=>{
        try{await navigator.clipboard.writeText(address);el('copy-status').textContent='Copied'}
        catch{
          el('copy-manually').hidden=false;
          const input=el('private-address');input.value=address;input.focus();input.select();
        }
      };
    },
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
    canEdit(r){return W.admin||!!(r&&!r.preReading&&W.editKey(r.id))},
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
      return true;
    }catch{
      if(pages){location.replace(hosted+'/'+location.hash);return false}
      main.innerHTML='<article class="prose"><h1>The Weekly Posterior</h1><p>The reading group could not load. Check your connection and try again.</p><button id="retry" class="primary">Try again</button></article>';
      document.getElementById('retry').onclick=()=>location.reload();
      return false;
    }
  })();
})();
