// Validation and grouping shared between the editor, archive and schedule.
window.loadRecords=() => {
  const {GROUP:g,SHELF}=window;
  const text=v=>typeof v==='string'?v.trim():'';
  const safeURL=v=>{
    try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password?u.href:''}catch{return ''}
  };
  const today=()=>{
    const parts=new Intl.DateTimeFormat('en-US',{timeZone:g.timeZone,year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());
    return ['year','month','day'].map(t=>parts.find(p=>p.type===t).value).join('-');
  };
  const isDate=date=>/^\d{4}-\d\d-\d\d$/.test(date)&&!isNaN(Date.parse(date))&&new Date(date+'T12:00:00Z').toISOString().startsWith(date);
  const term={
    first:'2027-01-25',last:'2027-05-10',
    breaks:{'2027-02-15':'Presidents’ Day','2027-03-15':'Spring recess'}
  };
  const inSession=d=>isDate(d)&&d>=term.first&&d<=term.last&&!term.breaks[d]&&new Date(d+'T12:00:00Z').getUTCDay()===1;
  const catalog=SHELF.flatMap(([topic,items])=>items.map(([id,title,authors,journal,year,doi,hint,archived])=>({
    id,title,authors,journal,year,url:safeURL(doi)||(doi?'https://doi.org/'+doi:''),hint,topic,archived
  })));
  // Sort topic labels independently of the order in which papers were added.
  const compareTopics=new Intl.Collator('en',{sensitivity:'base',numeric:true}).compare;
  const topicNames=values=>[...new Set(values.filter(Boolean))].sort(compareTopics);
  const topics=topicNames(SHELF.map(x=>x[0]));
  // Keep older citations available to saved notes and direct links.
  const shelf=catalog.filter(p=>!p.archived);
  const choicesFor=id=>catalog.filter(p=>!p.archived||p.id===id);
  const find=id=>catalog.find(p=>p.id===id);
  const resolve=r=>find(r.paper)||r.custom;
  function clean(raw){
    if(!raw || typeof raw!=='object')return null;
    const item={};
    for(const k of ['id','date','by','paper','time','summary','note'])item[k]=text(raw[k]);
    if(!/^[a-z0-9][a-z0-9_-]{0,125}$/.test(item.id)||!isDate(item.date)||!item.by)return null;
    if(!find(item.paper)){
      const p=raw.custom||{};
      const url=safeURL(text(p.url));
      if(!text(p.title)||!text(p.authors)||!text(p.journal)||!url||!/^\d{4}$/.test(String(p.year)))return null;
      item.paper='';
      item.custom={title:text(p.title),authors:text(p.authors),journal:text(p.journal),year:Number(p.year),topic:text(p.topic)||'Other topics',url};
    }
    if(!item.note)item.summary='';
    if(raw.presenter)item.presenter=text(raw.presenter);
    if(raw.preReading===true&&item.note){
      item.preReading=true;
      item.presenter=text(raw.presenter);
    }
    return item;
  }
  function collect(data,error=''){
    const rows=Object.values(data||{}).filter(r=>r&&Object.keys(r).length);
    const ids=new Set(),live=[];
    for(const obj of rows){
      const row=clean(obj);
      if(!row||ids.has(row.id)){error='Some meeting files could not be loaded. Please check their fields and IDs.';continue}
      ids.add(row.id);live.push(row);
    }
    const notes=live.filter(x=>x.note).sort((a,b)=>b.date.localeCompare(a.date));
    const now=today();
    const upcoming=live.filter(x=>x.date>=now).sort((a,b)=>a.date.localeCompare(b.date));
    const past=live.filter(x=>x.date<now).sort((a,b)=>b.date.localeCompare(a.date));
    return {live,notes,upcoming,past,error};
  }
  const read=()=>collect(window.Workspace.meetings);
  window.Records={safeURL,today,isDate,term,inSession,shelf,topics,topicNames,choicesFor,find,resolve,clean,collect,read};
};
