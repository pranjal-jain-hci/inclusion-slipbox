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

export default function readingAids() {
  return {
    name: "reading-aids",
    textTransform(_ctx, src) { return src },
    externalResources() {
      return {
        css: [{ content: RA_CSS, inline: true, spaPreserve: true }],
        js: [
          {
            loadTime: "afterDOMReady",
            contentType: "inline",
            spaPreserve: true,
            script: RA_JS,
          },
        ],
      }
    },
  }
}
