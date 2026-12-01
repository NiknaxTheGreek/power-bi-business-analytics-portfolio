'use strict';
const REPO='https://github.com/NiknaxTheGreek/power-bi-portfolio';
const RAW='https://raw.githubusercontent.com/NiknaxTheGreek/power-bi-portfolio/main/';
const META={
 marketing:{title:'Term Deposit Marketing',sub:'Four connected views of conversion, segments, outreach and call duration',pages:['Campaign Overview','Customer Segmentation','Campaign Analysis','Call Duration Analysis'],folder:'01-bank-marketing',pbip:'MarketingContacts.pbip',pdf:'Bank_Marketing_Analysis_Report_Checkpoint2_Draft.pdf',slicers:[['contact','Contact channel'],['ageGroup','Age group'],['month','Month'],['frequency','Number of contacts'],['job','Occupation']],note:'40,000 contact records, not necessarily 40,000 distinct customers. Rates are descriptive. Call duration is not a pre-call predictor.'},
 insurance:{title:'Insurance Claims Operations',sub:'Two connected views of claim outcomes and financial progression',pages:['Claims Executive Overview','Financial Analysis'],folder:'02-insurance-claims',pbip:'Insurance_Pets.pbip',pdf:'Insurance_Claims_Analysis_Report_Checkpoint2_Draft.pdf',slicers:[['plan_type','Policy plan'],['claim_status','Claim status'],['claim_type','Claim type'],['month','Claim month'],['province','Province']],note:'Synthetic claims. Currency is unspecified. Approval, resolution and paid-to-claimed ratios use different definitions.'},
 sales:{title:'Sales & Profitability',sub:'Two connected views of revenue, costs, discounts and profit',pages:['Executive Sales Overview','Profitability Analysis'],folder:'03-sales-profitability',pbip:'Sales_Profitability.pbip',pdf:'Sales_Profitability_Analysis_Report_Checkpoint2_Draft.pdf',slicers:[['segment','Segment'],['country','Country'],['product','Product'],['discountBand','Discount band'],['yearMonth','Year–month']],note:'Microsoft Financial Sample. Values in USD. Correlation between discounting and losses does not prove causation.'}
};
const fmtCount=n=>Math.round(n||0).toLocaleString('en-US');
const compact=n=>new Intl.NumberFormat('en-US',{notation:'compact',maximumFractionDigits:2}).format(n||0);
const pct=n=>Number.isFinite(n)?(100*n).toFixed(2)+'%':'—';
const money=n=>Number.isFinite(n)?(n<0?'−':'')+'$'+compact(Math.abs(n)):'—';
const srcnum=n=>Number.isFinite(n)?compact(n)+' units':'—';
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const monthOrder=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
const prop=(r,f)=>String(r[f]??'Unknown');
let data=[],filters={},page=0,mode=document.body.dataset.project;
const root=document.getElementById('root');
function parseCSV(text){
 let rows=[],record=[],field='',quoted=false;
 for(let i=0;i<text.length;i++){
  const c=text[i];
  if(c==='"'){if(quoted&&text[i+1]==='"'){field+='"';i++;}else quoted=!quoted;}
  else if(!quoted&&(c===','||c==='\n')){record.push(field.replace(/\r$/,''));field='';if(c==='\n'){rows.push(record);record=[];}}
  else field+=c;
 }
 if(field!==''||record.length){record.push(field);rows.push(record)}
 const [head,...values]=rows;return values.filter(x=>x.length===head.length).map(r=>Object.fromEntries(head.map((h,i)=>[h,r[i]])));
}
function prepMarketing(r){
 r.age=+r.age;r.balance=+r.balance;r.duration=+r.duration;r.campaign=+r.campaign;
 r.ageGroup=r.age<30?'19–29':r.age<45?'30–44':r.age<60?'45–59':'60+';
 r.frequency=r.campaign>=6?'6+':r.campaign>=4?'4–5':String(r.campaign);
 r.durationBand=r.duration<120?'Under 2 min':r.duration<300?'2–5 min':r.duration<600?'5–10 min':'10+ min';
 r.contact=r.contact||'unknown';return r;
}
function prepInsurance(claims,policies){const ref=Object.fromEntries(policies.map(p=>[p.policy_id,p]));return claims.map(c=>({...c,...(ref[c.policy_id]||{}),month:String(c.claim_date||'').slice(0,7),claim_amount:+c.claim_amount||0,approved_amount:+c.approved_amount||0,paid_amount:+c.paid_amount||0}));}
async function load(){
 if(mode==='marketing'){const text=await fetch(RAW+'01-bank-marketing/data/term-deposit-marketing-2020.csv').then(testFetch).then(r=>r.text());data=parseCSV(text).map(prepMarketing);}
 if(mode==='insurance'){const [c,p]=await Promise.all([fetch(RAW+'02-insurance-claims/data/fact_claims.csv').then(testFetch).then(r=>r.text()),fetch(RAW+'02-insurance-claims/data/dim_policy.csv').then(testFetch).then(r=>r.text())]);data=prepInsurance(parseCSV(c),parseCSV(p));}
 if(mode==='sales'){data=await fetch(RAW+'web/data/sales.json').then(testFetch).then(r=>r.json());}
}
function testFetch(r){if(!r.ok)throw Error('Data request failed ('+r.status+').');return r}
function sum(rows,f){return rows.reduce((n,r)=>n+(+r[f]||0),0)}
function median(numbers){if(!numbers.length)return 0;const a=numbers.toSorted((x,y)=>x-y);return a.length%2?a[(a.length-1)/2]:(a[a.length/2-1]+a[a.length/2])/2}
function mMetric(rows,key){
 const n=rows.length,yes=rows.filter(r=>r.y==='yes').length;
 const successful=rows.filter(r=>r.y==='yes');
 switch(key){case 'records':return n;case 'subs':return yes;case 'rate':return n?yes/n:NaN;case 'balance':return n?sum(rows,'balance')/n:0;case 'age':return n?sum(rows,'age')/n:0;case 'campaign':return n?sum(rows,'campaign')/n:0;case 'duration':return n?sum(rows,'duration')/n:0;case 'median':return median(rows.map(r=>r.duration));case 'durationYes':return successful.length?sum(successful,'duration')/successful.length:0;case 'durationNo':{const no=rows.filter(r=>r.y!=='yes');return no.length?sum(no,'duration')/no.length:0;}case 'time':return sum(rows,'duration');}return 0;
}
function iMetric(rows,key){
 let resolved=rows.filter(r=>['APPROVED','PAID','REJECTED'].includes(String(r.claim_status||'').toUpperCase()));
 const positive=resolved.filter(r=>['APPROVED','PAID'].includes(String(r.claim_status||'').toUpperCase()));
 switch(key){case 'claims':return rows.length;case 'policies':return new Set(rows.map(r=>r.policy_id)).size;case 'resolved':return resolved.length;case 'success':return positive.length;case 'approval':return resolved.length?positive.length/resolved.length:NaN;case 'resolution':return rows.length?resolved.length/rows.length:NaN;case 'paidCount':return rows.filter(r=>r.claim_status==='PAID').length;case 'claimed':return sum(rows,'claim_amount');case 'approved':return sum(rows,'approved_amount');case 'paid':return sum(rows,'paid_amount');case 'average':return rows.length?sum(rows,'claim_amount')/rows.length:0;case 'paidRatio':return sum(rows,'claim_amount')?sum(rows,'paid_amount')/sum(rows,'claim_amount'):NaN;}
 return 0;
}
function sMetric(rows,key){
 const sales=sum(rows,'sales'),gross=sum(rows,'grossSales');
 switch(key){case 'records':return rows.length;case 'sales':return sales;case 'profit':return sum(rows,'profit');case 'margin':return sales?sum(rows,'profit')/sales:NaN;case 'gross':return gross;case 'discounts':return sum(rows,'discounts');case 'discountRate':return gross?sum(rows,'discounts')/gross:NaN;case 'cogs':return sum(rows,'cogs');case 'units':return sum(rows,'units');case 'loss':return rows.filter(r=>r.profit<0).length;case 'cogsRate':return sales?sum(rows,'cogs')/sales:NaN;}return 0;
}
const metric=rows=>mode==='marketing'?key=>mMetric(rows,key):mode==='insurance'?key=>iMetric(rows,key):key=>sMetric(rows,key);
const format=(key,v)=>['rate','approval','resolution','paidRatio','margin','discountRate','cogsRate'].includes(key)?pct(v):['sales','profit','gross','cogs','discounts'].includes(key)?money(v):['claimed','approved','paid','average'].includes(key)?srcnum(v):['balance','age','campaign','duration','durationYes','durationNo','median'].includes(key)?(v||0).toLocaleString('en-US',{maximumFractionDigits:2}):fmtCount(v);
function filtered(){return data.filter(r=>Object.entries(filters).every(([key,val])=>!val||prop(r,key)===val));}
const KPIS={
 marketing:[[['Contact records','records'],['Subscriptions','subs'],['Conversion rate','rate'],['Average balance','balance']],[['Contact records','records'],['Conversion rate','rate'],['Average age','age'],['Average balance','balance']],[['Contact records','records'],['Subscriptions','subs'],['Conversion rate','rate'],['Avg contacts','campaign']],[['Average call (s)','duration'],['Median call (s)','median'],['Subscribed avg (s)','durationYes'],['Unsuccessful avg (s)','durationNo']]],
 insurance:[[['Claims','claims'],['Policies in selection','policies'],['Resolved claims','resolved'],['Approval of resolved','approval']],[['Total claimed','claimed'],['Total approved','approved'],['Total paid','paid'],['Paid / claimed','paidRatio']]],
 sales:[[['Net sales','sales'],['Profit','profit'],['Profit margin','margin'],['COGS','cogs']],[['Profit','profit'],['Profit margin','margin'],['Discount rate','discountRate'],['Loss-making records','loss']]]
};
const CHARTS={
 marketing:[
 [['Conversion by contact channel','contact','rate','bar'],['Conversion by education','education','rate','bar'],['Conversion by occupation','job','rate','bar'],['Conversion by housing loan','housing','rate','bar'],['Conversion by marital status','marital','rate','bar']],
 [['Contact records by age group','ageGroup','records','bar'],['Conversion by age group','ageGroup','rate','bar'],['Conversion by personal loan','loan','rate','bar'],['Conversion by occupation','job','rate','bar'],['Mean account balance by occupation','job','balance','bar']],
 [['Conversion by contact-frequency band','frequency','rate','bar'],['Contact volume by frequency','frequency','records','bar'],['Monthly conversion rate','month','rate','line'],['Contact-channel mix','contact','records','bar'],['Subscription outcome','y','records','bar']],
 [['Contact volume by duration','durationBand','records','bar'],['Conversion by duration band','durationBand','rate','bar'],['Average duration by channel','contact','duration','bar'],['Successful call time by channel','contact','time','bar',r=>r.y==='yes'],['Unsuccessful call time by channel','contact','time','bar',r=>r.y!=='yes']]
 ],
 insurance:[
 [['Claims by status','claim_status','claims','bar'],['Monthly claim volume','month','claims','line'],['Claims by plan','plan_type','claims','bar'],['Claims by type','claim_type','claims','bar'],['Claims by province','province','claims','bar']],
 [['Claimed amount by plan','plan_type','claimed','bar'],['Approved amount by plan','plan_type','approved','bar'],['Paid amount by plan','plan_type','paid','bar'],['Claimed amount by claim type','claim_type','claimed','bar'],['Paid amount by month','month','paid','line']]
 ],
 sales:[
 [['Monthly sales','yearMonth','sales','line'],['Monthly profit','yearMonth','profit','line'],['Sales by country','country','sales','bar'],['Sales by segment','segment','sales','bar'],['Profit by product','product','profit','bar']],
 [['Profit by segment','segment','profit','bar'],['Profit margin by segment','segment','margin','bar'],['Profit by country','country','profit','bar'],['Discount rate by segment','segment','discountRate','bar'],['Profit by product','product','profit','bar'],['Sales by month','yearMonth','sales','line']]
 ]
};
function groups(rows,field){const acc=new Map();for(const r of rows){const val=prop(r,field);if(!acc.has(val))acc.set(val,[]);acc.get(val).push(r)}return [...acc.entries()].sort(([a],[b])=>{const special=field==='month'&&mode==='marketing'?monthOrder:field==='frequency'?['1','2','3','4–5','6+']:field==='durationBand'?['Under 2 min','2–5 min','5–10 min','10+ min']:field==='ageGroup'?['19–29','30–44','45–59','60+']:null;return special?special.indexOf(a)-special.indexOf(b):['yearMonth','month'].includes(field)?a.localeCompare(b):0});}
function header(){return '<header class="top"><div class="wrap"><a href="/" class="brand">Power BI · Portfolio</a><nav class="nav">'+Object.entries({marketing:'Bank Marketing',insurance:'Insurance Claims',sales:'Sales & Profitability'}).map(([k,v])=>'<a href="/'+k+'.html" class="'+(k===mode?'active':'')+'">'+v+'</a>').join('')+'</nav></div></header>'}
function chart(c,rows,index){const [title,field,key,type,subset]=c;let sub=subset?rows.filter(subset):rows;let cats=groups(sub,field).map(([name,groupRows])=>({name,rows:groupRows,value:metric(groupRows)(key)}));if(field==='yearMonth'||field==='month')cats=cats.slice(-20);if(!cats.length)return '<div class="panel"><h3>'+safe(title)+'</h3><p class="empty">No records in this selection.</p></div>';
const vmax=Math.max(1,...cats.map(x=>Math.abs(Number.isFinite(x.value)?x.value:0)));
let body='';
if(type==='line'){
 const W=640,H=228,L=54,R=18,T=17,B=45,vals=cats.map(c=>Number.isFinite(c.value)?c.value:0),min=Math.min(0,...vals),max=Math.max(1,...vals),yy=v=>T+(H-T-B)*(1-(v-min)/(max-min)),xx=i=>L+(W-L-R)*(i/(cats.length-1||1));
 const points=vals.map((v,i)=>xx(i)+','+yy(v)).join(' ');
 body='<svg class="lineplot" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+safe(title)+' line chart">'+[0,.25,.5,.75,1].map(f=>{const y=T+f*(H-T-B);return '<line class="gridline" x1="'+L+'" y1="'+y+'" x2="'+(W-R)+'" y2="'+y+'"/>'}).join('')+'<polyline class="path" points="'+points+'"/>'+cats.map((c,i)=>'<circle class="plotpoint" cx="'+xx(i)+'" cy="'+yy(vals[i])+'" r="4.8" tabindex="0" data-field="'+safe(field)+'" data-value="'+safe(c.name)+'"><title>'+safe(c.name)+': '+safe(format(key,c.value))+'</title></circle>').join('')+cats.map((c,i)=>i%Math.max(1,Math.ceil(cats.length/9))===0?'<text class="axislabel" x="'+xx(i)+'" y="'+(H-18)+'" text-anchor="middle">'+safe(c.name.slice(0,10))+'</text>':'').join('')+'</svg>';
 } else body='<div class="bars">'+cats.slice(0,16).map(c=>'<button class="barrow" type="button" data-field="'+safe(field)+'" data-value="'+safe(c.name)+'" title="Filter by '+safe(c.name)+'"><span class="name">'+safe(c.name)+'</span><span class="track"><span class="fill '+(c.value<0?'negative':'')+'" style="display:block;width:'+Math.max(1,Math.abs(c.value)/vmax*100).toFixed(1)+'%"></span></span><span class="num">'+safe(format(key,c.value))+'</span></button>').join('')+'</div>';
 return '<article class="panel"><h3>'+safe(title)+'</h3><div class="subtitle">'+(type==='line'?'Select a point to filter other charts':'Click a bar to filter the other charts')+'</div>'+body+'</article>';
}
function render(){const cfg=META[mode],rows=filtered();const metrics=metric(rows);document.querySelector('#content').innerHTML='<div class="tabs">'+cfg.pages.map((name,i)=>'<button class="button '+(i===page?'active':'')+'" data-page="'+i+'" type="button">'+safe(name)+'</button>').join('')+'</div><div class="filters">'+cfg.slicers.map(([field,label])=>'<label class="control">'+safe(label)+'<select data-filter="'+safe(field)+'"><option value="">All</option>'+groups(data,field).map(([v])=>'<option value="'+safe(v)+'" '+(filters[field]===v?'selected':'')+'>'+safe(v)+'</option>').join('')+'</select></label>').join('')+'<button class="button dark" id="clear" type="button">Clear filters</button></div><p class="status">Showing <strong>'+fmtCount(rows.length)+'</strong> of '+fmtCount(data.length)+' records'+(Object.keys(filters).length?' · Active: '+Object.entries(filters).filter(([k,v])=>v).map(([k,v])=>safe(k+' = '+v)).join(', '):'')+'</p><section class="kpis">'+KPIS[mode][page].map(([label,key])=>'<div class="kpi"><small>'+safe(label)+'</small><strong>'+safe(format(key,metrics(key)))+'</strong></div>').join('')+'</section><section class="visuals">'+CHARTS[mode][page].map((c,i)=>chart(c,rows,i)).join('')+'</section><p class="notice">'+safe(cfg.note)+'</p>';
 document.querySelectorAll('[data-page]').forEach(x=>x.addEventListener('click',()=>{page=+x.dataset.page;render();}));document.querySelectorAll('[data-filter]').forEach(x=>x.addEventListener('change',()=>{if(x.value)filters[x.dataset.filter]=x.value;else delete filters[x.dataset.filter];render()}));document.querySelectorAll('[data-field]').forEach(x=>x.addEventListener('click',()=>{const f=x.dataset.field,v=x.dataset.value;if(filters[f]===v)delete filters[f];else filters[f]=v;render()}));document.querySelectorAll('circle[data-field]').forEach(x=>x.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();x.dispatchEvent(new MouseEvent('click'))}}));document.querySelector('#clear').addEventListener('click',()=>{filters={};render()});
}
function home(){root.innerHTML=header()+'<main class="wrap"><section class="hero"><span class="eyebrow">Business Intelligence · Nicholas Perikli</span><h1>Three interactive dashboard sets</h1><p>Explore data, filter categories, and watch the KPIs change. The HTML dashboards are built from the original datasets, not screenshots.</p></section><section class="homecards">'+Object.entries(META).map(([id,m])=>'<a class="homecard" href="/'+id+'.html"><span class="eyebrow">'+m.pages.length+' dashboard pages</span><h2>'+safe(m.title)+'</h2><p>'+safe(m.sub)+'</p><span class="button active">Open interactive dashboards</span></a>').join('')+'</section><p class="notice">These browser dashboards independently reproduce selected metrics and analyses. The original Power BI report files, screenshots and PDF analysis reports are available in the <a href="'+REPO+'">GitHub repository</a>.</p></main>';}
async function start(){if(mode==='index'){home();return;}const cfg=META[mode];if(!cfg){home();return;}root.innerHTML=header()+'<main class="wrap"><section class="hero"><span class="eyebrow">Interactive HTML dashboard set · '+cfg.pages.length+' pages</span><h1>'+safe(cfg.title)+'</h1><p class="muted">'+safe(cfg.sub)+'</p><div class="links"><a href="'+REPO+'/tree/main/'+cfg.folder+'/'+cfg.pbip+'">Native Power BI project (.pbip)</a><a href="'+REPO+'/tree/main/'+cfg.folder+'/reports/'+cfg.pdf+'">Analysis PDF</a><a href="'+REPO+'/tree/main/'+cfg.folder+'/screenshots">Original Power BI screenshots</a></div></section><div id="content" class="loading">Loading source data and calculating dashboard measures…</div></main><footer class="wrap footer">HTML dashboards recalculate metrics from source records. They are independent browser implementations, not embedded Power BI services.</footer>';
 try{await load();render();}catch(e){document.querySelector('#content').innerHTML='<div class="notice">Could not load the published source data. '+safe(e.message)+' <button onclick="location.reload()">Retry</button></div>';console.error(e)}
}
start();
