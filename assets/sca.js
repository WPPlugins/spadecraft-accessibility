/*! Spadecraft Accessibility 1.0.4 | GPL-2.0-or-later | No tracking, no cookies: choices stay in the visitor's own browser (localStorage "sca"). */
(function(){
  'use strict';
  if(window.__scaLoaded)return;window.__scaLoaded=1;
  var d=document,h=d.documentElement,sc=d.currentScript,C={},k;
  var CSS='';
  // Settings: window.SCA_CFG (WordPress) or data-* on the script tag (Squarespace and others). Every value is checked here.
  try{var g=window.SCA_CFG;if(g&&typeof g==='object'){for(k in g){if(Object.prototype.hasOwnProperty.call(g,k))C[k]=g[k];}}}catch(e){}
  if(sc&&sc.dataset){for(k in sc.dataset){if(C[k]===undefined)C[k]=sc.dataset[k];}}
  function okColor(c){return typeof c==='string'&&/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(c.trim())?c.trim():'';}
  function okUrl(u){if(typeof u!=='string')return '';u=u.trim();return (/^https?:\/\/[^\s"'<>]+$/i.test(u)||/^\/(?!\/)[^\s"'<>]*$/.test(u))?u:'';}
  function no(v){return v===false||v===0||v==='0'||v==='off'||v==='no'||v==='false';}
  var SIDE=C.side==='right'?'r':'l',COL=okColor(C.color)||'#1B1A17',STMT=okUrl(C.statement),OFF=Math.min(300,Math.max(0,parseInt(C.offset,10)||0));
  var FONT=okUrl(C.fontCss),GFONT=!no(C.googleFont)&&!FONT&&C.googleFont!==undefined;

  var KEYS=['hc','rf','ul','sp','rg','la','still'],PR={lv:{hc:1,sz:1,ul:1},dx:{rf:1,sp:1,rg:1},mo:{still:1},fo:{rg:1,still:1}};
  function get(){var o={},r={};try{o=JSON.parse(localStorage.getItem('sca')||'{}')||{};}catch(e){}
    KEYS.forEach(function(x){if(o[x]===0||o[x]===1)r[x]=o[x];});if(o.sz===1||o.sz===2)r.sz=o.sz;
    if(typeof o.p==='string'&&Object.prototype.hasOwnProperty.call(PR,o.p))r.p=o.p;return r;}
  var S=get(),RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
  function on(x){return x==='still'&&S.still===undefined?RM:S[x]===1;}
  function store(){try{localStorage.setItem('sca',JSON.stringify(S));}catch(e){}}

  if(CSS&&!d.getElementById('sca-css')&&!d.getElementById('sca-css-css')){var st=d.createElement('style');st.id='sca-css';st.textContent=CSS;(d.head||h).appendChild(st);}

  var I={
    hc:'<svg width="22" height="22" viewBox="0 0 22 22"><circle cx="11" cy="11" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M11 2a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',
    rf:'<span style="font:800 20px/1 Verdana,sans-serif">Aa</span>',
    ul:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M7 4v6a5 5 0 0 0 10 0V4"/><path d="M5 20h14" stroke-width="2.6"/></svg>',
    sp:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/><path d="M21 3v18" stroke-width="1.4" stroke-dasharray="2 2"/></svg>',
    still:'<svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="4" width="5" height="16" rx="1"/><rect x="14" y="4" width="5" height="16" rx="1"/></svg>',
    rg:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 5h18M3 19h18"/><rect x="2" y="9.5" width="20" height="5" rx="1" fill="currentColor" stroke="none" opacity=".35"/><path d="M2 9.5h20M2 14.5h20"/></svg>',
    la:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M3 5h18M3 10h12M3 15h18M3 20h10"/></svg>'
  };
  var NAMES=[['hc','High contrast'],['rf','Readable font'],['ul','Underline links'],['sp','Text spacing'],['still','Pause motion'],['rg','Reading guide'],['la','Left-align text']];
  var CSS2=':host{all:initial}*{box-sizing:border-box}'+
    '.w{position:fixed;bottom:calc(16px + var(--o,0px) + env(safe-area-inset-bottom));z-index:2147483647;font:400 14px/1.35 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#1B1A17;letter-spacing:0;word-spacing:0;text-align:left}'+
    '.w.l{left:16px}.w.r{right:16px}'+
    '.b{width:50px;height:50px;border-radius:50%;background:var(--c);color:#fff;border:3px solid #fff;outline:2px solid var(--c);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;margin:0}'+
    '.b svg{width:26px;height:26px;fill:currentColor}'+
    ':host(.hc) .b{background:#FFE600;color:#000;border-color:#000;outline-color:#FFE600}'+
    '.p{position:absolute;bottom:62px;width:320px;max-height:calc(100vh - 100px - var(--o,0px));overflow:auto;max-width:calc(100vw - 32px);background:#fff;border:2px solid #1B1A17;border-radius:18px;padding:16px}'+
    '.l .p{left:0}.r .p{right:0}.p[hidden]{display:none}'+
    '.hd{display:flex;justify-content:space-between;align-items:flex-start;gap:8px}'+
    'h2{margin:0;font:800 18px/1.2 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;color:#1B1A17}'+
    '.x{border:0;background:#F2ECE0;color:#1B1A17;border-radius:50%;width:32px;height:32px;font:700 16px/1 system-ui,sans-serif;cursor:pointer;flex:none;padding:0}'+
    '.s{margin:2px 0 12px;font-size:12.5px;color:#5a554b}'+
    '.pr{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}.pr button{border:1.5px solid #1B1A17;background:#fff;color:#1B1A17;border-radius:18px;padding:6px 12px;font:700 13px/1.2 system-ui,sans-serif;cursor:pointer;margin:0}'+
    '.pr button[aria-pressed=true]{background:#1B1A17;color:#fff}'+
    '.lb{font:800 10.5px/1.2 system-ui,sans-serif;letter-spacing:.1em;text-transform:uppercase;color:#5a554b;margin:0 0 6px}'+
    '.g{display:grid;grid-template-columns:1fr 1fr;gap:8px}'+
    '.t{border:2px solid #E2DACB;border-radius:14px;padding:9px 10px;background:#fff;color:#1B1A17;display:flex;flex-direction:column;align-items:flex-start;gap:5px;font:700 13px/1.25 system-ui,sans-serif;text-align:left;cursor:pointer;min-height:80px;margin:0;width:100%}'+
    '.t .i{display:block;line-height:1}.t .i svg{display:block}'+
    '.t[aria-checked=true]{border-color:#1B1A17;background:#FFF4D6}'+
    '.sw{width:34px;height:19px;border-radius:10px;background:#cfc6b4;position:relative;flex:none}.sw:after{content:"";position:absolute;width:15px;height:15px;border-radius:50%;background:#fff;top:2px;left:2px}'+
    '.t[aria-checked=true] .sw{background:#1B6B5F}.t[aria-checked=true] .sw:after{left:17px}'+
    '.z{display:flex;gap:4px;width:100%}.z button{flex:1;border:1.5px solid #1B1A17;background:#fff;color:#1B1A17;border-radius:8px;padding:5px 0;font:800 12.5px/1.2 system-ui,sans-serif;cursor:pointer;margin:0}'+
    '.z button[aria-pressed=true]{background:#1B1A17;color:#fff}'+
    '.f{display:flex;justify-content:space-between;gap:10px;margin-top:12px}'+
    '.f button,.f a{border:0;background:none;padding:2px 0;color:#1B1A17;font:700 13px/1.3 system-ui,sans-serif;text-decoration:underline;cursor:pointer}'+
    '*:focus-visible{outline:3px solid #1F3A5F;outline-offset:2px}'+
    '.gd{position:fixed;left:0;right:0;top:40%;height:46px;margin-top:-23px;pointer-events:none;z-index:2147483646;background:rgba(242,182,50,.16);border-top:2px solid #F2B632;border-bottom:2px solid #F2B632;display:none}'+
    ':host(.rg) .gd{display:block}:host(.hc) .gd{background:rgba(255,230,0,.12);border-color:#FFE600}'+
    '@media (max-width:700px){.p{position:fixed;left:0;right:0;bottom:0;width:auto;max-width:none;max-height:88vh;border-radius:22px 22px 0 0;border-width:2px 0 0;padding:12px 16px calc(18px + env(safe-area-inset-bottom))}'+
    '.p:before{content:"";display:block;width:40px;height:5px;border-radius:4px;background:#d6cfc1;margin:0 auto 10px}.t{min-height:84px;font-size:14px}}';

  function start(){
    if(d.getElementById('sca-root'))return;
    var b=d.body;
    // Skip link, only if the site has none and a main area exists.
    if(!no(C.skip)){var m=d.querySelector('main,[role="main"],#main,#content,#primary'),has=d.querySelector('a[class*="skip"],a.screen-reader-text[href^="#"]');
      if(m&&!has){if(!m.id)m.id='sca-main';if(!m.hasAttribute('tabindex'))m.setAttribute('tabindex','-1');var a=d.createElement('a');a.className='sca-skip';a.href='#'+m.id;a.textContent='Skip to content';b.insertBefore(a,b.firstChild);}}
    if(!no(C.focus)){h.classList.add('sca-focus');h.style.setProperty('--sca-ring',COL);}

    var host=d.createElement('div');host.id='sca-root';
    var R=host.attachShadow?host.attachShadow({mode:'open'}):null;if(!R)return;
    var sw='',i;for(i=0;i<NAMES.length;i++){sw+='<button type="button" class="t" role="switch" aria-checked="false" data-k="'+NAMES[i][0]+'"><span class="i" aria-hidden="true">'+I[NAMES[i][0]]+'</span>'+NAMES[i][1]+'<span class="sw" aria-hidden="true"></span></button>';}
    R.innerHTML='<style>'+CSS2+'</style>'+
      '<div class="w '+SIDE+'"><div class="p" id="p" role="dialog" aria-modal="false" aria-labelledby="h" hidden>'+
      '<div class="hd"><h2 id="h">Make it easier to read</h2><button type="button" class="x" id="x" aria-label="Close">&#10005;</button></div>'+
      '<p class="s">Pick one to start, then change anything. Your picks stay on for every page.</p>'+
      '<div class="pr" role="group" aria-label="Quick start"><button type="button" data-p="lv" aria-pressed="false">Low vision</button><button type="button" data-p="dx" aria-pressed="false">Dyslexia</button><button type="button" data-p="mo" aria-pressed="false">Motion</button><button type="button" data-p="fo" aria-pressed="false">Focus</button></div>'+
      '<p class="lb">Or pick your own</p><div class="g">'+sw+
      '<div class="t" role="group" aria-labelledby="zl"><span class="i" aria-hidden="true" style="font:800 20px/1 Georgia,serif">A<sup>+</sup></span><span id="zl">Text size</span><div class="z"><button type="button" data-z="0" aria-label="Normal text">A</button><button type="button" data-z="1" aria-label="Bigger text">A+</button><button type="button" data-z="2" aria-label="Biggest text">A++</button></div></div>'+
      '</div><div class="f" id="f"><button type="button" id="rs">Reset</button></div></div>'+
      '<button type="button" class="b" id="b" aria-expanded="false" aria-controls="p" aria-label="Reading options: contrast, text size, font, motion"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4" r="2.2"/><path d="M4 8.2l.6-1.8c2.4.7 4.8 1 7.4 1s5-.3 7.4-1l.6 1.8c-2 .6-4 .9-6 1.1V13l2.2 7.6-1.9.6L12.2 15h-.4l-2.1 6.2-1.9-.6L10 13V9.3c-2-.2-4-.5-6-1.1z"/></svg></button></div>'+
      '<div class="gd" id="gd" aria-hidden="true"></div>';
    host.style.setProperty('--c',COL);host.style.setProperty('--o',OFF+'px');
    if(STMT){var sl=d.createElement('a');sl.href=STMT;sl.textContent='Accessibility statement';R.getElementById('f').appendChild(sl);}
    b.appendChild(host);

    var B=R.getElementById('b'),P=R.getElementById('p'),G=R.getElementById('gd');
    function q(s){return [].slice.call(R.querySelectorAll(s));}
    function font(){if(!on('rf')||d.getElementById('sca-font'))return;var u=FONT||(GFONT?'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&display=swap':'');if(!u)return;var l=d.createElement('link');l.rel='stylesheet';l.id='sca-font';l.href=u;d.head.appendChild(l);}
    function still(){[].forEach.call(d.querySelectorAll('video'),function(v){if(on('still')){if(!v.paused){v.pause();v.setAttribute('data-sca-was','1');}}else if(v.getAttribute('data-sca-was')){v.removeAttribute('data-sca-was');var pp=v.play&&v.play();if(pp&&pp.catch)pp.catch(function(){});}});
      try{d.dispatchEvent(new CustomEvent('sca:still',{detail:on('still')}));}catch(e){}}
    function pOn(p){var x=PR[p],y;if(S.p!==p)return false;for(y in x){if(y==='sz'?(S.sz||0)<1:!on(y))return false;}return true;}
    function prof(p){var x=PR[p],y;
      if(pOn(p)){for(y in x){if(y==='sz')delete S.sz;else S[y]=0;}delete S.p;}
      else{if(S.p&&PR[S.p]){for(y in PR[S.p]){if(!(y in x)){if(y==='sz')delete S.sz;else S[y]=0;}}}for(y in x){if(y==='sz')S.sz=Math.max(S.sz||0,1);else S[y]=1;}S.p=p;}
      store();paint();}
    function paint(){KEYS.forEach(function(x){h.classList.toggle('sca-'+x,on(x));});h.classList.remove('sca-sz1','sca-sz2');if(S.sz)h.classList.add('sca-sz'+S.sz);
      host.classList.toggle('hc',on('hc'));host.classList.toggle('rg',on('rg'));
      q('.pr button').forEach(function(x){x.setAttribute('aria-pressed',pOn(x.getAttribute('data-p'))?'true':'false');});
      q('[role=switch]').forEach(function(x){x.setAttribute('aria-checked',on(x.getAttribute('data-k'))?'true':'false');});
      q('.z button').forEach(function(x){x.setAttribute('aria-pressed',String(+x.getAttribute('data-z')===(S.sz||0)));});
      font();still();}
    function gy(y){G.style.top=y+'px';}
    d.addEventListener('mousemove',function(e){if(on('rg'))gy(e.clientY);},{passive:true});
    ['touchstart','touchmove'].forEach(function(t){d.addEventListener(t,function(e){if(on('rg')&&e.touches&&e.touches[0])gy(e.touches[0].clientY);},{passive:true});});
    function open(){P.hidden=false;B.setAttribute('aria-expanded','true');var f=P.querySelector('.pr button');if(f)f.focus();}
    function close(back){P.hidden=true;B.setAttribute('aria-expanded','false');if(back)B.focus();}
    B.addEventListener('click',function(){if(P.hidden)open();else close(false);});
    R.getElementById('x').addEventListener('click',function(){close(true);});
    d.addEventListener('keydown',function(e){if(e.key==='Escape'&&!P.hidden)close(true);});
    d.addEventListener('click',function(e){if(P.hidden)return;var pth=e.composedPath?e.composedPath():[];if(pth.indexOf(host)<0)close(false);});
    q('[role=switch]').forEach(function(x){x.addEventListener('click',function(){var y=x.getAttribute('data-k');S[y]=on(y)?0:1;store();paint();});});
    q('.z button').forEach(function(x){x.addEventListener('click',function(){var z=+x.getAttribute('data-z');if(z===1||z===2)S.sz=z;else delete S.sz;store();paint();});});
    q('.pr button').forEach(function(x){x.addEventListener('click',function(){prof(x.getAttribute('data-p'));});});
    R.getElementById('rs').addEventListener('click',function(){S={};store();paint();});
    paint();
  }
  if(d.body)start();else d.addEventListener('DOMContentLoaded',start);
})();
