// HUSH asset loader.
// Reads assets/available.json (written by tools/get_assets.py) and loads every texture, model and sound listed there,
// then starts the game. Anything missing is skipped and the game uses its built-in look instead.
(function(){
  const A=window.HUSH_ASSETS={tex:{},models:{},sounds:{}};
  const status=t=>{const el=document.getElementById('loadmsg');if(el)el.textContent=t};
  const start=()=>{status('');const s=document.createElement('script');s.src='js/game.js';document.body.appendChild(s)};
  async function run(){
    let av=null;
    try{const r=await fetch('assets/available.json',{cache:'no-cache'});if(r.ok)av=await r.json()}catch(e){}
    if(!av){start();return}
    const tl=new THREE.TextureLoader(),gl=THREE.GLTFLoader?new THREE.GLTFLoader():null,jobs=[];let done=0,total=0;
    const tick=()=>{done++;status('Loading the world… '+Math.round(done/Math.max(1,total)*100)+'%')};
    const loadTex=(url,srgb)=>new Promise(res=>{if(!url)return res(null);tl.load(url,t=>{if(srgb)t.encoding=THREE.sRGBEncoding;res(t)},undefined,()=>res(null))});
    for(const[id,f]of Object.entries(av.textures||{})){total++;jobs.push((async()=>{const b='assets/textures/'+id+'/';
      const[map,normal,rough,arm]=await Promise.all([loadTex(f.diff&&b+f.diff,true),loadTex(f.nor&&b+f.nor),loadTex(f.rough&&b+f.rough),loadTex(f.arm&&b+f.arm)]);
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
  run();
})();
