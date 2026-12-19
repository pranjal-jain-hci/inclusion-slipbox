// Reading aids for The Inclusion Slipbox.
// Adds a small "Reading" menu to every page with: line highlight, warm tint, cool tint.
// The reader's choice is remembered in their browser. No tracking, no network calls.

const RA_CSS = `
#ra-fab{position:fixed;right:16px;bottom:16px;z-index:1200;display:flex;align-items:center;gap:7px;padding:8px 14px;font-size:14px;font-family:inherit;color:var(--darkgray);background:var(--light);border:1px solid var(--lightgray);border-radius:999px;cursor:pointer;box-shadow:0 1px 5px rgba(0,0,0,.10);}
#ra-fab:hover{border-color:var(--gray);}
#ra-fab svg{width:17px;height:17px;flex:0 0 auto;}
#ra-menu{position:fixed;right:16px;bottom:62px;z-index:1200;width:210px;background:var(--light);border:1px solid var(--lightgray);border-radius:12px;box-shadow:0 6px 24px rgba(0,0,0,.16);padding:8px;display:none;}
#ra-menu.open{display:block;}
#ra-menu .ra-h{font-size:12px;color:var(--gray);padding:4px 8px 6px;}
#ra-menu button{display:block;width:100%;text-align:left;font-size:14px;font-family:inherit;color:var(--darkgray);background:transparent;border:none;border-radius:8px;padding:8px 10px;cursor:pointer;}
#ra-menu button:hover{background:var(--lightgray);}
#ra-menu button.sel{font-weight:600;color:var(--secondary);}
#ra-menu button.sel::after{content:" \\2713";}
#ra-tint{position:fixed;inset:0;z-index:50;pointer-events:none;opacity:0;transition:opacity .2s,background-color .2s;}
html[data-ra="warm"] #ra-tint{opacity:1;background:rgba(214,158,46,.13);}
html[data-ra="cool"] #ra-tint{opacity:1;background:rgba(55,138,221,.11);}
html[data-ra="line"] article :is(p,li,h1,h2,h3,h4){transition:background .15s;}
html[data-ra="line"] article :is(p,li,h1,h2,h3,h4).ra-hl{background:var(--highlight);box-shadow:0 0 0 4px var(--highlight);border-radius:4px;}
@media print{#ra-fab,#ra-menu,#ra-tint{display:none!important;}}
`

const RA_JS = `
(function(){
  if(window.__raInit)return; window.__raInit=true;
  var MODES=[['off','Off'],['line','Line highlight'],['warm','Warm tint'],['cool','Cool tint']];
  var mode='off';
  try{mode=localStorage.getItem('ra-mode')||'off';}catch(e){}
  var tint=document.createElement('div'); tint.id='ra-tint'; document.body.appendChild(tint);
  var fab=document.createElement('button'); fab.id='ra-fab'; fab.type='button';
  fab.setAttribute('aria-label','Reading options');
  fab.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><span>Reading</span>';
  document.body.appendChild(fab);
  var menu=document.createElement('div'); menu.id='ra-menu';
  var h='<div class="ra-h">Reading focus</div>';
  for(var i=0;i<MODES.length;i++){h+='<button type="button" data-m="'+MODES[i][0]+'">'+MODES[i][1]+'</button>';}
  menu.innerHTML=h; document.body.appendChild(menu);
  var btns=menu.querySelectorAll('button');
  function mark(){for(var i=0;i<btns.length;i++){btns[i].classList.toggle('sel',btns[i].getAttribute('data-m')===mode);}}
  var raf=null;
  function updateLine(){
    raf=null;
    if(mode!=='line')return;
    var art=document.querySelector('article'); if(!art)return;
    var blocks=art.querySelectorAll('p,li,h1,h2,h3,h4');
    var target=window.innerHeight*0.4,best=null,bd=1e9;
    for(var i=0;i<blocks.length;i++){
      var r=blocks[i].getBoundingClientRect();
      if(r.bottom<0||r.top>window.innerHeight)continue;
      var c=(r.top+r.bottom)/2,d=Math.abs(c-target);
      if(d<bd){bd=d;best=blocks[i];}
    }
    for(var j=0;j<blocks.length;j++){blocks[j].classList.toggle('ra-hl',blocks[j]===best);}
  }
  function onScroll(){if(!raf)raf=requestAnimationFrame(updateLine);}
  function clearHl(){var hl=document.querySelectorAll('.ra-hl');for(var i=0;i<hl.length;i++){hl[i].classList.remove('ra-hl');}}
  function apply(){
    document.documentElement.setAttribute('data-ra',mode);
    try{localStorage.setItem('ra-mode',mode);}catch(e){}
    mark();
    if(mode==='line'){updateLine();} else {clearHl();}
  }
  fab.addEventListener('click',function(e){e.stopPropagation();menu.classList.toggle('open');});
  document.addEventListener('click',function(e){if(!menu.contains(e.target)&&e.target!==fab&&!fab.contains(e.target))menu.classList.remove('open');});
  for(var k=0;k<btns.length;k++){btns[k].addEventListener('click',function(){mode=this.getAttribute('data-m');apply();menu.classList.remove('open');});}
  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  document.addEventListener('nav',function(){apply();});
  apply();
})();
`


