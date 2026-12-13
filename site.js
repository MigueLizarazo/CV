const el=id=>document.getElementById(id),menu=el('menu');
const small=matchMedia('(max-width:1080px)');
function reset(){menu.hidden=!small.matches;menu.setAttribute('aria-expanded','false')}
reset();small.addEventListener('change',reset);
menu.onclick=()=>menu.setAttribute('aria-expanded',String(menu.getAttribute('aria-expanded')!=='true'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.getAttribute('aria-expanded')==='true'){reset();menu.focus()}});
if(location.hostname==='miguelizarazo.github.io'){
 const key='mlc-analytics',id='G-R9HPX4FB2L';let choice;
 try{choice=localStorage.getItem(key)}catch{}
 function start(){
 window.dataLayer=window.dataLayer||[];function gtag(){window.dataLayer.push(arguments)}
 const tag=document.createElement('script');tag.async=true;tag.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.append(tag);
 gtag('js',new Date());gtag('config',id,{allow_google_signals:false,allow_ad_personalization_signals:false});
 document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;
 const event=a.hasAttribute('download')?'cv_download':a.protocol==='mailto:'?'email_click':a.hostname==='www.linkedin.com'?'linkedin_click':a.classList.contains('case')?'project_open':'';
 if(event)gtag('event',event,{section:location.pathname})});
 document.addEventListener('seismic-video-play',()=>{if(!window['ga-disable-'+id])gtag('event','video_start',{video_title:'sismicidad-3d-colombia',section:location.pathname})})
 }
 el('privacy').hidden=false;el('consent').hidden=!!choice;
 el('privacy').onclick=()=>{el('consent').hidden=false;el('yes').focus()};
 function select(v){try{localStorage.setItem(key,v)}catch{}el('consent').hidden=true;el('privacy').focus();window['ga-disable-'+id]=v!=='yes';if(v==='yes'&&choice!=='yes'&&!window.dataLayer)start();choice=v}
 el('yes').onclick=()=>select('yes');el('no').onclick=()=>select('no');if(choice==='yes')start()
}

