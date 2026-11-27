'use strict';
(() => {
 const root=document.querySelector('#benchmark-charts');
 const colors=['#6BA3C8','#66B8AD','#D4A55B','#A58AC3','#D68583','#99AF66'];
 const notes={robomme:'Success rate (%) · 16 tasks',rmbench:'Success rate (%) · common 9 tasks',libero_mem:'Paired success rate / completion (%)',robodojo_mem:'Success rate (%) · 6 memory tasks'};
 const explanations={robomme:'Four equally weighted task families.',rmbench:'M(1): 5 tasks. M(n): 4 tasks. Place-Mat is excluded from these bars; the detailed table also lists the 10-task mean when reported.',libero_mem:'Each method has two bars: SR above, completion below. Groups partition tasks into motion only, motion + sequence, motion + relations, and motion + occlusion (2 / 4 / 2 / 2 tasks). Source-reported SR protocols are not assumed identical.',robodojo_mem:'Each segment is one equally weighted task. External systems and evaluation protocols differ; see the paper for comparison details.'};
 const fmt=v=>v===null||v===undefined?'N/R':(Math.round((v+Number.EPSILON)*100)/100).toFixed(2);
 function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
 function bar(metric,panel,ours){
  const row=el('div','metric-bar');
  if(panel.id==='libero_mem')row.append(el('span','metric-kind',metric.label==='Completion'?'Comp.':'SR'));
  const track=el('div','bar-track');track.setAttribute('role','img');
  const description=[`${metric.label}: ${fmt(metric.total)}${metric.total==null?'':'%'}`];
  if(metric.total==null){track.append(el('span','not-reported','N/R'));}
  else if(metric.groups){
   const count=panel.counts.reduce((a,b)=>a+b,0);
   metric.groups.forEach((value,i)=>{const segment=el('span','bar-segment');segment.style.width=`${value*panel.counts[i]/count}%`;segment.style.backgroundColor=colors[i];segment.title=`${panel.groups[i]}: ${fmt(value)}% (raw rate)`;description.push(`${panel.groups[i]} ${fmt(value)}%`);track.append(segment);});
  }else{const segment=el('span','bar-segment unknown');segment.style.width=`${metric.total}%`;track.append(segment);}
  if(metric.total===0)track.classList.add('zero');
  track.setAttribute('aria-label',description.join('; '));
  row.append(track,el('span','bar-total',fmt(metric.total)));return row;
 }
 for(const panel of window.AGENTMEM_RESULTS.panels){
  const article=el('article','benchmark-chart');article.id=`chart-${panel.id}`;
  const heading=el('h3','',panel.title);heading.id=`${article.id}-title`;article.setAttribute('aria-labelledby',heading.id);article.append(heading,el('p','chart-metric',notes[panel.id]));
  const photos=el('div','task-strip');for(const photo of panel.photos){const link=el('a');link.href=photo.src;link.target='_blank';link.rel='noopener';link.title=photo.label;const img=el('img');img.src=photo.src;img.alt=photo.label;img.loading='lazy';img.width=100;img.height=100;link.append(img);photos.append(link);}article.append(photos);
  const legend=el('ul','chart-legend');panel.groups.forEach((g,i)=>{const li=el('li');const swatch=el('span','legend-swatch');swatch.style.backgroundColor=colors[i];li.append(swatch,document.createTextNode(g));legend.append(li)});article.append(legend);
  const plot=el('div','chart-plot');
  panel.rows.forEach(row=>{const line=el('div','chart-method'+(row.ours?' our-method':''));line.append(el('span','method-name',row.name));const measures=el('div','method-measures');row.metrics.forEach(metric=>measures.append(bar(metric,panel,row.ours)));line.append(measures);plot.append(line)});
  const axis=el('div','chart-axis');axis.append(el('span'));const ticks=el('div','axis-ticks');[0,25,50,75,100].forEach(n=>ticks.append(el('span','',String(n))));axis.append(ticks,el('span'));plot.append(axis);article.append(plot);
  const details=el('details','subgroup-details');details.append(el('summary','','Subgroup rates & data'));
  details.append(el('p','small',explanations[panel.id]));
  const scroll=el('div','table-wrap');scroll.tabIndex=0;scroll.setAttribute('role','region');scroll.setAttribute('aria-label',`${panel.title} subgroup table`);
  const table=el('table');table.append(el('caption','',`${panel.title}: raw rates (%)`));const thead=el('thead');const tr=el('tr');
  const columns=['Method',...(panel.id==='libero_mem'?['Metric']:[]),...panel.groups,'Total',...(panel.id==='rmbench'?['10-task']:[])];
  columns.forEach(name=>{const th=el('th','',name);th.scope='col';tr.append(th)});thead.append(tr);table.append(thead);const tbody=el('tbody');
  panel.rows.forEach(r=>r.metrics.forEach(m=>{const tr=el('tr',r.ours?'highlight':'');const th=el('th','',r.name);th.scope='row';tr.append(th);if(panel.id==='libero_mem')tr.append(el('td','',m.label));panel.groups.forEach((_,i)=>tr.append(el('td','',fmt(m.groups?.[i]))));tr.append(el('td','',fmt(m.total)));if(panel.id==='rmbench')tr.append(el('td','',fmt(r.tenTask)));tbody.append(tr)}));
  table.append(tbody);scroll.append(table);details.append(scroll);article.append(details);root.append(article);
 }
})();
