(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
// mobile menu
var burger=$('.burger'),menu=$('#menu');
if(burger){burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)})})}
// hide broken photos so the placeholder shows
$$('.ph img').forEach(function(i){i.addEventListener('error',function(){i.remove()});if(i.complete&&i.naturalWidth===0)i.remove()});
// ---- shared card viewer ----
var modal=$('#modal');if(!modal)return;
var panel=$('.m-panel',modal),mediaBox=$('.m-media',modal),body=$('.m-body',modal),closeBtn=$('.m-close',modal),prev=$('.m-prev',modal),next=$('.m-next',modal),count=$('.m-count',modal);
var group=[],idx=0,opener=null,savedY=0,isOpen=false;
function fill(card){
  var d=$('.detail',card),ph=$('.m-src',card);
  body.innerHTML=d.innerHTML;
  mediaBox.innerHTML='';
  if(ph){mediaBox.hidden=false;mediaBox.appendChild(ph.cloneNode(true));
    var im=$('img',mediaBox);if(im){im.addEventListener('error',function(){im.remove()})}
    modal.classList.remove('text-only');mediaBox.appendChild(closeBtn)}
  else{mediaBox.hidden=true;modal.classList.add('text-only');panel.appendChild(closeBtn)}
  body.scrollTop=0;
  var one=group.length<2;prev.hidden=next.hidden=one;count.textContent=one?'':(idx+1)+' / '+group.length;
}
function openAt(i,dir){
  idx=(i+group.length)%group.length;
  fill(group[idx]);
  if(dir){panel.classList.remove('slide-l','slide-r');void panel.offsetWidth;panel.classList.add(dir>0?'slide-l':'slide-r')}
}
function open(card){
  group=$$('.card[data-group="'+card.dataset.group+'"]');idx=group.indexOf(card);opener=card;
  savedY=window.scrollY;
  panel.className='m-panel';panel.dataset.size=card.dataset.group;
  modal.classList.add('open');fill(card);
  document.body.style.top=-savedY+'px';document.body.classList.add('lock');
  requestAnimationFrame(function(){modal.classList.add('show')});
  isOpen=true;modal.setAttribute('aria-hidden','false');closeBtn.focus({preventScroll:true});
}
function close(){
  if(!isOpen)return;isOpen=false;modal.classList.remove('show');
  setTimeout(function(){modal.classList.remove('open');panel.style.transform='';},300);
  document.body.classList.remove('lock');document.body.style.top='';
  var prevBehavior=document.documentElement.style.scrollBehavior;document.documentElement.style.scrollBehavior='auto';
  window.scrollTo(0,savedY);document.documentElement.style.scrollBehavior=prevBehavior;
  modal.setAttribute('aria-hidden','true');
  var c=group[idx]||opener;if(c)c.focus({preventScroll:true});
}
$$('.card').forEach(function(c){c.setAttribute('role','button');c.setAttribute('tabindex','0');
  c.addEventListener('click',function(){open(c)});
  c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(c)}})});
closeBtn.addEventListener('click',close);
prev.addEventListener('click',function(){openAt(idx-1,-1)});next.addEventListener('click',function(){openAt(idx+1,1)});
modal.addEventListener('click',function(e){if(e.target===modal)close()});
document.addEventListener('keydown',function(e){if(!isOpen)return;
  if(e.key==='Escape')close();else if(e.key==='ArrowLeft'&&group.length>1)openAt(idx-1,-1);else if(e.key==='ArrowRight'&&group.length>1)openAt(idx+1,1);});
// gestures: touch swipe, mouse drag, trackpad horizontal wheel
var sx=0,sy=0,dx=0,dy=0,tracking=false,axis=null,moved=false,ptype='';
function startDrag(e){
  if(e.target.closest('a,button,input,select,textarea')&&e.target!==panel)return;
  if(e.pointerType==='mouse'&&e.button!==0)return;
  tracking=true;axis=null;moved=false;sx=e.clientX;sy=e.clientY;dx=dy=0;ptype=e.pointerType;
}
panel.addEventListener('pointerdown',startDrag);
panel.addEventListener('dragstart',function(e){e.preventDefault()});
window.addEventListener('pointermove',function(e){
  if(!tracking)return;dx=e.clientX-sx;dy=e.clientY-sy;
  if(!axis&&(Math.abs(dx)>8||Math.abs(dy)>8)){axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
    if(axis==='y'&&(dy<0||body.scrollTop>0)){tracking=false;return}
    if(axis==='x'){var s=window.getSelection();if(s&&!s.isCollapsed){tracking=false;return}}
    panel.classList.add('dragging');moved=true}
  if(!axis)return;
  if(axis==='x'&&group.length>1){panel.style.transform='translateX('+dx*.7+'px)';e.preventDefault&&0}
  else if(axis==='y'&&dy>0){panel.style.transform='translateY('+dy*.7+'px)'}
});
function endDrag(){
  if(!tracking&&!moved){return}
  var a=axis,x=dx,y=dy;tracking=false;panel.classList.remove('dragging');panel.style.transform='';
  if(!moved)return;
  if(a==='x'&&Math.abs(x)>60&&group.length>1)openAt(idx+(x<0?1:-1),x<0?1:-1);
  else if(a==='y'&&y>90)close();
  setTimeout(function(){moved=false},0);
}
window.addEventListener('pointerup',endDrag);window.addEventListener('pointercancel',endDrag);
panel.addEventListener('click',function(e){if(moved){e.stopPropagation();e.preventDefault()}},true);
var wl=0;panel.addEventListener('wheel',function(e){
  if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>30&&group.length>1&&Date.now()-wl>500){wl=Date.now();e.preventDefault();openAt(idx+(e.deltaX>0?1:-1),e.deltaX>0?1:-1)}},{passive:false});
// keep focus inside modal
modal.addEventListener('keydown',function(e){if(e.key!=='Tab')return;
  var f=$$('button:not([hidden]),a[href]',modal).filter(function(el){return el.offsetParent!==null});if(!f.length)return;
  var first=f[0],last=f[f.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
})();
