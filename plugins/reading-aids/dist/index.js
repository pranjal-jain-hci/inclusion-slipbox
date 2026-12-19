// Reading aids and the ten minute tour for The Inclusion Slipbox.
// Both controls sit in the page flow, never floating over the text.
// No tracking and no network calls. Choices are kept in the reader's own browser.

const RA_CSS = `
.sb-tools{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 1.1rem}
.sb-tools button.sb-pill{display:inline-flex;align-items:center;gap:7px;padding:7px 13px;font-size:.84rem;font-family:var(--codeFont);color:var(--darkgray);background:var(--light);border:1px solid var(--lightgray);border-radius:999px;cursor:pointer}
.sb-tools button.sb-pill:hover{border-color:var(--secondary);color:var(--secondary)}
.sb-tools button.sb-pill.on{border-color:var(--secondary);color:var(--secondary)}
.sb-panel{display:none;width:100%;margin:0 0 1.1rem;padding:14px 16px;background:var(--light);border:1px solid var(--lightgray);border-radius:12px;font-size:.92rem;line-height:1.6;color:var(--darkgray)}
.sb-panel.open{display:block}
.sb-panel h3{margin:0 0 4px;font-size:.95rem;color:var(--dark)}
.sb-panel .sb-claim{margin:0 0 10px;font-size:.84rem;color:var(--gray)}
#ra-opts{display:flex;flex-wrap:wrap;gap:7px}
#ra-opts button{padding:6px 12px;font-size:.84rem;font-family:var(--codeFont);color:var(--darkgray);background:transparent;border:1px solid var(--lightgray);border-radius:999px;cursor:pointer}
#ra-opts button:hover{border-color:var(--secondary);color:var(--secondary)}
#ra-opts button.sel{background:var(--secondary);border-color:var(--secondary);color:var(--light)}
#ra-tint{position:fixed;inset:0;pointer-events:none;z-index:900;opacity:0;transition:opacity .2s}
html[data-ra="warm"] #ra-tint{opacity:1;background:rgba(214,158,46,.13)}
html[data-ra="cool"] #ra-tint{opacity:1;background:rgba(55,138,221,.11)}
html[data-ra="line"] article :is(p,li,h1,h2,h3,h4).ra-hl{background:var(--highlight);box-shadow:0 0 0 4px var(--highlight);border-radius:4px}
#tt-list{margin:0;padding:0;list-style:none}
#tt-list li{padding:8px 10px;border-radius:8px;border:1px solid transparent;margin-bottom:3px}
#tt-list li.now{background:var(--lightgray);border-color:var(--secondary)}
#tt-list li.done{opacity:.55}
#tt-list li .w{display:block;font-size:.76rem;font-family:var(--codeFont);color:var(--gray)}
#tt-list li a{color:var(--secondary);font-weight:600;text-decoration:none}
#tt-list li a:hover{text-decoration:underline}
#tt-list li p{margin:2px 0 0;font-size:.86rem;color:var(--gray)}
#tt-btns{display:flex;gap:8px;margin-top:10px}
#tt-btns button{padding:6px 12px;font-size:.84rem;font-family:var(--codeFont);color:var(--darkgray);background:transparent;border:1px solid var(--lightgray);border-radius:999px;cursor:pointer}
#tt-btns button:hover{border-color:var(--secondary);color:var(--secondary)}
#tt-end{margin:10px 0 0;padding-top:9px;border-top:1px solid var(--lightgray);font-size:.86rem;color:var(--gray)}
@media print{.sb-tools,.sb-panel,#ra-tint{display:none!important}}
`;

