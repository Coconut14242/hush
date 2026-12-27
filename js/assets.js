// HUSH asset loader.
// Reads assets/available.json (written by tools/get_assets.py) and loads every texture, model and sound listed there,
// then starts the game. Anything missing is skipped and the game uses its built-in look instead.
// While it works it shows the HUSH loading screen. On a Meta Quest the loading screen ends with one big ENTER button
// that goes straight into VR (a headset only lets a page start VR from a press).
(function(){
  const A=window.HUSH_ASSETS={tex:{},models:{},sounds:{}},B=window.HUSH_BOOT||{quest:false,err:()=>{}};
  const $=id=>document.getElementById(id),boot=$('boot'),fill=$('bootFill'),msg=$('bootMsg'),tip=$('bootTip'),goB=$('bootGo'),sub=$('bootSub');
  const status=(t,p)=>{const el=$('loadmsg');if(el)el.textContent=t;if(msg&&t)msg.textContent=t;if(fill&&p!=null)fill.style.width=Math.round(p*100)+'%'};
  const TIPS=['It is blind. It hunts by sound.','Crouch and it can barely hear you.','Hide in lockers and under beds. Hold your breath.',
    'In VR you move like an ape: push off the floor and walls with your hands.','Talk quietly. It can hear your voice chat too.',
    'The Hollow never stops listening.','Turns are fair: everyone gets to be the monster.'];
  let ti=0;const tipT=setInterval(()=>{if(tip)tip.textContent=TIPS[ti++%TIPS.length]},3200);if(tip)tip.textContent=TIPS[ti++];
  if(B.quest&&sub)sub.textContent='Keep the headset on. This takes a little while the first time.';
  const finish=()=>{clearInterval(tipT);boot.classList.add('gone');setTimeout(()=>{boot.style.display='none'},900)};
  // after the game has built: on a Quest, wait for VR to be ready and offer one button straight into it
  const ready=()=>{status('',1);
    if(!B.quest||!boot){finish();return}
    if(msg)msg.textContent='It is awake.';if(sub)sub.textContent='Getting VR ready…';
    let tries=0;const vrB=$('vr');
    const wait=()=>{if(vrB&&!vrB.disabled){goB.hidden=false;goB.focus();if(sub)sub.textContent='Press ENTER, then put your hands out.';return}
      if(++tries>40){goB.hidden=false;goB.textContent='PLAY';if(sub)sub.textContent='VR is not available in this browser right now. You can still play on the screen.';return}
      setTimeout(wait,150)};wait();
    goB.addEventListener('click',()=>{
      try{const de=document.documentElement;if(de.requestFullscreen&&!document.fullscreenElement)de.requestFullscreen().catch(()=>{})}catch(e){}
      const vr=$('vr');if(vr&&!vr.disabled)vr.click();else{const g=$('go');if(g)g.click()}
      finish()},{once:true})};
  const start=()=>{status('Building the world…',.96);
    // give the screen a moment to show the message before the (heavy) game script runs
    setTimeout(()=>{const s=document.createElement('script');s.src='js/game.js';
      s.onload=()=>setTimeout(ready,60);s.onerror=()=>{B.err('could not load js/game.js');status('The game files did not load. Check your connection and reload.')};
      document.body.appendChild(s)},80)};
  async function run(){
    let av=null;status('Something is waking up…',.03);
    try{const r=await fetch('assets/available.json',{cache:'no-cache'});if(r.ok)av=await r.json()}catch(e){}
    if(!av){start();return}
    const tl=new THREE.TextureLoader(),gl=THREE.GLTFLoader?new THREE.GLTFLoader():null,jobs=[];let done=0,total=0;
    const tick=()=>{done++;status('Loading the world… '+Math.round(done/Math.max(1,total)*100)+'%',.05+.9*done/Math.max(1,total))};
    const loadTex=(url,srgb)=>new Promise(res=>{if(!url)return res(null);tl.load(url,t=>{if(srgb)t.encoding=THREE.sRGBEncoding;res(t)},undefined,()=>res(null))});
    // a Quest has far less memory than a PC: only the colour of each surface there, no bump or shine maps
    const lite=!!B.quest;
    for(const[id,f]of Object.entries(av.textures||{})){total++;jobs.push((async()=>{const b='assets/textures/'+id+'/';
      const[map,normal,rough,arm]=await Promise.all([loadTex(f.diff&&b+f.diff,true),lite?null:loadTex(f.nor&&b+f.nor),lite?null:loadTex(f.rough&&b+f.rough),lite?null:loadTex(f.arm&&b+f.arm)]);
      if(map)A.tex[id]={map,normal,rough:rough||arm};tick()})())}
    const maxTris=av.maxTris||40000;
    for(const[id,path]of Object.entries(av.models||{})){if(!gl)break;total++;
      jobs.push(new Promise(res=>gl.load(id.startsWith('x:')?'assets/'+path:'assets/models/'+id+'/'+path,g=>{let tris=0;
        g.scene.traverse(o=>{if(o.isMesh){const q=o.geometry;tris+=(q.index?q.index.count:q.attributes.position.count)/3}});
        if(tris<=maxTris)A.models[id]=g.scene;else console.warn('HUSH: skipped',id,'('+Math.round(tris)+' triangles is too heavy for Quest)');tick();res()},undefined,()=>{tick();res()})))}
    for(const[kind,files]of Object.entries(av.sounds||{}))for(const f of files){total++;
      jobs.push(fetch('assets/sounds/'+f).then(r=>r.ok?r.arrayBuffer():null).then(b=>{if(b)(A.sounds[kind]=A.sounds[kind]||[]).push({data:b});tick()}).catch(tick))}
    await Promise.all(jobs);start();
  }
  run().catch(e=>{B.err('loader: '+((e&&e.message)||e));start()});
})();
