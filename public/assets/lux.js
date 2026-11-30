/* Oráculo · capa de lujo: movimiento sobrio y con propósito */
(function(){
'use strict';
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine=matchMedia('(hover:hover) and (pointer:fine)').matches;
var raf=window.requestAnimationFrame||function(f){return setTimeout(f,16)};

/* 0 · páginas internas: grano, progreso y revelado automático */
if(!document.querySelector('.lx-hero')){
  if(!document.querySelector('.lx-grain')){var g=document.createElement('div');g.className='lx-grain';g.setAttribute('aria-hidden','true');document.body.appendChild(g);}
  if(!document.querySelector('.lx-prog')&&!document.querySelector('.progress')){var pg=document.createElement('div');pg.className='lx-prog';pg.setAttribute('aria-hidden','true');document.body.appendChild(pg);}
  [].slice.call(document.querySelectorAll('main section:not(.lp-hero):not(.hero):not(.proofband) h2, main section:not(.lp-hero):not(.hero):not(.proofband) .wrap > *:not(h2), .band h2, .band .wrap > *')).forEach(function(e,i){if(!e.closest('header')&&!e.classList.contains('lx-rv')&&!e.closest('.lx-rv')){e.classList.add('lx-rv');}});
}
/* 1 · barra de progreso y navegación */
var bar=document.querySelector('.lx-prog'),nav=document.querySelector('.nav');
/* 2 · revelado al hacer scroll */
var rv=[].slice.call(document.querySelectorAll('.lx-rv'));
if('IntersectionObserver' in window&&!reduce){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('lx-in');io.unobserve(e.target);}});},{threshold:.14,rootMargin:'0px 0px -6% 0px'});
  rv.forEach(function(e){io.observe(e);});
}else{rv.forEach(function(e){e.classList.add('lx-in');});}
document.documentElement.classList.add('lx-ready');

/* 3 · parallax suave (imágenes y bloques con data-par) */
var pars=[].slice.call(document.querySelectorAll('[data-par]'));
function onScroll(){
  var h=document.documentElement,st=h.scrollTop||document.body.scrollTop;
  if(bar)bar.style.transform='scaleX('+(st/((h.scrollHeight-h.clientHeight)||1))+')';
  if(nav)nav.classList.toggle('scrolled',st>8);
  if(reduce)return;
  var vh=innerHeight;
  for(var i=0;i<pars.length;i++){var el=pars[i],r=el.getBoundingClientRect();if(r.bottom<-100||r.top>vh+100)continue;var k=parseFloat(el.getAttribute('data-par'))||.06,v=(r.top+r.height/2-vh/2)*k;v=Math.max(-14,Math.min(14,v));el.style.setProperty('--py',v.toFixed(1)+'px');}
}
var tick=false;addEventListener('scroll',function(){if(!tick){tick=true;raf(function(){tick=false;onScroll();});}},{passive:true});onScroll();

/* 4 · mosaico del hero: profundidad con el puntero */
var mo=document.querySelector('.lx-mosaic');
if(mo&&fine&&!reduce){
  var tx=0,ty=0,cx=0,cy=0,on=false;
  addEventListener('pointermove',function(e){tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2;if(!on){on=true;loop();}});
  function loop(){cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;mo.style.setProperty('--mx',cx.toFixed(3));mo.style.setProperty('--my',cy.toFixed(3));if(Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001)raf(loop);else on=false;}
}

/* 5 · botones magnéticos */
if(fine&&!reduce){
  [].slice.call(document.querySelectorAll('.lx-mag')).forEach(function(b){
    b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.setProperty('--bx',((e.clientX-r.left-r.width/2)*.22).toFixed(1)+'px');b.style.setProperty('--by',((e.clientY-r.top-r.height/2)*.3).toFixed(1)+'px');});
    b.addEventListener('pointerleave',function(){b.style.setProperty('--bx','0px');b.style.setProperty('--by','0px');});
  });
}