const TT_CSS = `
#tt-fab{position:fixed;right:16px;top:16px;z-index:1200;display:flex;align-items:center;gap:7px;padding:8px 13px;font-size:14px;font-family:inherit;color:var(--darkgray);background:var(--light);border:1px solid var(--lightgray);border-radius:999px;cursor:pointer;box-shadow:0 1px 5px rgba(0,0,0,.09)}
#tt-fab:hover{border-color:var(--secondary);color:var(--secondary)}
#tt-fab.run{border-color:var(--secondary);color:var(--secondary);font-variant-numeric:tabular-nums}
#tt-panel{position:fixed;right:16px;top:58px;z-index:1200;width:320px;max-width:calc(100vw - 32px);max-height:76vh;overflow:auto;padding:16px 18px;background:var(--light);border:1px solid var(--lightgray);border-radius:12px;box-shadow:0 6px 22px rgba(0,0,0,.14);display:none;font-size:14px;line-height:1.55;color:var(--darkgray)}
#tt-panel.open{display:block}
#tt-panel h3{margin:0 0 6px;font-size:15px;color:var(--dark)}
#tt-panel .claim{margin:0 0 12px;color:var(--gray);font-size:13px}
#tt-panel ol{margin:0;padding:0;list-style:none}
#tt-panel li{padding:9px 10px;border-radius:8px;border:1px solid transparent;margin-bottom:4px}
#tt-panel li.now{background:var(--lightgray);border-color:var(--secondary)}
#tt-panel li.done{opacity:.55}
#tt-panel li .w{display:block;font-size:12px;color:var(--gray);font-variant-numeric:tabular-nums}
#tt-panel li a{color:var(--secondary);font-weight:600;text-decoration:none}
#tt-panel li a:hover{text-decoration:underline}
#tt-panel li p{margin:3px 0 0;font-size:13px;color:var(--gray)}
#tt-btns{display:flex;gap:8px;margin-top:12px}
#tt-btns button{flex:1;padding:7px 10px;font-size:13px;font-family:inherit;color:var(--darkgray);background:transparent;border:1px solid var(--lightgray);border-radius:7px;cursor:pointer}
#tt-btns button:hover{border-color:var(--secondary);color:var(--secondary)}
#tt-end{margin:12px 0 0;padding-top:10px;border-top:1px solid var(--lightgray);font-size:13px;color:var(--gray)}
@media print{#tt-fab,#tt-panel{display:none!important}}
`;

