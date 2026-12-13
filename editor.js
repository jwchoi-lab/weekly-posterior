// Prepare a single public meeting file. No account tokens or automatic submissions.
window.noteEditor=function({main,item,preset,h,byId:el,review,scheduled=false}){
  const R=window.Records, g=window.GROUP, custom=item?.custom;
  let generated=null, draftID=item?.id||'', output='';
  const repo=R.repo(),branch=encodeURIComponent(g.branch);
  const options=(arr,selected)=>arr.map(x=>`<option ${x===selected?'selected':''}>${h(x)}</option>`).join('');
  const picked=item?.paper||preset||'';
  const choices=R.choicesFor(picked);
  const paperTopic=p=>p.topic||'Other topics';
  const paperChoices=R.topicNames(choices.map(paperTopic)).map(topic=>`<optgroup label="${h(topic)}">${choices.filter(p=>paperTopic(p)===topic).map(p=>`<option value="${p.id}" ${picked===p.id?'selected':''}>${h(p.authors)} (${p.year}) · ${h(p.title)}</option>`).join('')}</optgroup>`).join('');
  const topics=R.topicNames([...R.topics,'Other topics',custom?.topic]);
  main.innerHTML=`<article class="prose editor">
    <div class="crumb"><a href="#notes">Meeting notes</a><label class="import">Load a saved file<input id="import" type="file" accept=".json,application/json"></label></div>
    <div id="import-status" role="alert"></div>
    <h1>${scheduled?'Schedule a meeting':item?.note?'Edit a note':'Write a note'}</h1>
    <p class="lead">${scheduled?'Pick a paper and a date. You can add the notes to this same entry after the meeting.':'Summarize the paper and share what stood out to you. A sentence or two for each is enough.'}</p>
    <form id="editor-form">
      <div class="pair">
        <label>Meeting date<input id="date" type="date" required value="${h(item?.date||R.today())}"></label>
        <label>${scheduled?'Discussion lead':'Your name'}<input id="by" required autocomplete="name" maxlength="90" placeholder="Name for the public page" value="${h(item?.by)}"></label>
      </div>
      ${item?.preReading?`<label class="consent"><input type="checkbox" id="pre-reading" checked>Pre-meeting note</label>
      <label>Presenter <small>Leave blank to allow signup</small><input id="presenter" maxlength="90" value="${h(item.presenter)}"></label>`:''}
      ${scheduled?`<label>Time and time zone <small>Optional</small><input id="time" placeholder="e.g. 4 pm ET" maxlength="80" value="${h(item?.time)}"></label>`:''}
      <label>Paper<select id="paper" required><option value="">Choose from the reading list</option>
      <option value="custom" ${custom?'selected':''}>Add another paper by DOI or link</option>${paperChoices}</select></label>
      <p class="help" id="citation"></p>
      <fieldset id="manual" hidden disabled>
        <legend>Another paper</legend>
        <label for="url">DOI or paper link</label><div class="line"><input id="url" placeholder="10.… or https://…" required value="${h(custom?.url)}"><button type="button" class="secondary" id="lookup">Look up DOI</button></div>
        <p class="help" id="lookup-msg" role="status">Look up a DOI with Crossref or fill in the citation below.</p>
        <label>Paper title<input id="title" required maxlength="450" value="${h(custom?.title)}"></label>
        <label>Paper authors<input id="authors" required maxlength="260" placeholder="e.g. Liu & Smith" value="${h(custom?.authors)}"></label>
        <div class="pair"><label>Journal<input id="journal" required maxlength="180" value="${h(custom?.journal)}"></label>
        <label>Year<input id="year" required type="number" min="1500" max="2200" value="${h(custom?.year)}"></label></div>
        <label>Topic<select id="topic-input">${options(topics,custom?.topic||'Other topics')}</select></label>
      </fieldset>
      ${scheduled?'':`<label>Summary<textarea id="summary" rows="3" maxlength="2000" required placeholder="What problem did the authors tackle, and what did they find?">${h(item?.summary)}</textarea></label>
      <label>Reflections<textarea id="note" rows="3" maxlength="6000" required placeholder="What surprised you, or how does the paper connect to your work?">${h(item?.note)}</textarea></label>`}
      <p class="help">Use only names and material cleared for the public site. Keep meeting access links and private comments out of this form.</p>
      <p id="error" role="alert"></p>
      <button class="primary" type="submit">Preview ${scheduled?'meeting':'note'}</button>
    </form>
    <div id="ready" hidden>
      <h2 id="review-heading" tabindex="-1">Preview</h2>
      <div id="review"></div>
      <div class="actions">
        <button class="primary" id="save" type="button">Download meeting file</button>
        <button class="secondary" id="return" type="button">Keep editing</button>
      </div>
      <p class="help" id="saved" role="status"></p>
      <h2>Share with the group</h2>
      <p id="quick" hidden><a id="review-link">Email a review link</a> to the organizer. This opens your email app with the note included. Anyone with the link can read this draft.</p>
      <p id="attach">Attach the downloaded file to an <a id="email">email to ${h(g.organizer)}</a>. The organizer can review and publish it. Downloading alone leaves the site unchanged.</p>
      ${repo?`<p>Have repository access? <a href="${repo}/upload/${branch}/_data/meetings" target="_blank" rel="noopener noreferrer">Upload the file on GitHub</a> and submit your changes. Keep the filename the same to update an existing entry.</p>`:'<p class="help">On GitHub Pages, members with repository access can also upload this file to the group’s meeting folder.</p>'}
    </div></article>`;
  const val=k=>String(el(k)?.value??'').trim();
  const switchPaper=()=>{
    el('manual').hidden=el('manual').disabled=val('paper')!=='custom';
    const p=R.find(val('paper'));
    el('citation').textContent=p?p.title+' · '+p.authors+' · '+p.journal+' ('+p.year+')':'';
  };
  el('paper').onchange=switchPaper;switchPaper();
  const doi=()=>val('url').replace(/^(?:https?:\/\/(?:dx\.)?doi\.org\/|doi:\s*)/i,'');
  const validDOI=s=>/^10\.\d{4,9}\/\S+$/i.test(s);
  el('lookup').onclick=async()=>{
    const d=doi(),msg=el('lookup-msg'),button=el('lookup');
    if(!validDOI(d)){msg.textContent='Use a DOI that starts with 10. or enter the citation yourself.';return}
    button.disabled=true;msg.textContent='Checking Crossref…';
    try{
      const r=await fetch('https://api.crossref.org/works/'+encodeURIComponent(d),{signal:AbortSignal.timeout(10000)});
      if(!r.ok)throw Error();
      const p=(await r.json()).message;
      if(el('lookup')!==button||doi()!==d){msg.textContent='Check the new DOI again.';return}
      const authors=(p.author||[]).map(a=>a.family||a.name).filter(Boolean);
      el('title').value=p.title?.[0]||'';
      el('authors').value=authors.length>3?authors[0]+' et al.':authors.join(' & ');
      el('journal').value=p['container-title']?.[0]||'';
      el('year').value=(p['published-print']||p.published||p.issued)?.['date-parts']?.[0]?.[0]||'';
      msg.textContent='Check the citation, choose a topic and fill in any missing fields.';
    }catch{msg.textContent='Couldn’t retrieve this DOI. You can enter the citation below.'}
    finally{button.disabled=false}
  };
  el('import').onchange=async e=>{
    const file=e.target.files[0];if(!file)return;
    try{
      if(file.size>100000)throw Error();
      const r=R.clean(JSON.parse(await file.text()));
      if(!r)throw Error();
      window.noteEditor({main,item:r,h,byId:el,review,scheduled:scheduled&&!r.note});
    }catch{el('import-status').textContent='Select a meeting file downloaded from this form.'}
  };
  el('editor-form').onsubmit=e=>{
    e.preventDefault();
    const fail=message=>el('error').textContent=message;
    if(!val('by')||(!scheduled&&(!val('summary')||!val('note'))))return fail(scheduled?'Please enter the discussion lead.':'Add your name, a summary and your reflections.');
    if(!draftID)draftID=val('date')+'-'+(crypto.getRandomValues(new Uint32Array(1))[0].toString(16).padStart(8,'0'));
    const data={id:draftID,date:val('date'),time:val('time')||item?.time||'',by:val('by'),paper:val('paper'),summary:val('summary'),note:val('note')};
    if(item?.preReading&&el('pre-reading')?.checked){data.preReading=true;data.presenter=val('presenter')}
    if(data.paper==='custom'){
      const url=validDOI(doi())?'https://doi.org/'+doi():R.safeURL(val('url'));
      if(!url)return fail('Please provide a DOI or a secure https link.');
      data.custom={title:val('title'),authors:val('authors'),journal:val('journal'),year:val('year'),topic:val('topic-input'),url};
    }
    generated=R.clean(data);if(!generated)return fail('Please check the date and complete the paper details.');
    fail('');output=JSON.stringify(generated,null,2)+'\n';
    el('review').innerHTML=review(generated);
    const p=R.resolve(generated);
    el('email').href='mailto:'+g.email+'?subject='+encodeURIComponent('The Weekly Posterior · '+generated.date+' · '+p.title)+'&body='+encodeURIComponent('Hi '+g.organizer+',\n\nHere is my '+(scheduled?'meeting suggestion':'note')+' for '+p.title+'.\n\n'+generated.by);
    // The fragment stays on the client. Cap the length for mail clients and offer file transfer instead.
    const draftURL=location.href.split('#')[0]+'#review/'+encodeURIComponent(JSON.stringify(generated));
    const mailURL='mailto:'+g.email+'?subject='+encodeURIComponent('The Weekly Posterior · '+generated.date)+'&body='+encodeURIComponent('Hi '+g.organizer+',\n\nCould you review this entry for '+p.title+'? Open the draft here.\n\n'+draftURL+'\n\n'+generated.by);
    const quick=Boolean(repo)&&location.protocol==='https:'&&mailURL.length<1850;
    el('quick').hidden=!quick;
    el('attach').hidden=quick;
    if(quick)el('review-link').href=mailURL;
    el('editor-form').hidden=true;el('ready').hidden=false;el('review-heading').focus();
    el('saved').textContent='';
  };
  el('return').onclick=()=>{
    el('ready').hidden=true;el('editor-form').hidden=false;el(scheduled?'date':'summary').focus();
  };
  el('save').onclick=()=>{
    if(!generated)return;
    const a=document.createElement('a');
    const url=URL.createObjectURL(new Blob([output],{type:'application/json'}));
    a.download=generated.id+'.json';a.href=url;document.body.append(a);a.click();a.remove();
    setTimeout(()=>URL.revokeObjectURL(url),12000);
    el('saved').textContent='File name: '+a.download+'. Use this file for GitHub or as an email attachment.';
  };
};