/* Mobile layout. Undo structural changes when switching back to desktop. */
(()=>{
 const $=(q,r=document)=>r.querySelector(q), all=(q,r=document)=>Array.from(r.querySelectorAll(q));
 const phone=matchMedia('screen and (max-width:760px)'), nav=$('#nav'), bar=$('.bar');
 const current=$('[aria-current]',nav);
 function close(){menu.setAttribute('aria-expanded','false')}
 document.addEventListener('click',e=>{if(!menu.contains(e.target))close()});
 document.addEventListener('focusin',e=>{if(!bar.contains(e.target))close()});
 function reveal(){
  let id;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}
  const a=document.getElementById(id);if(!a)return;
  for(let n=a;n;n=n.parentElement)if(n.matches('details'))n.open=true;
  const article=a.closest('article');
  if(article){const fold=article.querySelector('.fold');if(fold)fold.open=true}
  requestAnimationFrame(()=>a.scrollIntoView({block:'start'}));
 }
 window.addEventListener('hashchange',reveal);
 if(location.hash&&!phone.matches)reveal();
 let clear=()=>{};
 function layout(){
  clear(); if(!phone.matches)return;
  const undo=[], controller=new AbortController();
  clear=()=>{controller.abort();undo.reverse().forEach(f=>f());clear=()=>{}};
  function on(obj,event,fn){obj.addEventListener(event,fn,{signal:controller.signal,passive:true})}
  function add(tag,cls,parent,label=''){
   const e=document.createElement(tag);e.className=cls;e.textContent=label;parent.append(e);undo.push(()=>e.remove());return e
  }
  function rename(e,label){const old=e.textContent;e.textContent=label;undo.push(()=>e.textContent=old)}
  function move(e,parent){
   const mark=document.createComment('');e.before(mark);parent.append(e);undo.push(()=>mark.replaceWith(e))
  }
  function fold(nodes,label){
   if(!nodes.length)return;
   const d=add('details','fold',nodes[0].parentElement);
   nodes[0].before(d);add('summary','',d,label);nodes.forEach(n=>move(n,d));return d
  }
  menu.before(add('span','where',bar,current?.textContent||''));
  const dock=add('nav','dock',document.body);dock.setAttribute('aria-label','Accesos rápidos');
  const icons=['M3 10 12 3l9 7v11h-7v-7h-4v7H3Z','M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M12 11v3','M3 20V5q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1Z M12 6v15','M2 5h20v14H2z M2 6l10 8L22 6'];
  const toggle=add('button','dock-tab',dock);
  toggle.type='button';
  const extra=add('div','dock-row extra',dock), main=add('div','dock-row',dock);
  extra.id='more-sections';toggle.setAttribute('aria-controls',extra.id);
  const paths=[icons[0],icons[1],'M1 9l11-5 11 5-11 5Z M5 11v6q7 5 14 0v-6 M22 10v7',icons[3],
   'M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3 M8 3h8 M8 14h8',
   'M3 16V4h18v12H3Z M12 16v5 M7 21l3-5 M17 21l-3-5 M7 12l4-4 2 2 4-3',
   'M4 6h4m4 0h8 M4 12h10m4 0h2 M4 18h4m4 0h8 M8 4h4v4H8Z M14 10h4v4h-4Z M8 16h4v4H8Z',
   'M3 9h5l12-5v15L8 14H3Z M8 9v5l2 6H6l-2-6 M22 10v3'];
  [0,1,4,7,2,3,5,6].forEach((i,k)=>{
   const link=nav.children[i].cloneNode(true);
   link.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>');
   (k<4?main:extra).append(link)
  });
  const secondary=$('[aria-current]',extra);
  function expand(open){
   extra.hidden=!open;toggle.setAttribute('aria-expanded',String(open));
   toggle.textContent=open?'Menos':secondary?secondary.textContent+' · Más':'Más secciones';
   if(open){close();dock.classList.remove('away')}
  }
  expand(false);
  on(toggle,'click',()=>expand(extra.hidden));
  on(document,'click',e=>{if(!extra.hidden&&(!dock.contains(e.target)||e.target.closest('a')))expand(false)});
  on(document,'focusin',e=>{if(!extra.hidden&&!dock.contains(e.target))expand(false)});
  on(document,'keydown',e=>{if(e.key==='Escape'&&!extra.hidden){expand(false);toggle.focus()}});
  let touch;
  on(dock,'touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null});
  on(dock,'touchcancel',()=>touch=null);
  on(dock,'touchend',e=>{
   if(!touch)return;
   const end=e.changedTouches[0],dy=end.clientY-touch.clientY;
   if(Math.abs(dy)>22&&Math.abs(dy)>Math.abs(end.clientX-touch.clientX))expand(dy<0);
   touch=null
  });
  rename(nav.children[2],'Investigación y publicaciones');
  let start=scrollY;
  on(window,'scroll',()=>{
   let y=Math.max(0,scrollY);
   if(y<30||Math.abs(y-start)>16){
    dock.classList.toggle('away',extra.hidden&&y>30&&y>start&&y+innerHeight<document.documentElement.scrollHeight-20);start=y
   }
  });
  const home=$('.hero');
  if(home){
   const title=$('h1');title.after(add('span','degree',title.parentElement,'PhD(c) Geociencias'));
   const actions=$('.hero .actions');
   rename($('.btn',actions).firstChild,'Descargar CV ');
   const more=fold(all('.hero .social'),'CV de 2 páginas y redes profesionales');
   actions.after(more);
   const [,first,second]=all('.hero p');
   rename(first,'Integro la geofísica y el modelamiento computacional para caracterizar el subsuelo y comprender su comportamiento dinámico.');
   rename(second,'Me he especializado en monitoreo y análisis sismológico, sismicidad inducida, caracterización de la deformación superficial mediante InSAR e interacción geomecánica entre reservorios y fallas geológicas.');
   second.classList.add('pitch');undo.push(()=>second.classList.remove('pitch'));
   fold(all('.bio p:not(:first-of-type)'),'Más sobre mi trayectoria');
   const track=$('#perfil .grid'), cards=all('.case',track);
   const controls=add('div','slider',track.parentElement);
   const dots=add('div','dots',controls);
   cards.forEach((c,i)=>{add('span','dot',dots);c.setAttribute('aria-label', $('h3',c).textContent+', proyecto '+(i+1)+' de 4');undo.push(()=>c.removeAttribute('aria-label'))});
   const count=add('span','count',controls);count.setAttribute('aria-live','polite');
   const arrows=[-1,1].map(dir=>{
    const btn=add('button','',controls,dir<0?'←':'→');btn.setAttribute('aria-label',dir<0?'Proyecto anterior':'Proyecto siguiente');
    on(btn,'click',()=>{track.scrollTo({left:track.scrollLeft+dir*step(),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})});return btn
   });
   function step(){return cards[1].offsetLeft-cards[0].offsetLeft}
   function update(){
    let i=Math.max(0,Math.min(3,Math.round(track.scrollLeft/step())));
    if(count.textContent===i+1+' / 4')return;
    count.textContent=i+1+' / 4';arrows[0].disabled=!i;arrows[1].disabled=i===3;
    Array.from(dots.children).forEach((e,j)=>e.classList.toggle('active',j===i))
   }
   on(track,'scroll',update);update()
  }
  if(!$('#contacto'))fold(all('.intro p:not(:first-of-type)'),'Leer más');
  const intro=$('.intro .wrap');
  if($('#publicaciones')){
   const quick=$('.block a[href="#documentos"]');if(quick){quick.hidden=true;undo.push(()=>quick.hidden=false)}
   const links=add('div','jump',intro);
   [['atls','Semáforo sísmico'],['insar','InSAR'],['galeras','Galeras'],['documentos','Publicaciones ↓']].forEach(([id,t])=>add('a','',links,t).href='#'+id)
  }
  const summaries={sgc:'Vigilancia sísmica 24/7, diseño de redes, análisis InSAR y desarrollo de software científico.',ingetec:'Estudios geológicos y geofísicos para el Túnel de La Línea y el proyecto hidroeléctrico San Pedro de Colbún.',atls:'Pronóstico probabilístico para orientar la gestión de la sismicidad asociada a la inyección de fluidos.',insar:'Datos de Sentinel-1 y modelos geomecánicos para estudiar la interacción entre reservorios y fallas en Puerto Gaitán.',galeras:'Relocalización de familias sísmicas para estudiar la geometría de estructuras volcánicas.'};
  all('.item').forEach(a=>{
   const heading=$('h2',a);
   if($('#divulgacion')){fold(all('p',a),'Contexto');return}
   const keep=$('#formacion')?$('p',a):heading;
   const nodes=Array.from(a.children).slice(Array.from(a.children).indexOf(keep)+1);
   if(summaries[a.id])heading.after(add('p','brief',a,summaries[a.id]));
   fold(nodes,$('#docencia')?'Cargo y asignaturas':$('#publicaciones')?'Ver investigación':$('#experiencia')?'Ver experiencia':'Ver detalles')
  });
  const skills=$('#habilidades details[open]');if(skills){skills.open=false;undo.push(()=>skills.open=true)}
  all('.capacidades article').forEach(a=>fold(all('p',a),'Ver aplicaciones'));
  if($('#contacto')){
   fold(all('.intro p'),'Perfil profesional');
   fold(all('.areas .grid'),'Explorar las seis áreas')
  }
  on(document,'click',e=>{if(location.hash&&e.target.closest('a')?.hash===location.hash)reveal()});
  if(location.hash)reveal()
 }
 phone.addEventListener('change',layout);layout()
})();

/* On-demand seismic video; native link fallback without dialog support. */
(()=>{const dialog=document.getElementById('seismic-dialog');if(!dialog||typeof dialog.showModal!=='function')return;
 const video=dialog.querySelector('video');let trigger=null,reported=false;
 document.querySelectorAll('[data-video-open]').forEach(a=>a.addEventListener('click',e=>{
  if(e.button!==0||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
  e.preventDefault();trigger=a;reported=false;video.src=a.href;dialog.showModal();video.play().catch(()=>{});
 }));
 video.addEventListener('playing',()=>{if(!reported){reported=true;document.dispatchEvent(new Event('seismic-video-play'))}});
 dialog.querySelector('[data-video-close]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});
 dialog.addEventListener('close',()=>{video.pause();video.removeAttribute('src');video.load();trigger?.focus()});
})();
