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
 if(event)gtag('event',event,{section:location.pathname})})
 }
 el('privacy').hidden=false;el('consent').hidden=!!choice;
 el('privacy').onclick=()=>{el('consent').hidden=false;el('yes').focus()};
 function select(v){try{localStorage.setItem(key,v)}catch{}el('consent').hidden=true;el('privacy').focus();window['ga-disable-'+id]=v!=='yes';if(v==='yes'&&choice!=='yes'&&!window.dataLayer)start();choice=v}
 el('yes').onclick=()=>select('yes');el('no').onclick=()=>select('no');if(choice==='yes')start()
}
