// The organizer approves submissions before they become public.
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
  const entry=x=>'<article class="contribution">'+(x.title?'<h3>'+ext(x.url,x.title)+'</h3>':'')+
    '<p class="authors">'+h(x.by)+' · '+day(x.date)+'</p><p>'+plain(x.body)+'</p></article>';
  function comments(row){
    const list=data.comments.filter(x=>x.noteId===row.id);
    el('comments').innerHTML='<section class="comments">'+(list.length?'<h2>Comments</h2>'+list.map(entry).join(''):'')+
      '<details class="respond"><summary>Leave a comment</summary><form class="public-form" id="comment-form">'+
      '<label>Your name<input id="contributor" required maxlength="100"></label>'+
      '<label>Comment<textarea id="message" required rows="3" maxlength="1000"></textarea></label>'+
      '<p class="help">The organizer reviews comments before they appear here.</p><button class="secondary" id="comment-btn">Submit comment</button>'+
      '<p role="alert" id="comment-error"></p></form></details></section>';
    el('comment-form').onsubmit=e=>{
      e.preventDefault();
      W.send(el('comment-btn'),el('comment-error'),async()=>{
        await W.request({action:'submit',kind:'comment',item:{noteId:row.id,by:text('contributor'),body:text('message')}});
        el('comment-form').innerHTML='<p role="status">Thank you. Your comment was sent for review.</p>';
      });
    };
  }
  function suggestions(){
    main.innerHTML='<article class="prose editor"><div class="crumb"><a href="#readings">Reading list</a></div>'+
      '<h1>Suggest a paper</h1><p class="lead">Have a paper in mind that isn’t on the list? Send it to '+h(g.organizer)+'.</p>'+
      '<form id="suggest-form"><label>Your name<input autocomplete="name" id="contributor" maxlength="100" required></label>'+
      '<label>Paper title<input id="suggest-title" required maxlength="350"></label>'+
      '<label>DOI or paper link<input id="suggest-url" placeholder="10.… or https://…" maxlength="800" required></label>'+
      '<label>Why read it? <small>Optional</small><textarea rows="3" id="message" maxlength="1000"></textarea></label>'+
      '<p class="help">Your suggestion goes to the organizer’s private inbox. Your email app will open so you can also send it to '+h(g.email)+'.</p>'+
      '<p role="alert" id="suggest-error"></p><button id="suggest-send" class="primary">Submit and open email</button></form>'+
      (data.suggestions.length?'<h2>From our readers</h2>'+data.suggestions.map(entry).join(''):'')+'</article>';
    const f=el('suggest-form');
    f.onsubmit=e=>{
      e.preventDefault();
      const link=text('suggest-url').replace(/^doi:\s*/i,'');
      const item={title:text('suggest-title'),by:text('contributor'),body:text('message'),
        url:R.safeURL(/^10\.\d{4,9}\/\S+$/i.test(link)?'https://doi.org/'+link:link)};
      if(!item.url){el('suggest-error').textContent='Use a DOI or an https link.';return}
      const body=[item.title,item.url,item.body,item.by].filter(Boolean).join('\n\n');
      const href=contact('The Weekly Posterior · Paper suggestion')+'&body='+encodeURIComponent(body);
      W.send(el('suggest-send'),el('suggest-error'),async()=>{
        try{await W.request({action:'submit',kind:'suggestion',item})}
        catch(err){
          el('suggest-error').innerHTML='Could not save to the inbox. <a href="'+h(href)+'">Send the suggestion by email</a>.';
          el('suggest-send').disabled=false;el('suggest-send').textContent='Try again';return;
        }
        f.innerHTML='<p role="status">Saved to the organizer’s inbox. To email a copy, press Send in your mail app.</p>'+
          '<p><a href="'+h(href)+'">Open email again</a> · '+h(g.email)+'</p><a href="#schedule">Back to the schedule</a>';
        location.href=href;
      });
    };
  }
  function searchItems(){
    return [...roster.map(x=>['People',x.name,'people',x.role||'Reader']),
      ...data.suggestions.map(x=>['Suggestion',x.title,'suggestions',x.body+' '+x.by])];
  }
  return {people,suggestions,comments,searchItems};
};
