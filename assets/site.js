(function(){
var b=document.getElementById('menubtn'),m=document.getElementById('mobmenu');
if(!b||!m)return;
function setOpen(o){
  b.setAttribute('aria-expanded',o?'true':'false');
  b.setAttribute('aria-label',o?'Close menu':'Open menu');
  if(o){m.removeAttribute('hidden');}else{m.setAttribute('hidden','');}
  document.documentElement.style.overflow=o?'hidden':'';
}
b.addEventListener('click',function(){setOpen(b.getAttribute('aria-expanded')!=='true');});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setOpen(false);}});
window.addEventListener('resize',function(){if(window.innerWidth>900){setOpen(false);}});
})();