const TT_JS = `
(function(){
  if (window.__ttInit) return; window.__ttInit = true;
  var KEY='tt-start', TOTAL=600;
  var BP=(document.body&&document.body.dataset.basepath)||'';
  var STEPS=[
    {s:0,e:120,t:'Why we ask who gets online',u:'/Why-we-ask-who-gets-online',d:'The question, and why coverage is the wrong measure.'},
    {s:120,e:300,t:'Research synthesis',u:'/maps/Research-synthesis-December-2026',d:'What the UK and Welsh evidence adds up to.'},
    {s:300,e:480,t:'The MDLS framework',u:'/maps/The-MDLS-framework',d:'The baseline: what a household actually needs.'},
    {s:480,e:600,t:'What we cannot measure',u:'/maps/Data-sources-map',d:'The gaps. This is the part you can commission.'}
  ];
  var fab,panel,tick=null;
  function started(){ var v=0; try{v=parseInt(localStorage.getItem(KEY)||'0',10)}catch(e){} return v||0; }
  function elapsed(){ var st=started(); return st? Math.floor((Date.now()-st)/1000) : -1; }
  function fmt(n){ if(n<0) n=0; var m=Math.floor(n/60), s=n%60; return m+':'+(s<10?'0':'')+s; }
  function build(){
    fab=document.getElementById('tt-fab');
    if(!fab){
      fab=document.createElement('button'); fab.id='tt-fab'; fab.type='button';
      fab.setAttribute('aria-label','Ten minute tour for policy readers');
      fab.innerHTML='<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span id="tt-lab">10 minutes</span>';
      document.body.appendChild(fab);
      fab.addEventListener('click', function(){ panel.classList.toggle('open'); });
    }
    panel=document.getElementById('tt-panel');
    if(!panel){
      panel=document.createElement('div'); panel.id='tt-panel';
      document.body.appendChild(panel);
      panel.innerHTML='<h3>Ten minutes, start to finish</h3><p class="claim">The claim this site makes: in ten minutes you should find something here you could not get elsewhere. Start the clock and hold us to it.</p><ol id="tt-list"></ol><div id="tt-btns"><button type="button" id="tt-go">Start</button><button type="button" id="tt-reset">Reset</button></div><p id="tt-end">At the end: take one gap from the last page and ask who is responsible for filling it. That is the question a policy paper cannot answer and this site can.</p>';
      panel.querySelector('#tt-go').addEventListener('click', function(){
        try{ localStorage.setItem(KEY, String(Date.now())) }catch(e){}
        render(); run();
      });
      panel.querySelector('#tt-reset').addEventListener('click', function(){
        try{ localStorage.removeItem(KEY) }catch(e){}
        if(tick){clearInterval(tick); tick=null;}
        render();
      });
    }
  }
  function render(){
    var el=elapsed(), list=panel.querySelector('#tt-list'), lab=document.getElementById('tt-lab');
    var here=location.pathname;
    list.innerHTML = STEPS.map(function(x){
      var cls = el<0 ? '' : (el>=x.e ? 'done' : (el>=x.s ? 'now' : ''));
      var href = BP + x.u;
      var cur = here.indexOf(x.u)!==-1 ? ' aria-current="page"' : '';
      return '<li class="'+cls+'"><span class="w">'+fmt(x.s)+' to '+fmt(x.e)+'</span><a href="'+href+'"'+cur+'>'+x.t+'</a><p>'+x.d+'</p></li>';
    }).join('');
    if(el<0){ fab.classList.remove('run'); lab.textContent='10 minutes'; }
    else if(el>=TOTAL){ fab.classList.add('run'); lab.textContent='Time up'; }
    else { fab.classList.add('run'); lab.textContent=fmt(TOTAL-el)+' left'; }
    panel.querySelector('#tt-go').textContent = el<0 ? 'Start' : 'Restart';
  }
  function run(){ if(tick) clearInterval(tick); tick=setInterval(function(){ if(started()) render(); else {clearInterval(tick); tick=null;} }, 1000); }
  function init(){ build(); render(); if(started()) run(); }
  init();
  document.addEventListener('nav', init);
})();
`;

export default function readingAids() {
  return {
    name: "reading-aids",
    textTransform(_ctx, src) { return src },
    externalResources() {
      return {
        css: [{ content: RA_CSS + TT_CSS, inline: true, spaPreserve: true }],
        js: [
          {
            loadTime: "afterDOMReady",
            contentType: "inline",
            spaPreserve: true,
            script: RA_JS + TT_JS,
          },
        ],
      }
    },
  }
}