/* 6 · cursor de anillo */
if(fine&&!reduce){
  var cur=document.createElement('div');cur.className='lx-cur';cur.setAttribute('aria-hidden','true');document.body.appendChild(cur);
  var px=-100,py=-100,qx=-100,qy=-100,run=false;
  addEventListener('pointermove',function(e){px=e.clientX;py=e.clientY;cur.classList.add('on');if(!run){run=true;st();}});
  document.addEventListener('pointerleave',function(){cur.classList.remove('on');});
  function st(){qx+=(px-qx)*.18;qy+=(py-qy)*.18;cur.style.transform='translate('+qx.toFixed(1)+'px,'+qy.toFixed(1)+'px)';if(Math.abs(px-qx)>.1||Math.abs(py-qy)>.1)raf(st);else run=false;}
  document.addEventListener('pointerover',function(e){var t=e.target.closest&&e.target.closest('a,button,.lx-hov');cur.classList.toggle('big',!!t);});
}

/* 7 · campo de líneas del hero (canvas) */
var c=document.querySelector('.lx-canvas');
if(c&&c.getContext){
  var x=c.getContext('2d'),W=0,H=0,ps=[],mx=-9999,my=-9999,vis=true,going=false;
  function size(){var d=Math.min(devicePixelRatio||1,2);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,W,H);
    var n=Math.round(Math.min(170,W*H/8500));ps=[];for(var i=0;i<n;i++)ps.push({x:Math.random()*W,y:Math.random()*H,l:Math.random()*260,s:.35+Math.random()*.8});}
  function fld(a,b,t){return Math.sin(a*.0032+t*.00016)+Math.cos(b*.0041-t*.00012)+Math.sin((a+b)*.0021+t*.00009);}
  function draw(t){
    x.globalCompositeOperation='destination-out';x.fillStyle='rgba(0,0,0,.055)';x.fillRect(0,0,W,H);
    x.globalCompositeOperation='source-over';x.lineWidth=1;
    for(var i=0;i<ps.length;i++){var p=ps[i],a=fld(p.x,p.y,t)*Math.PI*.85,ox=p.x,oy=p.y;
      var dx=p.x-mx,dy=p.y-my,d2=dx*dx+dy*dy;if(d2<26000){var d=Math.sqrt(d2)||1;a+=Math.atan2(dy,dx)*.0+0;p.x+=dx/d*1.6;p.y+=dy/d*1.6;}
      p.x+=Math.cos(a)*p.s*1.15;p.y+=Math.sin(a)*p.s*1.15;p.l++;
      var g=(p.l%260)/260,al=Math.sin(g*Math.PI)*.5;
      x.strokeStyle=(i%7===0)?'rgba(205,164,94,'+(al*1.1).toFixed(3)+')':'rgba(220,232,228,'+(al*.35).toFixed(3)+')';
      x.beginPath();x.moveTo(ox,oy);x.lineTo(p.x,p.y);x.stroke();
      if(p.x<-20||p.x>W+20||p.y<-20||p.y>H+20||p.l>520){p.x=Math.random()*W;p.y=Math.random()*H;p.l=0;}}
  }
  function loop(t){if(!vis||reduce){going=false;return;}draw(t);raf(loop);}
  function start(){if(!going&&vis&&!reduce){going=true;raf(loop);}}
  size();
  if(reduce){for(var k=0;k<160;k++)draw(k*60);}
  var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(function(){size();},180);});
  c.parentNode.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;});
  c.parentNode.addEventListener('pointerleave',function(){mx=my=-9999;});
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis)start();},{threshold:0}).observe(c);}
  start();
}
})();
/* 8 · menú a pantalla completa */
(function(){
  var h=document.documentElement,b=document.querySelector('.lx-mb'),m=document.querySelector('.lx-menu');if(!b||!m)return;
  function set(o){h.classList.toggle('lx-open',o);b.setAttribute('aria-expanded',o?'true':'false');if(o){var f=m.querySelector('.lx-mc');f&&f.focus();}else{b.focus();}}
  b.addEventListener('click',function(){set(!h.classList.contains('lx-open'));});
  m.addEventListener('click',function(e){if(e.target.closest('.lx-mc')||e.target.closest('nav a'))set(false);});
  addEventListener('keydown',function(e){if(e.key==='Escape'&&h.classList.contains('lx-open'))set(false);});
})();
