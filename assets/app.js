(function(){try{var cs=document.currentScript;document.write('<link rel="stylesheet" href="'+cs.src.replace(/app\.js.*$/,'luxe.css?v=1')+'">')}catch(e){}

'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
// mobile menu
var burger=$('.burger'),menu=$('#menu');
if(burger){burger.addEventListener('click',function(){var o=menu.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
$$('#menu a').forEach(function(a){a.addEventListener('click',function(){menu.classList.remove('open');burger.setAttribute('aria-expanded',false)})})}
// hide broken photos so the placeholder shows
$$('.ph img').forEach(function(i){i.addEventListener('error',function(){i.remove()});if(i.complete&&i.naturalWidth===0)i.remove()});

// ---- v2 effects ----
var root=document.documentElement,reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
var navEl=$('.nav'),ticking=false;
function onScroll(){root.style.setProperty('--sy',Math.min(window.scrollY,1400));if(navEl)navEl.classList.toggle('scrolled',window.scrollY>24);ticking=false}
window.addEventListener('scroll',function(){if(!ticking){ticking=true;requestAnimationFrame(onScroll)}},{passive:true});onScroll();
// salon cards: split "tricca" from the name
$$('.salons .card .body h3').forEach(function(h){var t=h.textContent.trim(),m=t.match(/^(tricca)\s+(.+)$/i);if(m)h.innerHTML='<small>'+m[1]+'</small>'+m[2]});
// review marquee: left to right, clones open the original card
var origs=[],rg=$('.grid.reviews');
if(rg&&!reduce){
  origs=$$('.card',rg);var track=document.createElement('div');track.className='track';
  origs.forEach(function(c){track.appendChild(c)});
  for(var k=0;k<2;k++)origs.forEach(function(c,i){var cl=c.cloneNode(true);cl.removeAttribute('data-group');cl.setAttribute('data-clone',i);cl.setAttribute('aria-hidden','true');cl.setAttribute('tabindex','-1');track.appendChild(cl)});
  rg.appendChild(track);rg.classList.add('marquee');
  var hold;rg.addEventListener('touchstart',function(){rg.classList.add('hold');clearTimeout(hold)},{passive:true});
  rg.addEventListener('touchend',function(){hold=setTimeout(function(){rg.classList.remove('hold')},2500)},{passive:true});
}
// style photo strip under the concept section
var concept=$('#concept'),sc=document.currentScript||$$('script[src*="app.js"]').pop();
if(concept&&sc){var base=sc.src.replace(/app\.js.*$/,'')+'img/';
  var strip=document.createElement('section');strip.className='strip';strip.setAttribute('aria-hidden','true');
  var tr=document.createElement('div');tr.className='track';
  for(var r=0;r<2;r++)for(var n=1;n<=5;n++){var im=new Image();im.src=base+'style-'+n+'.jpg';im.alt='';im.loading='lazy';im.draggable=false;im.addEventListener('error',function(){this.remove()});tr.appendChild(im)}
  strip.appendChild(tr);concept.parentNode.insertBefore(strip,concept.nextSibling)}
// reveal on scroll
if(!reduce&&'IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -6% 0px'});
  [['.eyebrow'],['h2'],['.concept>div:not(.ph) p'],['.page-head > *'],['.salons .card',1],['.small .card',1],['.cmp',1],['.steps > *',1],['.table']].forEach(function(sel){
    $$(sel[0]).forEach(function(el,i){el.classList.add('rv');if(sel[1])el.style.setProperty('--d',(i%5)*.12+'s');io.observe(el)})});
  $$('.concept .ph').forEach(function(el){el.classList.add('rv-img');io.observe(el)});
}
// ---- v3 cinematic effects ----
(function(){
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
if(rm)return;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var st=document.createElement('style');
st.textContent=
'.fx-prog{position:fixed;left:0;top:0;height:2px;width:100%;background:linear-gradient(90deg,#b79a5b,#00573f);transform:scaleX(0);transform-origin:0 50%;z-index:9990;pointer-events:none}'+
'.fx-band{overflow:hidden;background:#f5f0e6;border-top:1px solid rgba(0,87,63,.18);border-bottom:1px solid rgba(0,87,63,.18);padding:26px 0 20px;white-space:nowrap;position:relative;z-index:1}'+
'.fx-tr{display:inline-flex;align-items:center;gap:.5em;will-change:transform;font:italic 500 clamp(60px,11vw,160px)/1 "Cormorant Garamond",serif;letter-spacing:.02em}'+
'.fx-tr span{color:transparent;-webkit-text-stroke:1px #00573f}.fx-tr span:nth-of-type(3n){color:#00573f;-webkit-text-stroke:0}'+
'.fx-tr i{font-style:normal;color:#b79a5b;font-size:.34em;margin:0 .6em}'+
'.fx-h .c{display:inline-block;transform:translateY(70%) rotate(5deg);opacity:0;transition:transform .9s cubic-bezier(.2,.8,.2,1),opacity .9s ease;transition-delay:calc(var(--i)*38ms)}'+
'.fx-h.in .c{transform:none;opacity:1}'+
'.fx-gl{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(420px circle at var(--mx,50%) var(--my,50%),rgba(255,255,255,.3),transparent 60%);z-index:3}'+
'.salons .card:hover .fx-gl{opacity:1}'+
'.salons .card.fx-t{transition:transform .25s ease-out,box-shadow .4s ease;will-change:transform}'+
'.fx-cur{position:fixed;left:0;top:0;width:34px;height:34px;margin:-17px 0 0 -17px;border:1px solid #fff;border-radius:50%;pointer-events:none;z-index:9998;mix-blend-mode:difference;transition:width .35s cubic-bezier(.2,.8,.2,1),height .35s cubic-bezier(.2,.8,.2,1),margin .35s cubic-bezier(.2,.8,.2,1),background .3s;display:flex;align-items:center;justify-content:center;opacity:0}'+
'.fx-cur.on{opacity:1}.fx-cur.hov{width:64px;height:64px;margin:-32px 0 0 -32px;background:rgba(255,255,255,.9)}'+
'.fx-cur.view{width:92px;height:92px;margin:-46px 0 0 -46px;background:#fff}'+
'.fx-cur.view:after{content:"VIEW";font:500 10px/1 "Cormorant Garamond",serif;letter-spacing:.3em;color:#000;padding-left:.3em}'+
'.btn{transition:transform .35s cubic-bezier(.2,.8,.2,1),background .3s,color .3s}';
document.head.appendChild(st);
// scroll progress
var pb=document.createElement('div');pb.className='fx-prog';document.body.appendChild(pb);
function prog(){var h=document.documentElement.scrollHeight-innerHeight;pb.style.transform='scaleX('+(h>0?Math.min(1,scrollY/h):0)+')'}
addEventListener('scroll',prog,{passive:true});prog();
// giant marquee band after hero
var hero=document.querySelector('.hero');
if(hero){var words=['SHIBUYA','DAIKANYAMA','GINZA','HAYAMA','AVEDA'],seg='';
words.forEach(function(w){seg+='<span>'+w+'</span><i>✦</i>'});
var band=document.createElement('div');band.className='fx-band';band.setAttribute('aria-hidden','true');
band.innerHTML='<div class="fx-tr">'+seg+seg+seg+seg+'</div>';hero.parentNode.insertBefore(band,hero.nextSibling);
var tr=band.firstChild,x=0,last=scrollY,vel=0;
(function loop(){var d=scrollY-last;last=scrollY;vel+=(d-vel)*.1;x-=(.6+Math.abs(vel)*.5);var w=tr.scrollWidth/4;if(w>0&&x<-w)x+=w;tr.style.transform='translate3d('+x+'px,0,0)';requestAnimationFrame(loop)})();}
// heading char reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.4});
$$('main h2').forEach(function(h){if(h.closest('.modal,.detail,.salons .card'))return;
var label=h.textContent,i=0;h.setAttribute('aria-label',label);
(function walk(n){Array.prototype.slice.call(n.childNodes).forEach(function(c){
if(c.nodeType===3){var f=document.createDocumentFragment();
var parts=/^[\x00-\x7f\s]*$/.test(c.nodeValue)?c.nodeValue.split(/(\s+)/):Array.from(c.nodeValue);
parts.forEach(function(t){if(!t)return;if(/^\s+$/.test(t)){f.appendChild(document.createTextNode(t));return}
var sp=document.createElement('span');sp.className='c';sp.setAttribute('aria-hidden','true');sp.style.setProperty('--i',i++);sp.textContent=t;f.appendChild(sp)});
c.parentNode.replaceChild(f,c)}else if(c.nodeType===1&&!c.classList.contains('c'))walk(c)})})(h);
h.classList.add('fx-h');io.observe(h)});
if(!fine)return;
// 3D tilt + glare on salon cards
$$('.salons .card').forEach(function(c){var g=document.createElement('div');g.className='fx-gl';c.appendChild(g);c.classList.add('fx-t');
c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height;
c.style.transform='perspective(900px) rotateY('+((px-.5)*10)+'deg) rotateX('+((.5-py)*10)+'deg) translateY(-6px)';
c.style.setProperty('--mx',px*100+'%');c.style.setProperty('--my',py*100+'%')});
c.addEventListener('mouseleave',function(){c.style.transform=''})});
// magnetic buttons
$$('.btn').forEach(function(b){b.addEventListener('mousemove',function(e){var r=b.getBoundingClientRect();
b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.22)+'px,'+((e.clientY-r.top-r.height/2)*.32)+'px)'});
b.addEventListener('mouseleave',function(){b.style.transform=''})});
// cursor follower
var cur=document.createElement('div');cur.className='fx-cur';cur.setAttribute('aria-hidden','true');document.body.appendChild(cur);
var tx=0,ty=0,cx=0,cy=0;
addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;cur.classList.add('on')},{passive:true});
document.addEventListener('mouseleave',function(){cur.classList.remove('on')});
document.addEventListener('mouseover',function(e){var t=e.target.closest&&e.target.closest('.card,a,button,.btn,[role=button]');
var inModal=e.target.closest&&e.target.closest('.modal');
cur.classList.toggle('view',!!(t&&t.classList.contains('card')&&!inModal));
cur.classList.toggle('hov',!!t&&!cur.classList.contains('view'))});
(function loop(){cx+=(tx-cx)*.16;cy+=(ty-cy)*.16;cur.style.transform='translate3d('+cx+'px,'+cy+'px,0)';requestAnimationFrame(loop)})();
})();
// ---- opening cover (once per visit, skippable) ----
(function(){
var hero=document.querySelector('.hero');if(!hero)return;
var rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
try{if(sessionStorage.getItem('tricca-intro'))return}catch(e){}
if(rm)return;
var st=document.createElement('style');
st.textContent='.cover{position:fixed;inset:0;z-index:9999;background:#f5f0e6;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:22px;transition:transform 1s cubic-bezier(.77,0,.18,1),opacity .4s ease .7s;cursor:pointer}'+
'.cover.go{transform:translateY(-100%);opacity:0;pointer-events:none}'+
'.cover img{height:46px;width:auto;opacity:0;transform:translateY(10px);animation:cvIn 1s ease .25s forwards}'+
'.cover .ln{width:0;height:1px;background:#b79a5b;animation:cvLn 1.1s ease .6s forwards}'+
'.cover .cn{position:absolute;right:6vw;bottom:5vh;font:italic 500 15px/1 "Cormorant Garamond",serif;letter-spacing:.2em;color:#00573f;opacity:0;animation:cvIn .6s ease .5s forwards}'+
'.cover .cp{font:400 11px/1 "Cormorant Garamond",serif;letter-spacing:.42em;color:#00573f;opacity:0;animation:cvIn .9s ease 1s forwards}'+
'@keyframes cvIn{to{opacity:1;transform:none}}@keyframes cvLn{to{width:120px}}'+
'body.cv-lock{overflow:hidden}';
document.head.appendChild(st);
var lg=document.querySelector('.nav .logo img');
var c=document.createElement('div');c.className='cover';c.setAttribute('aria-hidden','true');
c.innerHTML=(lg?'<img src="'+lg.getAttribute('src')+'" alt="">':'<span class="cp" style="opacity:1">tricca</span>')+'<span class="ln"></span><span class="cp">TOKYO HAIR SALON</span><span class="cn">000</span>';
document.body.appendChild(c);document.body.classList.add('cv-lock');
var done=false;function out(){if(done)return;done=true;try{sessionStorage.setItem('tricca-intro','1')}catch(e){}
c.classList.add('go');document.body.classList.remove('cv-lock');setTimeout(function(){c.remove()},1500)}
var cn=c.querySelector('.cn'),t0=performance.now();(function tick(t){if(done)return;var p=Math.min(1,(t-t0)/2200);cn.textContent=('00'+Math.round(p*100)).slice(-3);if(p<1)requestAnimationFrame(tick)})(t0);
c.addEventListener('click',out);document.addEventListener('keydown',out,{once:true});setTimeout(out,2500);
})();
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
$$('.card').forEach(function(c){var tgt=function(){return c.dataset.clone!=null?origs[+c.dataset.clone]:c};
  if(c.dataset.clone==null){c.setAttribute('role','button');c.setAttribute('tabindex','0')}
  c.addEventListener('click',function(){open(tgt())});
  c.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();open(tgt())}})});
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