const RA_JS = `
(function(){
  if(window.__sbInit)return; window.__sbInit=true;

  var MODES=[['off','Off'],['line','Line highlight'],['warm','Warm tint'],['cool','Cool tint']];
  var mode='off'; try{mode=localStorage.getItem('ra-mode')||'off';}catch(e){}

  var TKEY='tt-start', TOTAL=600;
  var STEPS=[
    {s:0,e:120,t:'Why we ask who gets online',u:'/Why-we-ask-who-gets-online',d:'The question, and why coverage is the wrong measure.'},
    {s:120,e:300,t:'Research synthesis',u:'/maps/Research-synthesis-December-2026',d:'What the UK and Welsh evidence adds up to.'},
    {s:300,e:480,t:'The MDLS framework',u:'/maps/The-MDLS-framework',d:'The baseline: what a household actually needs.'},
    {s:480,e:600,t:'What we cannot measure',u:'/maps/Data-sources-map',d:'The gaps. This is the part you can commission.'}
  ];
  var tick=null, raf=null;

  function tintEl(){
    var t=document.getElementById('ra-tint');
    if(!t){t=document.createElement('div');t.id='ra-tint';document.body.appendChild(t);}
    return t;
  }
  function started(){var v=0;try{v=parseInt(localStorage.getItem(TKEY)||'0',10)}catch(e){}return v||0;}
  function elapsed(){var st=started();return st?Math.floor((Date.now()-st)/1000):-1;}
  function fmt(n){if(n<0)n=0;var m=Math.floor(n/60),s=n%60;return m+':'+(s<10?'0':'')+s;}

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

  function applyMode(){
    document.documentElement.setAttribute('data-ra',mode);
    try{localStorage.setItem('ra-mode',mode);}catch(e){}
    tintEl();
    var opts=document.querySelectorAll('#ra-opts button');
    for(var i=0;i<opts.length;i++){opts[i].classList.toggle('sel',opts[i].getAttribute('data-m')===mode);}
    var rb=document.getElementById('ra-btn');
    if(rb)rb.classList.toggle('on',mode!=='off');
    if(mode==='line'){updateLine();}else{clearHl();}
  }

  function renderTour(){
    var list=document.getElementById('tt-list'); if(!list)return;
    var el=elapsed(), here=location.pathname;
    var base=(document.body&&document.body.dataset.basepath)||'';
    list.innerHTML=STEPS.map(function(x){
      var cls=el<0?'':(el>=x.e?'done':(el>=x.s?'now':''));
      var cur=here.indexOf(x.u)!==-1?' aria-current="page"':'';
      return '<li class="'+cls+'"><span class="w">'+fmt(x.s)+' to '+fmt(x.e)+'</span><a href="'+base+x.u+'"'+cur+'>'+x.t+'</a><p>'+x.d+'</p></li>';
    }).join('');
    var lab=document.getElementById('tt-lab'), btn=document.getElementById('tt-btn');
    if(lab){
      if(el<0){lab.textContent='10 minutes';if(btn)btn.classList.remove('on');}
      else if(el>=TOTAL){lab.textContent='time up';if(btn)btn.classList.add('on');}
      else{lab.textContent=fmt(TOTAL-el)+' left';if(btn)btn.classList.add('on');}
    }
    var go=document.getElementById('tt-go'); if(go)go.textContent=el<0?'Start':'Restart';
  }
  function runTick(){if(tick)clearInterval(tick);tick=setInterval(function(){if(started())renderTour();else{clearInterval(tick);tick=null;}},1000);}

  function mount(){
    var art=document.querySelector('article'); if(!art)return;
    if(art.querySelector('.sb-tools'))return;

    var wrap=document.createElement('div');
    wrap.innerHTML='<div class="sb-tools">'
      +'<button type="button" class="sb-pill" id="ra-btn" aria-label="Reading options"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg><span>Reading</span></button>'
      +'<button type="button" class="sb-pill" id="tt-btn" aria-label="Ten minute tour"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span id="tt-lab">10 minutes</span></button>'
      +'</div>'
      +'<div class="sb-panel" id="ra-panel"><h3>Reading focus</h3><p class="sb-claim">Pick what helps. Your choice is remembered on this device.</p><div id="ra-opts"></div></div>'
      +'<div class="sb-panel" id="tt-panel"><h3>Ten minutes, start to finish</h3><p class="sb-claim">The claim this site makes: in ten minutes you should find something here you could not get elsewhere. Start the clock and hold us to it.</p><ol id="tt-list"></ol><div id="tt-btns"><button type="button" id="tt-go">Start</button><button type="button" id="tt-reset">Reset</button></div><p id="tt-end">At the end: take one gap from the last page and ask who is responsible for filling it. That is the question a policy paper cannot answer and this site can.</p></div>';

    var ref=art.firstChild;
    while(wrap.firstChild){art.insertBefore(wrap.firstChild,ref);}

    var opts=document.getElementById('ra-opts');
    opts.innerHTML=MODES.map(function(m){return '<button type="button" data-m="'+m[0]+'">'+m[1]+'</button>';}).join('');
    var ob=opts.querySelectorAll('button');
    for(var k=0;k<ob.length;k++){
      ob[k].addEventListener('click',function(){mode=this.getAttribute('data-m');applyMode();});
    }
    document.getElementById('ra-btn').addEventListener('click',function(){
      document.getElementById('tt-panel').classList.remove('open');
      document.getElementById('ra-panel').classList.toggle('open');
    });
    document.getElementById('tt-btn').addEventListener('click',function(){
      document.getElementById('ra-panel').classList.remove('open');
      document.getElementById('tt-panel').classList.toggle('open');
      renderTour();
    });
    document.getElementById('tt-go').addEventListener('click',function(){
      try{localStorage.setItem(TKEY,String(Date.now()))}catch(e){}
      renderTour(); runTick();
    });
    document.getElementById('tt-reset').addEventListener('click',function(){
      try{localStorage.removeItem(TKEY)}catch(e){}
      if(tick){clearInterval(tick);tick=null;}
      renderTour();
    });
  }

  function init(){ mount(); applyMode(); renderTour(); if(started())runTick(); }

  window.addEventListener('scroll',onScroll,{passive:true});
  window.addEventListener('resize',onScroll);
  document.addEventListener('nav',init);
  init();
})();
`;

export default function readingAids() {
  return {
    name: "reading-aids",
    textTransform(_ctx, src) { return src },
    externalResources() {
      return {
        css: [{ content: RA_CSS, inline: true, spaPreserve: true }],
        js: [{
          loadTime: "afterDOMReady",
          contentType: "inline",
          spaPreserve: true,
          script: RA_JS,
        }],
      }
    },
  }
}
