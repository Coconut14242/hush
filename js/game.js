{
// real textures and models (CC0, from Poly Haven) loaded by js/assets.js before the game starts; the game falls back to its built-in look without them
const ASSETS=window.HUSH_ASSETS||{tex:{},models:{},sounds:{}};
const S=4,H=3,FH=3.6,rows=20,cols=28;
const LV=[
{m:0,name:'B1 · Morgue and boiler room',where:'in the basement',light:0xa6d2dc,floor:0x8a948f,wall:{sp:0,paint:'#1c2422',tile:[50,64,62]},map:[
"############################",
"#......#......#M.M.M.M.#####",
"#.G..G.#..A...#...A.....//##",
"#......#......#.........####",
"#..G...#..A...#M...L...M####",
"#...L..#...L..#..G...G..####",
"#.G..G.#..A...#M.......M####",
"#......#......#.........####",
"###.#######.######.#########",
"#..........L.........X.....#",
"#####.#########.########.###",
"#..P...P...P.#........#....#",
"#............#..X.....#...C#",
"#..P...L...P.#...L....#....#",
"#............#.....T..#.L..#",
"#..P...P...P.#........#....#",
"#C..........C#..G..G..#C...#",
"#.....L......#........#....#",
"#.....Z......#........#....#",
"############################"]},
{m:0,name:'Ground floor · Ward 9',where:'in Ward 9',light:0xb4f5c0,floor:0xffffff,wall:{sp:220,paint:'#22301d',tile:[62,78,58]},map:[
"############################",
"#...L..C#......#......C#####",
"#.......#..B.B.#..T.T..#^^.#",
"#..##.###......#C......###.#",
"#..#........L.....L........#",
"#..#.B..#C.....#.......#...#",
"#..#....#..B.B.###.#####...#",
"#..######......#C.....C#...#",
"#C......####.###.......#.X.#",
"#..G....#......#.......#...#",
"####.####..L...#..T....##.##",
"#C......#......###.###.#...#",
"#.L....C#..T.T.#.......#.W.#",
"#C......####.###......C#...#",
"#....G.....L.....B.........#",
"#.######.######.#####.######",
"#.###.H.H..H.H#.....#C....C#",
"#.//#....L....#..T..#..L...#",
"#####.H.H.H.H.#.....#......#",
"############################"]},
{m:0,name:'2F · Research wing',where:'in the research wing',light:0xd6e8c4,floor:0xa8a89c,wall:{sp:110,paint:'#3c3e38',tile:[108,110,100]},map:[
"############################",
"#C....C#K..K..K..#....C....#",
"#..T...#.........#.........#",
"#...L..#...L.....#....O....#",
"#..T...#K..K..K..#...L.....#",
"#......#.........#.........#",
"#......#..T...T..#..G...G..#",
"###.#####.############.#####",
"#............L.........X...#",
"#####.########.#########.###",
"#Q.Q.Q.Q.Q...#........#....#",
"#............#........#.X..#",
"#...L........#...K....#...C#",
"#Q.Q.Q.Q.Q...#..L.....#....#",
"#............#........#.L..#",
"#C...........#C......C#....#",
"########.#########.#####.###",
"##^^......L.........X......#",
"############################",
"############################"]},
{m:1,name:'Hollow Creek School · Ground floor',where:'in the school halls',light:0xf2f5ff,floor:0xffffff,wall:{sp:200,paint:'#3a3222',tile:[96,76,56]},map:[
"############################",
"#J....#J.....#J.....#J....L#",
"#.D.D.#.D.D..#.D.D..#.D.D..#",
"#..L..#...L..#...L..#..L...#",
"#.D.D.#.D.D..#.D.D..#.D.D..#",
"###.#####.#######.#####.####",
"#C.C.L.C.C.Y.C.C.L.C.C.Y.C.#",
"#..........................#",
"####.#########.######.######",
"#U.U.U.U.U.#B..L.B#........#",
"#..........#......#C..L..C.#",
"#F.F.F.F.F.#B....B#........#",
"#..L....L..##.#####...//...#",
"#F.F.F.F.F.#H.H.H.#........#",
"#..........#..L...#C.....C.#",
"#F.F.F.F.F.#H.H.H.#..L.....#",
"#Y...L....Y#....E.#E......E#",
"############################",
"############################",
"############################"]},
{m:1,name:'Hollow Creek School · Upper floor',where:'upstairs in the school',light:0xf2f5ff,floor:0xffffff,wall:{sp:180,paint:'#2e3a3a',tile:[84,80,66]},map:[
"############################",
"#E.E.E.E.E.#R.R.R.#J.......#",
"#..........#......#.D.D.D..#",
"#.L..E..L..#..L...#....L...#",
"#..........#R.R.R.#.D.D.D..#",
"#E.E.E.E.E.#......#........#",
"#####.######.##########.####",
"#C.C.Y.C.C.L.C.C.C.L.C.C.Y.#",
"#..........................#",
"###.#######.########.#######",
"#J.......#J.......#........#",
"#.D.D.D..#.D.D.D..#..X.....#",
"#...L....#...L....#...^^...#",
"#.D.D.D..#.D.D.D..#..L.....#",
"#........#........#C.....C.#",
"#C......C#C......C#E......E#",
"############################",
"############################",
"############################",
"############################"]},
{m:2,name:'The Drains',where:'down in the drains',light:0xd6f0a8,floor:0xffffff,wall:{sp:0,paint:'#1a1c14',tile:[72,64,48]},map:[
"############################",
"#P..ww..N..C#N.X...ww..N.P.#",
"#...ww......#......ww......#",
"#.L.ww..I...ww..L..ww...I..#",
"#.X.wwwwwwwwwwwwwwwwww..Q..#",
"#...ww..I...ww.....ww...L..#",
"#C..ww..P...#.V....ww...C..#",
"#####ww######......ww#######",
"#N...ww....Q#####.www.....N#",
"#.L..ww.........#.ww..I..L.#",
"#....wwwwwwwwww.#.ww..P....#",
"#C..........ww..#.ww.....C.#",
"####.#####..ww.##.ww##.#####",
"#P....X..#..ww....ww...X..N#",
"#.I.L..I.#..wwwwwwww..I.L..#",
"#.....Q..#....I...I....Q...#",
"#C..P...VC#.L..X....C.P..C.#",
"############################",
"############################",
"############################"]},
{m:-1,custom:true,ceil:10,name:'The Lobby',where:'in the lobby',light:0xf4f8ff,floor:0xffffff,wall:{sp:240,paint:'#262a2e',tile:[70,74,78]},map:Array.from({length:20},()=>'.'.repeat(28))},
{m:-2,name:'Sandbox',where:'in the sandbox',light:0xeef2ff,floor:0xffffff,wall:{sp:0,paint:'#222',tile:[60,64,70]},map:[
"############################",
"#..........................#",
"#....L........L........L...#",
"#..........................#",
"#..........................#",
"#..........................#",
"#....L........L........L...#",
"#..........................#",
"#..........................#",
"#..........................#",
"#....L........L........L...#",
"#..........................#",
"#..........................#",
"#..........................#",
"#....L........L........L...#",
"#..........................#",
"#..........................#",
"#..........................#",
"#....L........L........L...#",
"############################"]},
{m:3,name:'The Fields',where:'out in the fields',light:0xffb860,floor:0xffffff,wall:{sp:0,paint:'#1a2214',tile:[40,52,30]},ceil:40,sky:true,style:'trees',terrain:true,map:[
"############################",
"###.##########.##...#.#.####",
"##............x...t......b.#",
"##b...xb.....L...........t.#",
"#........b....t......t.t..##",
"##x...L..bbb..t..t..L...tx##",
"##....b...t...ttb..t......##",
"#.....bt.....t.....bt..t..##",
"##.b.bt......t.b...........#",
"##....t.....t..b.........t##",
"#..t....b....L...bt........#",
"##..bb.tb.........b..tt....#",
"##...t............t........#",
"#................tt..tt...##",
"#....t......xxx..tx.tL...t##",
"##....L.t..t.t....b.b.b....#",
"##..........t.t.....t.t...##",
"##t.......t..L...t.........#",
"#...#...#..#.#....##.#####.#",
"############################"]},
{m:4,name:'The Caves',where:'deep in the caves',light:0xffa050,floor:0xffffff,wall:{sp:0,paint:'#1a1612',tile:[60,52,44]},ceil:7.4,style:'cave',map:[
"############################",
"###...####.....######...####",
"##..L...##..,,...###..x..###",
"#..,,,...#.,,i,,..##.,,,..##",
"#..,x,.......,L,,.....,L,..#",
"##..,,..##..,,,...##.,,,..##",
"###....####.....####..,..###",
"####..######.#.######..#####",
"###..#######.#.######...####",
"##..,.##.....,.....##.,..###",
"#..,,,...,,vvv,,,...,,,..###",
"#..,L,..,,.vLv.,,.....i...##",
"##..,,..##.vvv.##.CC..,....#",
"###..####.......###.....L.##",
"####.#######.#######..,..###",
"###..######...######..#.####",
"##..CC..###.j.###....##..###",
"#..,L,....,,,,,,....##..x..#",
"##..i...##..L..##..##..,,.##",
"############################"]},
{m:5,name:'The Warehouse',where:'in the warehouse',light:0xe4ecff,floor:0xffffff,wall:{sp:0,paint:'#202428',tile:[70,74,80]},ceil:9,
 zones:[{x0:10,z0:14,x1:15,z1:18,tex:'concrete_block_wall',tint:0xc8c4b8,h:3.2}],map:[
"############################",
"#.....z..z..z.....#.C.C.L..#",
"#.L.......................,#",
"#..r.r.r.r....r.r.r.r..#..,#",
"#..r.r.r.r....r.r.r.r..#..,#",
"#..r.r.r.r....r.r.r.r..###.#",
"#.........L.......L........#",
"#,,,,,,,,,,,,,,,,,,,,,,,,,,#",
"#..k...p...f.....p..k..k...#",
"#..r.r.r.r....r.r.r.r..L...#",
"#..r.r.r.r....r.r.r.r......#",
"#..r.r.r.r....r.r.r.r..kk..#",
"#.........L.......L........#",
"#,,,,,,,,,,,,,,,,,,,,,,,,,,#",
"#..p..k...######...k..p....#",
"#.....L...#.C.C#.....L.....#",
"#..z.......L...#...........#",
"#..z......#....#..z..z..z..#",
"#.....k...##.###...........#",
"############################"]},
{m:6,name:'The City',where:'in the city streets',light:0xffb460,floor:0xffffff,wall:{sp:0,paint:'#2a1e1a',tile:[90,50,40]},ceil:40,sky:true,style:'building',wallH:15,map:[
"############################",
"#,,,,,,,,,,,,,,,,,,,,,,,,,,#",
"#,..c..L.....c...L.....c..,#",
"#,.####,####.#####,#####..,#",
"#,.####,####.#####,#####.L,#",
"#,.####m####.##C##m#####..,#",
"#,L.......c.....L....c....,#",
"#,.####,###..####..######.,#",
"#,.C###,###.L####..######.,#",
"#,.####m###..####n.##C###.,#",
"#,...L.....c.....y....L...,#",
"#,.######.#####.#.####.##.,#",
"#,.######.#####.#.####.##.,#",
"#,.##C###m####Cg#.##C#.##L,#",
"#,c....L.....c.......c....,#",
"#,.#####.#####.,.#######..,#",
"#,.#####m##C##.,.###C###..,#",
"#,L...n.......L....y.....L,#",
"#,,,,,,,,,,,,,,,,,,,,,,,,,,#",
"############################"]}];
const NL=LV.length,NC=rows*cols,NN=NL*NC;
// the maps you can vote for; each one is a stack of floors above. The lobby is the last floor and is never played on.
const MAPS=[{name:"St. Aldric's Hospital",short:'WARD 9',blurb:'Rotting wards, a morgue and a research wing. Three floors, very dark.'},
            {name:'Hollow Creek School',short:'SCHOOL',blurb:'Bright halls, class wings, a cafeteria, library and lab. Two floors.'},
            {name:'The Drains',short:'DRAINS',blurb:'Flooded brick tunnels and pump rooms. Water splashes loudly.'},
            {name:'The Fields',short:'FIELDS',blurb:'Wide rolling grassland dotted with trees and bushes, a dark forest all round.'},
            {name:'The Caves',short:'CAVES',blurb:'A maze of rounded rock tunnels opening into caverns, a mine and crystals.'},
            {name:'The Warehouse',short:'WAREHOUSE',blurb:'Huge dark hall, tall racks in rows, containers and a locked office.'},
            {name:'The City',short:'CITY',blurb:'Empty streets, alleys between tall buildings, lamps and dead cars.'}];
MAPS.forEach((M,i)=>M.levels=LV.map((v,l)=>v.m===i?l:-1).filter(l=>l>=0));
const LOBBY_L=LV.findIndex(v=>v.m===-1),SANDBOX_L=LV.findIndex(v=>v.m===-2),CEIL=l=>LV[l].ceil||(l===SANDBOX_L?9.5:H);
// base height of every floor: the stacked maps keep FH between floors, the big single-floor maps live high above, 48 m apart
const LY=LV.map((v,l)=>v.m===-1?260:v.m>=3?64+(v.m-3)*48:l*FH),tallL=l=>CEIL(l)>H+.5,LORD=LV.map((v,l)=>l).sort((a,b)=>LY[b]-LY[a]);
// the lab lobby (built in Blender): floor and ceiling heights come from a height grid, walls and furniture from boxes. Blender (x,y,z) -> game (LOX+x, LY+1.6+z, LOZ-y)
const LOX=58,LOZ=24,LABD=window.HUSH_LOBBY||null,LABG=(()=>{if(!LABD)return null;const g=LABD.grid,dec=s=>{const b=atob(s),a=new Uint8Array(b.length);for(let i=0;i<b.length;i++)a[i]=b.charCodeAt(i);return a};return{...g,F:dec(g.f),C:dec(g.c)}})();
function labFloor(px,pz){if(!LABG)return 1.6;const G=LABG,fx=(px-LOX-G.x0)/G.r,fy=(LOZ-pz-G.y0)/G.r,i=Math.floor(fx),j=Math.floor(fy);if(i<0||j<0||i>=G.nx-1||j>=G.ny-1)return 1.6;
  const u=fx-i,v=fy-j,F=G.F,n=G.nx,a=F[j*n+i],b=F[j*n+i+1],c=F[(j+1)*n+i],d=F[(j+1)*n+i+1];
  // a step (more than 25 cm) between samples is a ledge: take the nearest sample instead of a slope
  if(Math.max(a,b,c,d)-Math.min(a,b,c,d)>12)return F[(j+(v>.5?1:0))*n+i+(u>.5?1:0)]/50;return((a*(1-u)+b*u)*(1-v)+(c*(1-u)+d*u)*v)/50}
function labCeil(px,pz){if(!LABG)return 10;const G=LABG,i=Math.round((px-LOX-G.x0)/G.cr),j=Math.round((LOZ-pz-G.y0)/G.cr);if(i<0||j<0||i>=G.cnx||j>=G.cny)return 10;return G.C[j*G.cnx+i]/20}
const LABP=(bx,by,bz=0)=>({x:LOX+bx,y:260+1.6+bz,z:LOZ-by});
// roofed zones (a barn, an office) have their own lower ceiling
const zoneAt=(l,x,z)=>{const Z=LV[l]&&LV[l].zones;if(!Z)return null;for(const q of Z)if(x>=q.x0&&x<=q.x1&&z>=q.z0&&z<=q.z1)return q;return null};
const CAVEF={};
const ceilAt=(l,px,pz)=>{if(CAVEF[l])return CAVEF[l].ceil(px,pz);if(LV[l]&&LV[l].custom)return labCeil(px,pz);const q=zoneAt(l,Math.floor(px/S),Math.floor(pz/S));return q?q.h:CEIL(l)};let curMap=0,myVote=-1,myHat=0,myFace=0,myBody=0,myArm=0;
try{const c=(localStorage.getItem('hush-cos')||'0,0,0,0').split(',');myHat=c[0]|0;myFace=c[1]|0;myBody=c[2]|0;myArm=c[3]|0}catch(e){}
// the creator: a secret code typed into the room-code box at the terminal unlocks creator cosmetics on that device.
// Only a scrambled form of the code is kept here (and in the browser), so it can't be read out of the game's files.
const crCyrb=(s,seed)=>{let h1=0xdeadbeef^seed,h2=0x41c6ce57^seed;for(let i=0;i<s.length;i++){const ch=s.charCodeAt(i);h1=Math.imul(h1^ch,2654435761);h2=Math.imul(h2^ch,1597334677)}
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return(h2>>>0).toString(36)+(h1>>>0).toString(36)};
const crHash=s=>{let h=String(s).toUpperCase().replace(/\s+/g,'');for(let k=0;k<3000;k++)h=crCyrb('hush|'+h,k);return h},CREATOR_H='4omx6515lxfak';
let myCreator=false,myGold=false,myPoop=false;try{myCreator=localStorage.getItem('hush-creator')===CREATOR_H;myGold=myCreator&&localStorage.getItem('hush-gold')==='1';myPoop=myCreator&&localStorage.getItem('hush-poop')==='1'}catch(e){}
const at=(l,x,z)=>(l<0||l>=NL||z<0||z>=rows||x<0||x>=cols)?'#':(LV[l].map[z][x]||'#');
const isWall=(l,x,z)=>at(l,x,z)==='#';
const walk=(l,x,z)=>{const c=at(l,x,z);return c!=='#'&&c!=='^'};
const levelOf=y=>{for(const l of LORD)if(l>0&&y+1.2>=LY[l])return l;return 0};
// height of the rolling grass on terrain maps: gentle hills, bumps, and a rise into the forest at the edges
function terrH(px,pz){const W2=cols*S,H2=rows*S,b=Math.min(px,W2-px,pz,H2-pz),rise=Math.max(0,(9-b)/9);
  return 1.25*vnoise(px*.045,7.3,pz*.045)+.45*vnoise(px*.13,1.7,pz*.13)+.12*vnoise(px*.5,4.1,pz*.5)+rise*rise*3.2}
const floorY=(l,x,z)=>LV[l]&&LV[l].terrain?LY[l]+terrH(x,z):LV[l]&&LV[l].custom?LY[l]+labFloor(x,z):LY[l];
function groundAt(l,px,pz){if(LV[l]&&LV[l].terrain)return LY[l]+terrH(px,pz);if(LV[l]&&LV[l].custom)return LY[l]+labFloor(px,pz);
  const cx=Math.floor(px/S),cz=Math.floor(pz/S),c=at(l,cx,cz),b=c==='/'?l:c==='^'?l-1:-1;
  if(b<0)return LY[l];
  let xs=cx,xe=cx;while(at(b,xs-1,cz)==='/')xs--;while(at(b,xe+1,cz)==='/')xe++;
  return LY[b]+Math.max(0,Math.min(1,(px-xs*S)/((xe-xs+1)*S)))*FH;
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch=matchMedia('(pointer: coarse)').matches;

function rng(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return [c,c.getContext('2d')]}
// a physically based material from a downloaded texture set, or null if it isn't there
// textures are shared: one copy per texture and tiling, however many materials use it (copies each cost GPU memory)
const PBRC=new Map();
function pbr(id,rx=1,ry=1,o){const T=ASSETS.tex[id];if(!T||!T.map)return null;const cl=t=>{if(!t)return null;const key=t.uuid+'|'+rx+'|'+ry;if(PBRC.has(key))return PBRC.get(key);const c=t.clone();c.needsUpdate=true;c.wrapS=c.wrapT=THREE.RepeatWrapping;c.repeat.set(rx,ry);c.anisotropy=4;PBRC.set(key,c);return c};
  const m=new THREE.MeshStandardMaterial(Object.assign({map:cl(T.map),normalMap:cl(T.normal),roughnessMap:cl(T.rough),roughness:1,metalness:0},o||{}));if(T.metal){m.metalnessMap=cl(T.metal);m.metalness=1}return m}
// a copy of a downloaded model, scaled to fit a w x h x d box with its feet on the floor (turned 90 degrees if that fits its shape better)
const _bb=new THREE.Box3(),_bs=new THREE.Vector3();
function hasModel(id){return!!ASSETS.models[id]}
function model(id,w,h,d,opt){const src=ASSETS.models[id];if(!src)return null;opt=opt||{};const inner=src.clone(true),g=new THREE.Group();g.add(inner);
  _bb.setFromObject(inner);_bb.getSize(_bs);if(_bs.x<1e-4||_bs.y<1e-4||_bs.z<1e-4)return null;
  if(!opt.keepTurn&&(_bs.x>_bs.z)!==(w>d)&&Math.abs(_bs.x-_bs.z)/Math.max(_bs.x,_bs.z)>.15){inner.rotation.y=Math.PI/2;_bb.setFromObject(inner);_bb.getSize(_bs)}
  if(opt.turn)inner.rotation.y+=opt.turn;_bb.setFromObject(inner);_bb.getSize(_bs);
  const k=opt.byHeight?h/_bs.y:Math.min(w/_bs.x,h/_bs.y,d/_bs.z);inner.scale.multiplyScalar(k);_bb.setFromObject(inner);const c=_bb.getCenter(_bs);
  inner.position.x-=c.x;inner.position.z-=c.z;inner.position.y-=_bb.min.y;inner.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});return g}
function tex(c,rx=1,ry=1){const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
function speck(g,r,n,x,y,w,h,col,s=2){for(let i=0;i<n;i++){g.fillStyle=col(r());const z=r()*s+.5;g.fillRect(x+r()*w,y+r()*h,z,z)}}
function stain(g,x,y,rad,col,a){const gr=g.createRadialGradient(x,y,0,x,y,rad);gr.addColorStop(0,col+a+')');gr.addColorStop(1,col+'0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,rad,0,7);g.fill()}
function mold(g,r,cx,cy,rad,n){for(let j=0;j<n;j++){const a=r()*6.28,d=Math.pow(r(),1.5)*rad;g.fillStyle=r()<.7?`rgba(4,10,3,${.3+r()*.5})`:`rgba(78,98,38,${.2+r()*.3})`;g.fillRect(cx+Math.cos(a)*d,cy+Math.sin(a)*d,1+r()*2.5,1+r()*2.5)}}

/* ---------- map themes: every map has its own look, light and air ---------- */
// 0 hospital, 1 school, 2 drains, 3 lobby
const THEMES=[{fog:0x020403,fd:.085,sky:0x1e2e1a,gnd:0x050403,hi:.28,exp:1.2,lb:5.5,brk:.3,flick:1,fix:'tube'},
  {fog:0x121210,fd:.042,sky:0xc8c8be,gnd:0x3a3428,hi:.38,exp:1.08,lb:5.2,brk:.08,flick:.3,fix:'panel'},
  {fog:0x030703,fd:.1,sky:0x22361a,gnd:0x050804,hi:.2,exp:1.18,lb:4.6,brk:.22,flick:1,fix:'cage'},
  {fog:0x5a666c,fd:.009,sky:0xe4ecf4,gnd:0x5a6268,hi:.62,exp:.9,lb:2.2,brk:0,flick:0,fix:'pendant'},
  {fog:0x0d0f13,fd:.016,sky:0xc8d0e0,gnd:0x2a2e38,hi:.5,exp:1.08,lb:7,brk:0,flick:0,fix:'panel'},
  {fog:0x0b1018,fd:.03,sky:0x6a7aa8,gnd:0x141a0c,hi:.55,exp:1.18,lb:6.5,brk:.12,flick:.3,fix:'post',moon:.9},
  {fog:0x080706,fd:.05,sky:0x7a6a58,gnd:0x1a1410,hi:.5,exp:1.3,lb:7.5,brk:.12,flick:.6,fix:'lantern'},
  {fog:0x0a0b0d,fd:.036,sky:0x5a6272,gnd:0x121212,hi:.32,exp:1.15,lb:8,brk:.25,flick:.6,fix:'bay'},
  {fog:0x0e0c16,fd:.024,sky:0x5a5078,gnd:0x121216,hi:.44,exp:1.15,lb:9,brk:.15,flick:.35,fix:'street',moon:.55}];
const themeOf=l=>{const m=LV[Math.max(0,Math.min(LV.length-1,l))].m;return m===-2?4:m<0?3:m>=3?m+2:m},THL=l=>THEMES[themeOf(l)];
/* ---------- textures ---------- */
function wallTex(seed,st){
  const r=rng(seed),[c,g]=mk(512,384),sp=st.sp,[tr,tg,tb]=st.tile;
  g.fillStyle=st.paint;g.fillRect(0,0,512,Math.max(sp,1));
  speck(g,r,9000,0,0,512,sp,v=>v<.5?`rgba(8,14,6,${v*.5})`:`rgba(60,82,48,${(v-.5)*.3})`,3);
  for(let i=0;i<10&&sp>0;i++){const x=r()*512,y=r()*sp,rad=10+r()*40;g.fillStyle=`rgba(${tr+10},${tg+12},${tb},${.2+r()*.3})`;g.beginPath();for(let a=0;a<6.28;a+=.4){const q=rad*(.5+r()*.6);g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill();g.strokeStyle='rgba(10,12,6,.5)';g.lineWidth=1.5;g.stroke()}
  for(let y=sp;y<384;y+=24)for(let x=0;x<512;x+=32){const v=r();g.fillStyle=`rgb(${tr+v*18|0},${tg+v*18|0},${tb+v*12|0})`;g.fillRect(x+1,y+1,30,22);if(r()<.07){g.fillStyle='rgba(5,8,4,.88)';g.fillRect(x+1,y+1,30,22)}}
  g.fillStyle='#10160d';for(let y=sp;y<384;y+=24){g.fillRect(0,y,512,2);for(let x=0;x<=512;x+=32)g.fillRect(x,y,2,24)}
  if(sp>0){g.fillStyle='#141c10';g.fillRect(0,sp-6,512,8)}
  for(let i=0;i<18;i++)stain(g,r()*512,r()*384,20+r()*90,'rgba(18,14,4,',.25+r()*.45);
  for(let i=0;i<7;i++)mold(g,r,r()*512,r()*384,15+r()*50,500);
  for(let i=0;i<34;i++){const x=r()*512,y=r()*200,l=40+r()*240,w=1+r()*3,gr=g.createLinearGradient(0,y,0,y+l);gr.addColorStop(0,'rgba(24,16,6,.75)');gr.addColorStop(1,'rgba(24,16,6,0)');g.fillStyle=gr;g.fillRect(x,y,w,l)}
  if(r()<.5)for(let i=0;i<3;i++)stain(g,r()*512,200+r()*184,10+r()*30,'rgba(70,6,4,',.5);
  g.strokeStyle='rgba(6,6,3,.8)';for(let i=0;i<6;i++){let x=r()*512,y=r()*384;g.lineWidth=.8+r()*1.2;g.beginPath();g.moveTo(x,y);for(let j=0;j<20;j++){x+=(r()-.5)*24;y+=(r()-.3)*16;g.lineTo(x,y)}g.stroke()}
  let gr=g.createLinearGradient(0,320,0,384);gr.addColorStop(0,'rgba(5,6,2,0)');gr.addColorStop(1,'rgba(5,6,2,.9)');g.fillStyle=gr;g.fillRect(0,320,512,64);
  gr=g.createLinearGradient(0,0,0,70);gr.addColorStop(0,'rgba(5,6,2,.9)');gr.addColorStop(1,'rgba(5,6,2,0)');g.fillStyle=gr;g.fillRect(0,0,512,70);
  return c;
}
function schoolWallTex(seed){const r=rng(seed),[c,g]=mk(512,384);
  g.fillStyle='#cdc4a6';g.fillRect(0,0,512,240);speck(g,r,6000,0,0,512,240,v=>v<.5?`rgba(90,82,60,${v*.16})`:`rgba(255,250,230,${(v-.5)*.2})`,2);
  g.fillStyle='#7c2a22';g.fillRect(0,240,512,16);g.fillStyle='#e2d8b8';g.fillRect(0,236,512,4);
  g.fillStyle='#7d8a8e';g.fillRect(0,256,512,110);
  for(let y=256,row=0;y<366;y+=28,row++)for(let x=(row%2)*-32;x<512;x+=64){const v=r();g.fillStyle=`rgb(${152+v*12|0},${168+v*12|0},${174+v*10|0})`;g.fillRect(x+2,y+2,60,24)}
  g.fillStyle='#2c2824';g.fillRect(0,362,512,22);
  if(r()<.5){const x=40+r()*300,y=96+r()*30,w=120+r()*60,h=90;g.fillStyle='#5a3c22';g.fillRect(x-6,y-6,w+12,h+12);g.fillStyle='#a07a4c';g.fillRect(x,y,w,h);
    for(let i=0;i<5;i++){g.fillStyle=['#f2efe2','#f0d860','#8ec0e8','#f29aa0','#bfe8a0'][i];const px=x+6+r()*(w-46),py=y+6+r()*(h-46);g.save();g.translate(px+18,py+18);g.rotate((r()-.5)*.3);g.fillRect(-18,-18,36,40);g.restore()}}
  for(let i=0;i<5;i++)stain(g,r()*512,100+r()*270,10+r()*40,'rgba(60,50,30,',.12+r()*.14);
  for(let i=0;i<30;i++){g.fillStyle='rgba(30,30,30,.18)';g.fillRect(r()*512,330+r()*30,4+r()*20,1.5)}
  return c}
function drainWallTex(seed){const r=rng(seed),[c,g]=mk(512,384);g.fillStyle='#160f0a';g.fillRect(0,0,512,384);
  for(let y=0,row=0;y<384;y+=20,row++)for(let x=(row%2)*-22;x<512;x+=44){const v=r(),k=r()<.08?.55:1;g.fillStyle=`rgb(${(70+v*34)*k|0},${(38+v*18)*k|0},${(26+v*12)*k|0})`;g.fillRect(x+2,y+2,40,16)}
  speck(g,r,9000,0,0,512,384,v=>v<.5?`rgba(0,0,0,${v*.5})`:`rgba(120,110,80,${(v-.5)*.16})`,2);
  for(let i=0;i<12;i++)stain(g,r()*512,r()*384,20+r()*80,'rgba(10,14,6,',.4+r()*.4);
  for(let i=0;i<10;i++)mold(g,r,r()*512,270+r()*110,20+r()*60,700);
  let gr=g.createLinearGradient(0,300,0,384);gr.addColorStop(0,'rgba(40,52,20,0)');gr.addColorStop(.4,'rgba(40,52,20,.75)');gr.addColorStop(1,'rgba(14,20,6,.95)');g.fillStyle=gr;g.fillRect(0,300,512,84);
  for(let i=0;i<40;i++){const x=r()*512,y=60+r()*100,l=60+r()*220,gr2=g.createLinearGradient(0,y,0,y+l);gr2.addColorStop(0,'rgba(60,70,30,.6)');gr2.addColorStop(1,'rgba(60,70,30,0)');g.fillStyle=gr2;g.fillRect(x,y,1+r()*3,l)}
  return c}
function lobbyWallTex(seed){const r=rng(seed),[c,g]=mk(512,384);g.fillStyle='#173634';g.fillRect(0,0,512,252);
  g.strokeStyle='rgba(212,170,90,.55)';g.lineWidth=2;for(let y=-32;y<260;y+=64)for(let x=0;x<=512;x+=64){g.beginPath();g.moveTo(x,y);g.lineTo(x+32,y+32);g.lineTo(x,y+64);g.lineTo(x-32,y+32);g.closePath();g.stroke();g.fillStyle='rgba(212,170,90,.5)';g.beginPath();g.arc(x,y+32,3,0,7);g.fill()}
  speck(g,r,3000,0,0,512,252,v=>`rgba(0,0,0,${v*.12})`,2);
  g.fillStyle='#8a5a32';g.fillRect(0,250,512,14);g.fillStyle='#c08a52';g.fillRect(0,250,512,3);
  g.fillStyle='#4e301c';g.fillRect(0,264,512,120);
  for(let x=8;x<512;x+=128){g.fillStyle='#5e3a22';g.fillRect(x,276,112,74);g.strokeStyle='#3a2212';g.lineWidth=3;g.strokeRect(x+6,282,100,62);g.strokeStyle='rgba(200,150,90,.35)';g.lineWidth=1;g.strokeRect(x+9,285,94,56)}
  g.fillStyle='#2a1a10';g.fillRect(0,362,512,22);return c}
function schoolFloorTex(){const r=rng(17),[c,g]=mk(512,512);
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){const blue=((x+y)%4===0),v=r()*8;g.fillStyle=blue?`rgb(${86+v|0},${112+v|0},${138+v|0})`:`rgb(${206+v|0},${198+v|0},${176+v|0})`;g.fillRect(x*64,y*64,64,64)}
  speck(g,r,16000,0,0,512,512,v=>v<.5?`rgba(60,60,60,${v*.35})`:`rgba(255,255,255,${(v-.5)*.3})`,2);
  for(let i=0;i<6;i++)stain(g,r()*512,r()*512,20+r()*60,'rgba(80,70,50,',.12);
  g.strokeStyle='rgba(40,40,40,.25)';for(let i=0;i<40;i++){const x=r()*512,y=r()*512;g.lineWidth=1+r()*2;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*40,y+(r()-.5)*8);g.stroke()}
  g.fillStyle='rgba(0,0,0,.25)';for(let i=0;i<=8;i++){g.fillRect(i*64-1,0,2,512);g.fillRect(0,i*64-1,512,2)}return c}
function drainFloorTex(){const r=rng(19),[c,g]=mk(512,512);g.fillStyle='#45433a';g.fillRect(0,0,512,512);
  speck(g,r,20000,0,0,512,512,v=>v<.5?`rgba(0,0,0,${v*.4})`:`rgba(140,140,120,${(v-.5)*.18})`,2.5);
  for(let i=0;i<16;i++)stain(g,r()*512,r()*512,30+r()*110,'rgba(16,22,8,',.35+r()*.4);
  for(let i=0;i<6;i++)mold(g,r,r()*512,r()*512,40,600);
  g.strokeStyle='rgba(8,8,4,.8)';for(let i=0;i<10;i++){let x=r()*512,y=r()*512;g.lineWidth=1+r()*1.5;g.beginPath();g.moveTo(x,y);for(let j=0;j<16;j++){x+=(r()-.5)*40;y+=(r()-.5)*40;g.lineTo(x,y)}g.stroke()}
  g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,254,512,4);g.fillRect(254,0,4,512);return c}
function carpetTex(){const r=rng(21),[c,g]=mk(512,512);g.fillStyle='#5c1818';g.fillRect(0,0,512,512);
  speck(g,r,30000,0,0,512,512,v=>v<.5?`rgba(30,4,4,${v*.5})`:`rgba(150,50,40,${(v-.5)*.35})`,1.6);
  for(let y=0;y<512;y+=128)for(let x=0;x<512;x+=128){g.strokeStyle='rgba(200,150,70,.55)';g.lineWidth=5;g.beginPath();g.moveTo(x+64,y+14);g.lineTo(x+114,y+64);g.lineTo(x+64,y+114);g.lineTo(x+14,y+64);g.closePath();g.stroke();
    g.fillStyle='rgba(20,40,40,.7)';g.beginPath();g.arc(x+64,y+64,16,0,7);g.fill();g.fillStyle='rgba(200,150,70,.6)';g.beginPath();g.arc(x+64,y+64,6,0,7);g.fill()}
  return c}
function schoolCeilTex(){const r=rng(25),[c,g]=mk(256,256);g.fillStyle='#d6d3c6';g.fillRect(0,0,256,256);
  speck(g,r,7000,0,0,256,256,v=>`rgba(90,88,78,${v*.35})`,1.5);if(r()<.6)stain(g,r()*256,r()*256,20+r()*30,'rgba(140,110,60,',.35);
  g.fillStyle='#a5a294';for(let i=0;i<=4;i++){g.fillRect(i*64-2,0,4,256);g.fillRect(0,i*64-2,256,4)}return c}
function drainCeilTex(){const r=rng(27),[c,g]=mk(256,256);g.fillStyle='#24241e';g.fillRect(0,0,256,256);speck(g,r,8000,0,0,256,256,v=>v<.5?`rgba(0,0,0,${v*.5})`:`rgba(90,90,70,${(v-.5)*.2})`,2);
  for(let i=0;i<8;i++)stain(g,r()*256,r()*256,10+r()*40,'rgba(30,40,14,',.5);return c}
function lobbyCeilTex(){const r=rng(29),[c,g]=mk(256,256);g.fillStyle='#cdb894';g.fillRect(0,0,256,256);speck(g,r,4000,0,0,256,256,v=>`rgba(120,100,70,${v*.2})`,2);
  g.fillStyle='#5a3a22';g.fillRect(0,0,256,14);g.fillRect(0,0,14,256);g.fillStyle='#7a5232';g.fillRect(0,10,256,4);g.fillRect(10,0,4,256);return c}
function gridTex(a,b,n){const[c,g]=mk(512,512);g.fillStyle=a;g.fillRect(0,0,512,512);g.strokeStyle=b;g.lineWidth=3;for(let i=0;i<=n;i++){g.beginPath();g.moveTo(i*512/n,0);g.lineTo(i*512/n,512);g.stroke();g.beginPath();g.moveTo(0,i*512/n);g.lineTo(512,i*512/n);g.stroke()}
  g.fillStyle='rgba(255,255,255,.04)';for(let i=0;i<3000;i++)g.fillRect(Math.random()*512,Math.random()*512,2,2);return c}
function floorTex(){
  const r=rng(11),[c,g]=mk(512,512);
  for(let y=0;y<8;y++)for(let x=0;x<8;x++){const v=r()*10;g.fillStyle=(x+y)%2?`rgb(${54+v|0},${60+v|0},${50+v|0})`:`rgb(${30+v|0},${34+v|0},${28+v|0})`;g.fillRect(x*64,y*64,64,64)}
  speck(g,r,14000,0,0,512,512,v=>`rgba(${v<.5?0:90},${v<.5?0:95},${v<.5?0:80},${v*.25})`,2);
  for(let i=0;i<14;i++)stain(g,r()*512,r()*512,20+r()*110,'rgba(14,12,4,',.3+r()*.45);
  for(let i=0;i<3;i++)mold(g,r,r()*512,r()*512,30,350);
  g.strokeStyle='rgba(120,125,110,.12)';for(let i=0;i<60;i++){const x=r()*512,y=r()*512,a=r()*6.28,l=10+r()*60;g.lineWidth=.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}
  g.fillStyle='rgba(0,0,0,.35)';for(let i=0;i<=8;i++){g.fillRect(i*64-1,0,2,512);g.fillRect(0,i*64-1,512,2)}
  return c;
}
function wetTex(){const r=rng(13),[c,g]=mk(256,256);g.fillStyle='rgb(205,205,205)';g.fillRect(0,0,256,256);
  for(let i=0;i<9;i++){const x=r()*256,y=r()*256,rd=14+r()*60,gr=g.createRadialGradient(x,y,0,x,y,rd);gr.addColorStop(0,'rgba(25,25,25,1)');gr.addColorStop(.7,'rgba(40,40,40,.8)');gr.addColorStop(1,'rgba(40,40,40,0)');g.fillStyle=gr;g.fillRect(x-rd,y-rd,rd*2,rd*2)}
  speck(g,r,4000,0,0,256,256,v=>`rgba(${v<.5?255:60},${v<.5?255:60},${v<.5?255:60},${v*.25})`,2);return c}
function ceilTex(){
  const r=rng(23),[c,g]=mk(256,256);
  g.fillStyle='#34382f';g.fillRect(0,0,256,256);
  speck(g,r,5000,0,0,256,256,v=>`rgba(${v<.5?10:80},${v<.5?10:82},${v<.5?6:70},${v*.3})`,2);
  for(let i=0;i<4;i++){const x=r()*256,y=r()*256,rad=20+r()*40;stain(g,x,y,rad,'rgba(60,40,12,',.5);g.strokeStyle='rgba(50,30,8,.5)';g.lineWidth=2;g.beginPath();g.arc(x,y,rad*.8,0,7);g.stroke()}
  g.fillStyle='#050604';g.fillRect(130,66,60,60);
  g.fillStyle='#1c1e18';for(let i=0;i<=4;i++){g.fillRect(i*64-2,0,4,256);g.fillRect(0,i*64-2,256,4)}
  return c;
}
function lockerTex(){
  const r=rng(57),[c,g]=mk(256,512);
  g.fillStyle='#283026';g.fillRect(0,0,256,512);
  speck(g,r,9000,0,0,256,512,v=>v<.6?`rgba(6,8,4,${v*.4})`:`rgba(70,80,60,${(v-.6)*.4})`,2);
  for(let i=0;i<22;i++)stain(g,r()*256,r()*512,12+r()*50,r()<.5?'rgba(96,46,16,':'rgba(52,24,8,',.45+r()*.4);
  for(let i=0;i<8;i++){const cx=r()*256,cy=r()*512;speck(g,r,500,cx-30,cy-30,60,60,v=>`rgba(${120+v*40|0},${60+v*20|0},20,${.4+v*.4})`,2)}
  for(let i=0;i<40;i++){const x=r()*256,y=r()*300,l=60+r()*220,gr=g.createLinearGradient(0,y,0,y+l);gr.addColorStop(0,'rgba(40,20,6,.7)');gr.addColorStop(1,'rgba(40,20,6,0)');g.fillStyle=gr;g.fillRect(x,y,1+r()*3,l)}
  g.strokeStyle='rgba(140,140,120,.12)';for(let i=0;i<50;i++){const x=r()*256,y=r()*512;g.lineWidth=.6;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*40,y+(r()-.5)*20);g.stroke()}
  for(let i=0;i<4;i++)mold(g,r,r()*256,r()*512,30,400);
  const gr=g.createLinearGradient(0,380,0,512);gr.addColorStop(0,'rgba(70,32,10,0)');gr.addColorStop(1,'rgba(50,22,6,.95)');g.fillStyle=gr;g.fillRect(0,380,256,132);
  return c;
}
function rustTex(){
  const r=rng(63),[c,g]=mk(256,256);g.fillStyle='#33200f';g.fillRect(0,0,256,256);
  speck(g,r,9000,0,0,256,256,v=>v<.5?`rgba(10,6,2,${v})`:`rgba(${130+v*50|0},${60+v*30|0},20,${(v-.5)*.8})`,2.5);
  for(let i=0;i<10;i++)stain(g,r()*256,r()*256,10+r()*40,'rgba(8,5,2,',.6);return c;
}
function mattTex(){
  const r=rng(31),[c,g]=mk(128,256);
  g.fillStyle='#48432f';g.fillRect(0,0,128,256);
  speck(g,r,3000,0,0,128,256,v=>`rgba(14,12,4,${v*.4})`,2);
  for(let i=0;i<9;i++)stain(g,r()*128,r()*256,10+r()*40,'rgba(46,26,8,',.5+r()*.4);
  for(let i=0;i<4;i++)stain(g,r()*128,r()*256,8+r()*26,'rgba(70,8,6,',.55+r()*.3);
  for(let i=0;i<4;i++)mold(g,r,r()*128,r()*256,20,300);
  g.strokeStyle='rgba(0,0,0,.25)';for(let y=0;y<256;y+=32){g.beginPath();g.moveTo(0,y);g.lineTo(128,y);g.stroke()}
  return c;
}
function wireTex(){const[c,g]=mk(128,128);g.strokeStyle='#5a3a22';g.lineWidth=3;for(let i=0;i<=128;i+=16){g.beginPath();g.moveTo(i,0);g.lineTo(i,128);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(128,i);g.stroke()}return c}
function smearTex(){const r=rng(3),[c,g]=mk(128,128);for(let i=0;i<10;i++)stain(g,30+r()*68,30+r()*68,10+r()*34,'rgba(60,4,3,',.7);for(let i=0;i<30;i++){g.fillStyle='rgba(50,3,2,.8)';g.beginPath();g.arc(r()*128,r()*128,1+r()*3,0,7);g.fill()}return c}

/* ---------- renderer & scene ---------- */
const canvas=document.getElementById('c');
const QUALITY={high:!isTouch&&!/OculusBrowser|Quest|Pacific/i.test(navigator.userAgent||'')&&!(window.HUSH_BOOT&&window.HUSH_BOOT.lite)};try{const q=localStorage.getItem('ward9-gfx');if(q)QUALITY.high=q==='high'}catch(e){}
const renderer=new THREE.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,QUALITY.high?1.5:1.1));
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.setSize(innerWidth,innerHeight);
renderer.outputEncoding=THREE.sRGBEncoding;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.2;
renderer.xr.enabled=true;
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x020403);
scene.fog=new THREE.FogExp2(0x020403,0.085);
const camera=new THREE.PerspectiveCamera(72,innerWidth/innerHeight,0.05,40);
camera.rotation.order='YXZ';
const rig=new THREE.Group();scene.add(rig);rig.add(camera);
const HEMI=new THREE.HemisphereLight(0x1e2e1a,0x050403,0.28);scene.add(HEMI);
const NV=new THREE.AmbientLight(0xff3424,0);scene.add(NV);
const G=LV.map(()=>{const g=new THREE.Group();scene.add(g);return g});

/* ---------- shells: walls, floors, ceilings, stairs ---------- */
// which Poly Haven texture covers each surface, per map (0 hospital, 1 school, 2 drains, 3 lobby), and how it is tinted
const SURF=[{wall:'damaged_plaster',wt:0xa4b896,floor:'dirty_tiles',ft:0xb8c4b8,ceil:'grey_plaster',ct:0x8a9488},
            {wall:'concrete_block_wall',wt:0xeae4d0,floor:'blue_floor_tiles_01',ft:0xffffff,ceil:'grey_plaster_02',ct:0xffffff},
            {wall:'dark_brick_wall',wt:0xc8b8a8,floor:'concrete_moss',ft:0xd0d0c0,ceil:'concrete_wall_004',ct:0x9a9a90},
            {wall:'beige_wall_001',wt:0xf0dcc0,floor:'diagonal_parquet',ft:0xffffff,ceil:'beige_wall_002',ct:0xf4e8d8},
            {wall:'concrete_wall_004',wt:0xb8c0cc,floor:'grey_plaster_02',ft:0x9aa4b4,ceil:'concrete_wall_004',ct:0x606878},
            {wall:'bark_brown_02',wt:0x8a7a6a,floor:'aerial_grass_rock',ft:0x9aae80,alt:'brown_mud_leaves_01',at:0x9a8a78,ceil:'raw_plank_wall',ct:0x6a5a48,fr:1},
            {wall:'rock_wall_08',wt:0x9a8e80,floor:'rocky_terrain',ft:0x9a9088,alt:'dry_riverbed_rock',at:0x8a8278,ceil:'rock_wall_08',ct:0x6a625a,fr:3},
            {wall:'rusty_corrugated_iron',wt:0x9aa0a4,floor:'concrete_floor_worn_001',ft:0xa8a8a4,alt:'concrete_floor_painted',at:0xb0a890,ceil:'corrugated_iron',ct:0x5a5e64},
            {wall:'red_bricks_04',wt:0xa89488,floor:'asphalt_02',ft:0x8a8a8a,alt:'concrete_pavement',at:0xa8a8a0,ceil:'concrete_wall_004',ct:0x606060,fr:3}];
// drawn stand-ins for the new maps when the downloaded textures are missing
function genTex(seed,kind){const r=rng(seed),[c,g]=mk(256,256),P={grass:['#24341a',[30,60,20]],dirt:['#3a2c1e',[50,36,24]],rock:['#3a342e',[62,56,48]],concrete:['#55565a',[90,90,92]],asphalt:['#1e1e20',[46,46,48]],brick:['#5a2a20',[90,44,34]],planks:['#4a3624',[80,58,38]],metal:['#4a5056',[90,96,100]],pave:['#6a6a66',[110,110,104]]}[kind]||['#444',[80,80,80]];
  g.fillStyle=P[0];g.fillRect(0,0,256,256);const[a,b,d]=P[1];speck(g,r,6000,0,0,256,256,v=>`rgba(${a+v*40|0},${b+v*40|0},${d+v*30|0},${.25+v*.4})`,3);
  if(kind==='brick'){g.fillStyle='rgba(30,20,16,.9)';for(let y=0;y<256;y+=21){g.fillRect(0,y,256,3);for(let x=(y/21%2)*24;x<256;x+=48)g.fillRect(x,y,3,21)}}
  if(kind==='planks'){g.fillStyle='rgba(20,12,6,.8)';for(let x=0;x<256;x+=32)g.fillRect(x,0,3,256)}
  if(kind==='metal'){for(let x=0;x<256;x+=16){g.fillStyle='rgba(0,0,0,.25)';g.fillRect(x,0,6,256);g.fillStyle='rgba(255,255,255,.05)';g.fillRect(x+8,0,4,256)}}
  if(kind==='pave'){g.fillStyle='rgba(40,40,40,.6)';for(let y=0;y<256;y+=64)g.fillRect(0,y,256,2);for(let x=0;x<256;x+=64)g.fillRect(x,0,2,256)}
  if(kind==='rock'||kind==='dirt')for(let i=0;i<40;i++){g.fillStyle=`rgba(0,0,0,${.1+r()*.25})`;g.beginPath();g.arc(r()*256,r()*256,2+r()*10,0,7);g.fill()}
  return tex(c)}
const GEN=[null,null,null,null,null,['planks','grass','dirt','planks'],['rock','rock','dirt','rock'],['metal','concrete','pave','metal'],['brick','asphalt','pave','concrete']];
const ft=tex(floorTex()),ct=tex(ceilTex()),wetT=tex(wetTex()),THT=[null,{f:tex(schoolFloorTex()),c:tex(schoolCeilTex())},{f:tex(drainFloorTex()),c:tex(drainCeilTex())},{f:tex(carpetTex()),c:tex(lobbyCeilTex())},{f:tex(gridTex('#2a2e36','#4a8ad0',4)),c:tex(gridTex('#15171c','#22262e',2))},...[5,6,7,8].map(i=>({f:genTex(i*31,GEN[i][1]),c:genTex(i*37,GEN[i][3]),a:genTex(i*41,GEN[i][2]),w:genTex(i*43,GEN[i][0])}))];
const floorGeo=new THREE.PlaneGeometry(S,S);floorGeo.rotateX(-Math.PI/2);
const ceilGeo=new THREE.PlaneGeometry(S,S);ceilGeo.rotateX(Math.PI/2);
const wallGeo=new THREE.BoxGeometry(S,FH,S);
// a wall block of any height, with its texture tiled up the wall instead of stretched
const WGH=new Map();function wallGeoH(h){if(WGH.has(h))return WGH.get(h);const g=new THREE.BoxGeometry(S,h,S),uv=g.attributes.uv;for(let i=0;i<uv.count;i++)if(i<8||i>=16)uv.setY(i,uv.getY(i)*h/FH);WGH.set(h,g);return g}
/* ---------- the outdoor and cave dressing ---------- */
const DIR4=[[1,0],[-1,0],[0,1],[0,-1]];
// the ground of a terrain map: six pieces (so the parts behind you aren't drawn), about 1 m between points
function buildTerrain(l,fm,th){const W2=cols*S,H2=rows*S,nx=3,nz=2,pw=W2/nx,pd=H2/nz,T=SURF[th];
  for(let i=0;i<nx;i++)for(let k=0;k<nz;k++){const g=new THREE.PlaneGeometry(pw,pd,Math.round(pw/1.1),Math.round(pd/1.1));g.rotateX(-Math.PI/2);const p=g.attributes.position,uv=g.attributes.uv;
    const cx=i*pw+pw/2,cz=k*pd+pd/2;for(let j=0;j<p.count;j++){const x=p.getX(j)+cx,z=p.getZ(j)+cz;p.setY(j,terrH(x,z));uv.setXY(j,x/5,z/5)}g.computeVertexNormals();
    const m=new THREE.Mesh(g,fm);m.position.set(cx,LY[l],cz);m.receiveShadow=true;m.userData.dyn=true;G[l].add(m)}
  if(fm.map)for(const k of['map','normalMap','roughnessMap'])if(fm[k])fm[k].repeat.set(1,1)}
const mBark=pbr('bark_brown_02',1,3,{color:0x8a7a6a})||new THREE.MeshStandardMaterial({map:genTex(5,'planks'),color:0x5a4634,roughness:.95});
// tree models you dropped into assets/extra (any .glb with tree/pine/oak/birch/fir in its name; Kenney's Nature Kit works)
const TREEM=Object.keys(ASSETS.models).filter(id=>id.startsWith('x:')&&/tree|pine|oak|birch|fir|spruce/i.test(id)&&!/trunk|stump|log|fallen|branch|dead|bark/i.test(id));
const mLeafT=[0x1e3a1a,0x24421c,0x1a3218].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.85})),leafGeo2=new THREE.IcosahedronGeometry(1,1);
function treeProp(h,r){if(TREEM.length){const m=model(TREEM[r()*TREEM.length|0],h*.7,h,h*.7,{byHeight:true});if(m){m.rotation.y=r()*6.28;return m}}
  const g=new THREE.Group(),lm=mLeafT[r()*3|0];cyl(.16,.3,h*.55,mBark,0,h*.275,0,g,8);for(let i=0;i<8;i++){const a=i/8*6.28+r(),d=i?h*(.12+r()*.06):0,s2=h*(i?.14+r()*.04:.21);const b=new THREE.Mesh(leafGeo2,lm);b.scale.set(s2,s2*.8,s2);b.position.set(Math.cos(a)*d,h*(.62+(i?r()*.12:.18)),Math.sin(a)*d);b.rotation.set(r(),r(),r());g.add(b)}return g}
const mPine=new THREE.MeshStandardMaterial({color:0x14241a,roughness:.9}),mPine2=new THREE.MeshStandardMaterial({color:0x1a2e1c,roughness:.9}),mBush=new THREE.MeshStandardMaterial({color:0x0c160c,roughness:1});
// the forest round the fields: a dark thicket you can't see through, with tall pines on top
function buildForest(l,cells){const r=rng(300+l),y0=LY[l];
  inst(new THREE.BoxGeometry(S,1.8,S),mBush,cells,G[l],([x,z])=>{dmy.position.set(x*S+S/2,floorY(l,x*S+S/2,z*S+S/2)+.75,z*S+S/2);dmy.rotation.set(0,0,0);dmy.scale.set(1,1.2,1)});
  // the row of trees facing the fields are real models when you have them, the rest of the forest is cheap pines
  if(TREEM.length)for(const[x,z]of cells){let front=false;for(const[dx,dz]of DIR4)if(!isWall(l,x+dx,z+dz))front=true;if(!front)continue;const t2=treeProp(8+r()*4,r),tx=x*S+S/2+(r()-.5)*1.5,tz=z*S+S/2+(r()-.5)*1.5;t2.position.set(tx,floorY(l,tx,tz)-.1,tz);G[l].add(t2)}
  const trees=[];for(const[x,z]of cells)for(let i=0;i<2;i++)trees.push([x*S+.6+r()*2.8,z*S+.6+r()*2.8,6+r()*5,.8+r()*.5]);
  const tg=new THREE.CylinderGeometry(.16,.3,1,9);tg.translate(0,.5,0);inst(tg,mBark,trees,G[l],([x,z,h,k])=>{dmy.position.set(x,floorY(l,x,z)-.1,z);dmy.rotation.set(0,0,0);dmy.scale.set(k,h,k)});
  const cg=new THREE.ConeGeometry(1,1,9,1);cg.translate(0,.5,0);
  for(const[lv,mat]of[[0,mPine],[1,mPine2],[2,mPine]])inst(cg,mat,trees,G[l],([x,z,h,k])=>{const y=h*(.28+lv*.21),s2=(2.4-lv*.6)*k;dmy.position.set(x,floorY(l,x,z)+y,z);dmy.rotation.set(0,lv,0);dmy.scale.set(s2,h*.42,s2)});
  dmy.scale.set(1,1,1);dmy.rotation.set(0,0,0)}
// a lumpy rock look for the caves: boulders along every wall foot, stalactites hanging down
const rockGeo=(()=>{const g=new THREE.IcosahedronGeometry(1,1),p=g.attributes.position,r=rng(7);for(let i=0;i<p.count;i++){const k=.75+r()*.45;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)}g.computeVertexNormals();return g})();
const rockLo=(()=>{const g=new THREE.IcosahedronGeometry(1,0),p=g.attributes.position,r=rng(8);for(let i=0;i<p.count;i++){const k=.8+r()*.35;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k)}g.computeVertexNormals();return g})();
function buildRockDress(l,cells){const r=rng(500+l),y0=LY[l],ch=CEIL(l),th=themeOf(l),rm=pbr(SURF[th].wall,1,1,{color:0x8a8078})||new THREE.MeshStandardMaterial({map:THT[th].w,roughness:.95});
  const B=[],T=[];for(const[x,z]of cells)for(const[dx,dz]of DIR4){if(isWall(l,x+dx,z+dz))continue;for(let i=0;i<2;i++){const o=(r()-.5)*3.2,px=x*S+S/2+dx*S/2+(dz?o:0),pz=z*S+S/2+dz*S/2+(dx?o:0);
      B.push([px,y0+r()*.6,pz,.5+r()*.9]);if(r()<.6)B.push([px,y0+ch-.2-r()*.5,pz,.4+r()*.7])}}
  for(let z=0;z<rows;z++)for(let x=0;x<cols;x++)if(!isWall(l,x,z)&&r()<.55)T.push([x*S+r()*S,z*S+r()*S,.6+r()*1.4,.08+r()*.18]);
  inst(rockLo,rm,B,G[l],([x,y,z,k])=>{dmy.position.set(x,y,z);dmy.rotation.set(r()*3,r()*3,r()*3);dmy.scale.set(k,k*.8,k)});
  const sg=new THREE.ConeGeometry(1,1,6);sg.rotateX(Math.PI);sg.translate(0,-.5,0);inst(sg,rm,T,G[l],([x,z,h,k])=>{dmy.position.set(x,y0+ch,z);dmy.rotation.set(0,r()*3,0);dmy.scale.set(k,h,k)});
  dmy.scale.set(1,1,1);dmy.rotation.set(0,0,0)}
// city buildings: rows of windows on every face that looks onto a street, a few still lit
const winGeo=new THREE.PlaneGeometry(1.1,1.5),mWinD=new THREE.MeshStandardMaterial({color:0x0a0c10,roughness:.15,metalness:.6}),mWinL=new THREE.MeshBasicMaterial({color:0xffc880,toneMapped:false}),mWinB=new THREE.MeshBasicMaterial({color:0x6a8aff,toneMapped:false}),mLedge=new THREE.MeshStandardMaterial({color:0x2a2622,roughness:.9});
function buildFacades(l,cells,wh){const r=rng(700+l),y0=LY[l],D=[],Li=[],Bl=[],Le=[];
  for(const[x,z]of cells)for(const[dx,dz]of DIR4){if(isWall(l,x+dx,z+dz))continue;const fx=x*S+S/2+dx*(S/2+.02),fz=z*S+S/2+dz*(S/2+.02),ry=Math.atan2(dx,dz);
    Le.push([x*S+S/2+dx*(S/2+.1),z*S+S/2+dz*(S/2+.1),ry,3.4]);
    for(let fl=1;fl<5;fl++){const wy=y0+fl*3.2+.6;if(wy>y0+wh-1)break;for(const o of[-.95,.95]){const px=fx+(dz?o:0),pz=fz+(dx?o:0),k=r(),e=[px,wy,pz,ry];(k<.07?Li:k<.09?Bl:D).push(e)}}}
  const put=([x,y,z,ry])=>{dmy.position.set(x,y,z);dmy.rotation.set(0,ry,0)};inst(winGeo,mWinD,D,G[l],put);const a=inst(winGeo,mWinL,Li,G[l],put),b=inst(winGeo,mWinB,Bl,G[l],put);if(a)a.castShadow=false;if(b)b.castShadow=false;
  inst(new THREE.BoxGeometry(S,.25,.2),mLedge,Le,G[l],([x,z,ry,h])=>{dmy.position.set(x,y0+h,z);dmy.rotation.set(0,ry,0)});dmy.rotation.set(0,0,0)}
// the night sky over the open maps: dark gradient, stars and a low moon; the ground fades into the fog under it
const moonT=(()=>{const[c,g]=mk(64,64),gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.2,'rgba(255,255,255,.3)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);return tex(c)})();
const SUNSET={5:{fog:0xa87a5c,fd:.013,sky:0xffc896,gnd:0x4a3e28,hi:.95,exp:1.02,sun:1.9},8:{fog:0x8a6a66,fd:.012,sky:0xffb890,gnd:0x3a2e2c,hi:.85,exp:1.02,sun:1.5}};
const SUN=new THREE.DirectionalLight(0xffa868,0);SUN.position.set(-.7,.32,.55);scene.add(SUN);const SKYD=[];
const MOON=new THREE.DirectionalLight(0x9ab0e0,0);MOON.position.set(.4,1,.25);scene.add(MOON);
function skyDome(l){const D={night:[],day:[]};SKYD.push(D);const th=themeOf(l),T=THEMES[th],[c,g]=mk(64,512),gr=g.createLinearGradient(0,0,0,512),fc='#'+new THREE.Color(T.fog).getHexString();
  gr.addColorStop(0,'#03050c');gr.addColorStop(.42,th===8?'#161226':'#0a1222');gr.addColorStop(.5,fc);gr.addColorStop(1,fc);g.fillStyle=gr;g.fillRect(0,0,64,512);
  const dm=new THREE.Mesh(new THREE.SphereGeometry(150,24,16),new THREE.MeshBasicMaterial({map:tex(c),side:THREE.BackSide,fog:false,depthWrite:false}));dm.position.set(cols*S/2,LY[l],rows*S/2);dm.renderOrder=-2;dm.userData.dyn=true;G[l].add(dm);D.night.push(dm);
  const r=rng(900+l),sp=[];for(let i=0;i<420;i++){const a=r()*6.283,e=.12+Math.pow(r(),.7)*1.35;sp.push(Math.cos(a)*Math.cos(e)*140,Math.sin(e)*140,Math.sin(a)*Math.cos(e)*140)}
  const sg=new THREE.BufferGeometry();sg.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));const st=new THREE.Points(sg,new THREE.PointsMaterial({color:0xc8d4ff,size:1.4,sizeAttenuation:false,fog:false,transparent:true,opacity:.8,depthWrite:false}));st.position.copy(dm.position);st.userData.dyn=true;st.renderOrder=-1;G[l].add(st);D.night.push(st);
  const mn=new THREE.Sprite(new THREE.SpriteMaterial({map:moonT,color:0xdfe6ff,fog:false,depthWrite:false,transparent:true}));mn.scale.set(26,26,1);mn.position.set(dm.position.x+60,LY[l]+95,dm.position.z+35);mn.renderOrder=-1;G[l].add(mn);D.night.push(mn);
  const core=new THREE.Mesh(new THREE.CircleGeometry(4.2,24),new THREE.MeshBasicMaterial({color:0xeef2ff,fog:false,toneMapped:false}));core.position.copy(mn.position);core.lookAt(dm.position);core.renderOrder=-1;G[l].add(core);D.night.push(core);
  // the sandbox sky: a low sun and a warm evening gradient
  {const ST=SUNSET[th]||SUNSET[5],[c2,g2]=mk(64,512),gr2=g2.createLinearGradient(0,0,0,512),fc2='#'+new THREE.Color(ST.fog).getHexString();
   gr2.addColorStop(0,'#3a5a9a');gr2.addColorStop(.3,'#8a9ac0');gr2.addColorStop(.44,'#f0a870');gr2.addColorStop(.5,fc2);gr2.addColorStop(1,fc2);g2.fillStyle=gr2;g2.fillRect(0,0,64,512);
   const dd=new THREE.Mesh(dm.geometry,new THREE.MeshBasicMaterial({map:tex(c2),side:THREE.BackSide,fog:false,depthWrite:false}));dd.position.copy(dm.position);dd.renderOrder=-2;dd.userData.dyn=true;dd.visible=false;G[l].add(dd);D.day.push(dd);
   const sn=new THREE.Sprite(new THREE.SpriteMaterial({map:moonT,color:0xffc070,fog:false,depthWrite:false,transparent:true}));sn.scale.set(60,60,1);sn.position.set(dm.position.x-105,LY[l]+42,dm.position.z+82);sn.renderOrder=-1;sn.visible=false;G[l].add(sn);D.day.push(sn);
   const sc=new THREE.Mesh(new THREE.CircleGeometry(7,28),new THREE.MeshBasicMaterial({color:0xffe0b0,fog:false,toneMapped:false}));sc.position.copy(sn.position);sc.lookAt(dm.position);sc.renderOrder=-1;sc.visible=false;G[l].add(sc);D.day.push(sc)}}
const mCeil=new THREE.MeshStandardMaterial({map:ct,roughness:.95}),CEILM=[0,1,2,3,4,5,6,7,8].map(i=>pbr(SURF[i].ceil,2,2,{color:SURF[i].ct})||(i?new THREE.MeshStandardMaterial({map:THT[i].c,roughness:.95}):mCeil));
const dmy=new THREE.Object3D();
function inst(geo,mat,list,grp,fn){if(!list.length)return;const m=new THREE.InstancedMesh(geo,mat,list.length);m.receiveShadow=true;m.castShadow=!mat.transparent;list.forEach((it,k)=>{fn(it);dmy.updateMatrix();m.setMatrixAt(k,dmy.matrix)});grp.add(m);return m}
const wallMatsL=[];
for(let l=0;l<NL;l++){if(LV[l].custom)continue;
  const st=LV[l].wall,th=themeOf(l),real=ASSETS.tex[SURF[th].wall],mats=real?[0,1,2].map(i=>pbr(SURF[th].wall,1.4,1.26,{color:new THREE.Color(SURF[th].wt).multiplyScalar(.92+i*.05)})):[1,2,3].map(s=>{const sd=s*77+l*1013,t=th>=5?THT[th].w:tex(th===1?schoolWallTex(sd):th===2?drainWallTex(sd):th===3?lobbyWallTex(sd):th===4?gridTex('#262a32','#3a72b0',2):wallTex(sd,st));return new THREE.MeshStandardMaterial({map:t,bumpMap:t,bumpScale:th===3?.01:th===1?.02:.045,roughness:th===1?.8:th===2?.7:.93})});wallMatsL.push(mats);
  const buckets=[[],[],[]],wr=rng(5+l),fl=[],ce=[];
  for(let z=0;z<rows;z++)for(let x=0;x<cols;x++){
    const c=at(l,x,z);
    if(c==='#'&&LV[l].style==='trees'&&!zoneAt(l,x,z)){let n=false;for(let dz=-2;dz<=2;dz++)for(let dx=-2;dx<=2;dx++)if(!isWall(l,x+dx,z+dz))n=true;if(n){fl.push([x,z]);buckets[wr()*3|0].push([x,z])}continue}
    if(c==='#'){let n=false;for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)if(!isWall(l,x+dx,z+dz)||(at(l-1,x+dx,z+dz)==='/'))n=true;if(n)buckets[wr()*3|0].push([x,z]);continue}
    if(c!=='/'&&c!=='^')fl.push([x,z]);
    if(c!=='/')ce.push([x,z]);
  }
  dmy.rotation.set(0,0,0);
  const wh=LV[l].wallH||(tallL(l)?CEIL(l)+.5:FH),style=LV[l].style||'box';
  // wall cells inside a zone (a barn, an office) are drawn with the zone's own material and height
  const zb=new Map();for(const b of buckets)for(let i=b.length-1;i>=0;i--){const q=zoneAt(l,b[i][0],b[i][1]);if(q){if(!zb.has(q))zb.set(q,[]);zb.get(q).push(b[i]);b.splice(i,1)}}
  zb.forEach((list,q)=>{const zm=pbr(q.tex,1.4,1.26*q.h/FH,{color:q.tint})||new THREE.MeshStandardMaterial({map:genTex(q.h*99|0,q.tex.indexOf('plank')>=0?'planks':'concrete'),roughness:.9,color:q.tint});
    inst(wallGeoH(q.h),zm,list,G[l],([x,z])=>dmy.position.set(x*S+S/2,LY[l]+q.h/2,z*S+S/2));
    // the zone's roof: a slab over the whole zone, its underside is the ceiling inside
    const rw=(q.x1-q.x0+1)*S,rd=(q.z1-q.z0+1)*S,rm=new THREE.Mesh(new THREE.BoxGeometry(rw+.3,.22,rd+.3),CEILM[th]);rm.position.set(q.x0*S+rw/2,LY[l]+q.h+.11,q.z0*S+rd/2);G[l].add(rm)});
  if(style==='cave')CAVEF[l]=caveField(l);
  else if(style==='trees')buildForest(l,buckets.flat());
  else{if(wh===FH)buckets.forEach((b,i)=>inst(wallGeo,mats[i],b,G[l],([x,z])=>dmy.position.set(x*S+S/2,LY[l]+FH/2,z*S+S/2)));
    else{const wm=real?[0,1,2].map(i=>pbr(SURF[th].wall,1.4,1.26*wh/FH,{color:new THREE.Color(SURF[th].wt).multiplyScalar(.92+i*.05)})):mats;buckets.forEach((b,i)=>inst(wallGeoH(wh),wm[i],b,G[l],([x,z])=>dmy.position.set(x*S+S/2,LY[l]+wh/2,z*S+S/2)))}
    if(style==='rock')buildRockDress(l,buckets.flat());if(style==='building')buildFacades(l,buckets.flat(),wh)}
  const fmap=th?THT[th].f:ft,fm=pbr(SURF[th].floor,2,2,{color:SURF[th].ft,metalness:0})||new THREE.MeshStandardMaterial({map:fmap,bumpMap:fmap,bumpScale:th===3?.03:.02,roughness:th===1?.42:th===2?.55:1,roughnessMap:th===3?null:wetT,metalness:th===3?0:th===2?.2:.12,color:LV[l].floor});
  const alt=fl.filter(([x,z])=>at(l,x,z)===','),fl2=alt.length?fl.filter(([x,z])=>at(l,x,z)!==','):fl,fr=SURF[th].fr||2;
  const fm2=th>=5?(pbr(SURF[th].floor,fr,fr,{color:SURF[th].ft,metalness:0})||new THREE.MeshStandardMaterial({map:THT[th].f,roughness:.95})):fm;
  if(LV[l].terrain)buildTerrain(l,fm2,th);else if(style!=='cave')inst(floorGeo,fm2,fl2,G[l],([x,z])=>dmy.position.set(x*S+S/2,LY[l],z*S+S/2));
  if(alt.length&&style!=='cave'&&!LV[l].terrain){const am=pbr(SURF[th].alt,2,2,{color:SURF[th].at,metalness:0})||new THREE.MeshStandardMaterial({map:THT[th].a||fmap,roughness:.95});inst(floorGeo,am,alt,G[l],([x,z])=>dmy.position.set(x*S+S/2,LY[l]+.004,z*S+S/2))}
  if(LV[l].sky)skyDome(l);else if(style!=='cave')inst(ceilGeo,CEILM[th],ce.filter(([x,z])=>!zoneAt(l,x,z)),G[l],([x,z])=>dmy.position.set(x*S+S/2,LY[l]+CEIL(l),z*S+S/2));
  for(let z=0;z<rows;z++)for(let x=0;x<cols;x++){
    if(at(l,x,z)==='/'&&at(l,x-1,z)!=='/'){
      let xe=x;while(at(l,xe+1,z)==='/')xe++;const len=(xe-x+1)*S,N=14,sd=len/N;
      for(let i=0;i<N;i++){const h=(i+1)*FH/N,b=new THREE.Mesh(new THREE.BoxGeometry(sd,h,S),fm);b.position.set(x*S+(i+.5)*sd,LY[l]+h/2,z*S+S/2);G[l].add(b)}
    }
    if(at(l,x,z)==='/')for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=at(l,x+dx,z+dz);if(n==='#'||n==='/')continue;
      const b=new THREE.Mesh(new THREE.BoxGeometry(dx?.06:S,FH-H,dz?.06:S),mats[0]);b.position.set(x*S+S/2+dx*S/2,LY[l]+H+(FH-H)/2,z*S+S/2+dz*S/2);G[l].add(b)}
    if(at(l,x,z)==='^')for(const[dx,dz]of[[1,0],[-1,0],[0,1],[0,-1]]){const n=at(l,x+dx,z+dz);if(n==='#'||n==='^')continue;
      const b=new THREE.Mesh(new THREE.BoxGeometry(dx?.06:S,FH-H,dz?.06:S),mats[0]);b.position.set(x*S+S/2+dx*S/2,LY[l]-(FH-H)/2,z*S+S/2+dz*S/2);G[l].add(b)}
  }
}

/* ---------- light fixtures (pool of real lights follows the player) ---------- */
const haloT=(()=>{const[c,g]=mk(128,128),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.25,'rgba(255,255,255,.35)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);return tex(c)})();
const beamT=(()=>{const[c,g]=mk(16,128),gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,16,128);return tex(c)})();
const beamGeo=new THREE.CylinderGeometry(.5,1.9,H-.1,24,1,true);
const mCrysL=new THREE.MeshStandardMaterial(),lights=[],lr=rng(9),fixGeo=new THREE.BoxGeometry(1.7,.07,.42),housing=new THREE.MeshStandardMaterial({color:0x2a2d26,roughness:.7,metalness:.4}),mMetalW=new THREE.MeshStandardMaterial({color:0xcfd0c8,roughness:.5,metalness:.4}),mBrass=new THREE.MeshStandardMaterial({color:0x8a6a2a,roughness:.35,metalness:.8}),mCord=new THREE.MeshStandardMaterial({color:0x080808,roughness:1}),mCageM=new THREE.MeshStandardMaterial({color:0x3a2412,roughness:.8,metalness:.4});
// where a lamp's light comes from: on top of a post, under a street lamp's head, or just under the ceiling
// ---- cave rock: a smooth distance field round the open cells, turned into a mesh with surface nets ----
// open air is where the field is positive. h = how far into the open you are (m), the ceiling rises with h so wide caverns get tall domes
function caveField(l){const V=.5,NX=Math.ceil(cols*S/V)+1,NZ=Math.ceil(rows*S/V)+1,open=new Float32Array(NX*NZ);
  for(let k=0;k<NZ;k++)for(let i=0;i<NX;i++){const x=i*V,z=k*V;open[k*NX+i]=walk(l,Math.floor(x/S),Math.floor(z/S))&&x<cols*S&&z<rows*S?1:0}
  // signed distance in the ground plan (two chamfer passes from both sides)
  const big=1e4,dIn=new Float32Array(NX*NZ),dOut=new Float32Array(NX*NZ);
  for(let j=0;j<NX*NZ;j++){dIn[j]=open[j]?big:0;dOut[j]=open[j]?0:big}
  const pass=d=>{const a=V,b=V*1.4142;for(let k=0;k<NZ;k++)for(let i=0;i<NX;i++){const j=k*NX+i;let m=d[j];if(i>0)m=Math.min(m,d[j-1]+a);if(k>0){m=Math.min(m,d[j-NX]+a);if(i>0)m=Math.min(m,d[j-NX-1]+b);if(i<NX-1)m=Math.min(m,d[j-NX+1]+b)}d[j]=m}
    for(let k=NZ-1;k>=0;k--)for(let i=NX-1;i>=0;i--){const j=k*NX+i;let m=d[j];if(i<NX-1)m=Math.min(m,d[j+1]+a);if(k<NZ-1){m=Math.min(m,d[j+NX]+a);if(i<NX-1)m=Math.min(m,d[j+NX+1]+b);if(i>0)m=Math.min(m,d[j+NX-1]+b)}d[j]=m}};
  pass(dIn);pass(dOut);const h=new Float32Array(NX*NZ);for(let j=0;j<NX*NZ;j++)h[j]=open[j]?dIn[j]-V*.5:-(dOut[j]-V*.5);
  const hAt=(x,z)=>{const fi=Math.max(0,Math.min(NX-1.001,x/V)),fk=Math.max(0,Math.min(NZ-1.001,z/V)),i=fi|0,k=fk|0,u=fi-i,w=fk-k,j=k*NX+i;
    return(h[j]*(1-u)+h[j+1]*u)*(1-w)+(h[j+NX]*(1-u)+h[j+NX+1]*u)*w};
  const ceil=(x,z)=>3.0+Math.min(Math.max(hAt(x,z),0),6)*.72;
  return{hAt,ceil}}
// smooth 3D value noise
function vnoise(x,y,z){const ix=Math.floor(x),iy=Math.floor(y),iz=Math.floor(z),fx=x-ix,fy=y-iy,fz=z-iz,s=t=>t*t*(3-2*t),ux=s(fx),uy=s(fy),uz=s(fz);
  const hs=(a,b,c)=>{let n=a*374761393+b*668265263+c*2147483647;n=(n^(n>>>13))*1274126177;return((n^(n>>>16))&1023)/511.5-1};
  const L=(a,b,t)=>a+(b-a)*t;
  return L(L(L(hs(ix,iy,iz),hs(ix+1,iy,iz),ux),L(hs(ix,iy+1,iz),hs(ix+1,iy+1,iz),ux),uy),L(L(hs(ix,iy,iz+1),hs(ix+1,iy,iz+1),ux),L(hs(ix,iy+1,iz+1),hs(ix+1,iy+1,iz+1),ux),uy),uz)}
const smin=(a,b,k)=>{const q=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-q*q*k*.25};
function caveMesh(l,CF){const V=.55,Y0=-.6,NX=Math.ceil(cols*S/V)+2,NY=Math.ceil(9.2/V)+1,NZ=Math.ceil(rows*S/V)+2,F=new Float32Array(NX*NY*NZ),ix=(i,j,k)=>(k*NY+j)*NX+i;
  for(let k=0;k<NZ;k++)for(let i=0;i<NX;i++){const x=i*V-V,z=k*V-V,hh=CF.hAt(x,z),cc=CF.ceil(x,z);
    for(let j=0;j<NY;j++){const y=Y0+j*V;let f=smin(hh,cc-y,1.6);
      const n=vnoise(x*.33,y*.4,z*.33)*.55+vnoise(x*.9,y*.9,z*.9)*.2,wy=Math.min(1,Math.max(0,(y-.25)/.8));f+=n*wy;
      const fl=y+.04+.07*(vnoise(x*.6,0,z*.6)*.5+.5);f=smin(f,fl,.5);F[ix(i,j,k)]=f}}
  // surface nets: one vertex per cell the surface crosses, one quad per crossed grid edge
  const vid=new Int32Array(NX*NY*NZ).fill(-1),P=[],N=[];
  for(let k=0;k<NZ-1;k++)for(let j=0;j<NY-1;j++)for(let i=0;i<NX-1;i++){let mask=0,c=0;const v=[];
    for(let q=0;q<8;q++){const a=F[ix(i+(q&1),j+(q>>1&1),k+(q>>2&1))];v.push(a);if(a>0)mask|=1<<q}
    if(mask===0||mask===255)continue;let sx=0,sy=0,sz=0;
    for(const[a,b]of[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]){if((v[a]>0)===(v[b]>0))continue;const t=v[a]/(v[a]-v[b]);
      sx+=((a&1)+((b&1)-(a&1))*t);sy+=((a>>1&1)+((b>>1&1)-(a>>1&1))*t);sz+=((a>>2&1)+((b>>2&1)-(a>>2&1))*t);c++}
    vid[ix(i,j,k)]=P.length/3;P.push((i+sx/c)*V-V,Y0+(j+sy/c)*V,(k+sz/c)*V-V);
    // the normal points into the air (up the field)
    const gx=(v[1]+v[3]+v[5]+v[7])-(v[0]+v[2]+v[4]+v[6]),gy=(v[2]+v[3]+v[6]+v[7])-(v[0]+v[1]+v[4]+v[5]),gz=(v[4]+v[5]+v[6]+v[7])-(v[0]+v[1]+v[2]+v[3]),gl=Math.hypot(gx,gy,gz)||1;N.push(gx/gl,gy/gl,gz/gl)}
  const CH=32,ncx=Math.ceil(NX/CH),ncz=Math.ceil(NZ/CH),chunks=[...Array(ncx*ncz)].map(()=>[]);
  const quad=(a,b,c,d,flip,ci)=>{if(a<0||b<0||c<0||d<0)return;const L=chunks[ci];if(flip)L.push(a,c,b,a,d,c);else L.push(a,b,c,a,c,d)};
  for(let k=1;k<NZ-1;k++)for(let j=1;j<NY-1;j++)for(let i=1;i<NX-1;i++){const f0=F[ix(i,j,k)]>0,ci=Math.floor(k/CH)*ncx+Math.floor(i/CH);
    if(i<NX-1&&f0!==(F[ix(i+1,j,k)]>0))quad(vid[ix(i,j-1,k-1)],vid[ix(i,j,k-1)],vid[ix(i,j,k)],vid[ix(i,j-1,k)],f0,ci);
    if(j<NY-1&&f0!==(F[ix(i,j+1,k)]>0))quad(vid[ix(i-1,j,k-1)],vid[ix(i-1,j,k)],vid[ix(i,j,k)],vid[ix(i,j,k-1)],f0,ci);
    if(k<NZ-1&&f0!==(F[ix(i,j,k+1)]>0))quad(vid[ix(i-1,j-1,k)],vid[ix(i,j-1,k)],vid[ix(i,j,k)],vid[ix(i-1,j,k)],f0,ci)}
  return{P,N,chunks}}

// rock that takes its texture from world position (no seams on a blobby shape): walls and ceiling from one texture, the floor from another
function triMat(side,top,tint){const m=new THREE.MeshStandardMaterial({map:side,roughness:.95,color:tint||0xffffff});m.userData.top={value:top};
  m.onBeforeCompile=sh=>{sh.uniforms.tTop=m.userData.top;
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;').replace('#include <begin_vertex>','#include <begin_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;vWN=normalize(mat3(modelMatrix)*objectNormal);');
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vWP;varying vec3 vWN;uniform sampler2D tTop;').replace('#include <map_fragment>',
      'vec3 bw=pow(abs(vWN),vec3(4.));bw/=dot(bw,vec3(1.));vec2 sc=vec2(.33);vec4 cx=texture2D(map,vWP.zy*sc.x),cz=texture2D(map,vWP.xy*sc.x);vec4 cy=vWN.y>.0?texture2D(tTop,vWP.xz*.42):texture2D(map,vWP.xz*sc.x);vec4 texelColor=mapTexelToLinear(cx*bw.x+cy*bw.y+cz*bw.z);diffuseColor*=texelColor;')};
  return m}
// the cave mesh is built the first time anyone goes into the caves (a few seconds of work on a Quest), in chunks so only the rock in view is drawn
const CAVEB={};
function ensureCave(l){if(CAVEB[l]||!CAVEF[l])return;CAVEB[l]=true;const th=themeOf(l),t0=performance.now();
  const side=(ASSETS.tex[SURF[th].wall]&&pbr(SURF[th].wall,1,1).map)||THT[th].w,top=(ASSETS.tex[SURF[th].floor]&&pbr(SURF[th].floor,1,1).map)||THT[th].f,mat=triMat(side,top,0xb0a498);
  for(const tx of[side,top]){if(!TEXK.has(tx))TEXK.set(tx,new Set());TEXK.get(tx).add(LV[l].m)}
  const M=caveMesh(l,CAVEF[l]);let tris=0;
  for(const c of M.chunks){if(!c.length)continue;const n=c.length,pos=new Float32Array(n*3),nor=new Float32Array(n*3);
    for(let i=0;i<n;i++){const v=c[i]*3;pos[i*3]=M.P[v];pos[i*3+1]=M.P[v+1]+LY[l];pos[i*3+2]=M.P[v+2];nor[i*3]=M.N[v];nor[i*3+1]=M.N[v+1];nor[i*3+2]=M.N[v+2]}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(n*2),2));g.computeBoundingSphere();
    const m=new THREE.Mesh(g,mat);m.receiveShadow=true;m.userData.dyn=true;G[l].add(m);tris+=n/3}
  console.log('caves built:',Math.round(tris),'triangles in',Math.round(performance.now()-t0),'ms')}
const LAMPCOL=[];
const mPostW=new THREE.MeshStandardMaterial({color:0x3a2a1c,roughness:.85}),mLampM=new THREE.MeshStandardMaterial({color:0x30343a,roughness:.5,metalness:.7});
function lightY(l,x,z){const f=THL(l).fix;return f==='post'?floorY(l,x,z)+2.4:f==='street'?LY[l]+5.1:f==='lantern'?LY[l]+ceilAt(l,x,z)-1.15:f==='bay'?LY[l]+ceilAt(l,x,z)-1.3:LY[l]+ceilAt(l,x,z)-.3}
function fixture(l,x,z,lit,keep){
  const g=new THREE.Group();g.position.set(x,LY[l]+ceilAt(l,x,z)-.04,z);g.rotation.y=lr()<.5?0:Math.PI/2;
  const mat=new THREE.MeshStandardMaterial({color:0x223322,emissive:LV[l].light,emissiveIntensity:lit?1.6:0,roughness:.4}),fx=THL(l).fix;
  if(fx==='panel'){g.rotation.y=0;g.add(new THREE.Mesh(new THREE.BoxGeometry(1.22,.03,.62),mat));box(1.3,.04,.7,mMetalW,0,.03,0,g);for(const z of[-.15,.15])box(1.2,.035,.012,mMetalW,0,-.005,z,g)}
  else if(fx==='cage'){g.position.y=LY[l]+H-.3;cyl(.008,.008,.3,mCord,0,.15,0,g,6);const b=new THREE.Mesh(new THREE.SphereGeometry(.07,14,10),mat);g.add(b);
    for(let i=0;i<4;i++){const w=box(.008,.2,.008,mCageM,Math.cos(i*1.57)*.09,0,Math.sin(i*1.57)*.09,g)}const ring=new THREE.Mesh(new THREE.TorusGeometry(.09,.006,6,16),mCageM);ring.rotation.x=Math.PI/2;g.add(ring)}
  else if(fx==='post'){g.position.y=floorY(l,x,z);cyl(.07,.09,2.9,mPostW,0,1.45,0,g,8);box(.5,.06,.06,mPostW,.2,2.75,0,g);cyl(.004,.004,.2,mCord,.4,2.62,0,g,4);
    box(.2,.26,.2,mLampM,.4,2.4,0,g);const gl=new THREE.Mesh(new THREE.BoxGeometry(.15,.2,.15),mat);gl.position.set(.4,2.4,0);g.add(gl);cyl(.14,.02,.08,mLampM,.4,2.57,0,g,8)}
  else if(fx==='street'){g.position.y=LY[l];cyl(.07,.12,5.4,mLampM,0,2.7,1.05,g,10);cyl(.16,.2,.4,mLampM,0,.2,1.05,g,10);box(.08,.08,1.2,mLampM,0,5.3,.5,g);
    box(.34,.12,.6,mLampM,0,5.24,0,g);const gl=new THREE.Mesh(new THREE.BoxGeometry(.28,.04,.5),mat);gl.position.set(0,5.17,0);g.add(gl);g.rotation.y=lr()*6.28}
  else if(fx==='lantern'){g.position.y=LY[l]+ceilAt(l,x,z)-1.15;cyl(.006,.006,1.15,mCord,0,.62,0,g,4);cyl(.09,.11,.04,mLampM,0,.15,0,g,10);const b=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.2,10),mat);g.add(b);cyl(.1,.1,.03,mLampM,0,-.12,0,g,10);
    for(let i=0;i<4;i++)box(.012,.24,.012,mLampM,Math.cos(i*1.57)*.085,0,Math.sin(i*1.57)*.085,g)}
  else if(fx==='bay'){g.position.y=LY[l]+ceilAt(l,x,z)-1;cyl(.01,.01,.95,mCord,0,.5,0,g,4);cyl(.12,.5,.36,mMetalW,0,0,0,g,20,true).material.side=THREE.DoubleSide;const b=new THREE.Mesh(new THREE.CircleGeometry(.42,20),mat);b.rotation.x=Math.PI/2;b.position.y=-.17;g.add(b)}
  else if(fx==='pendant'){g.position.y=LY[l]+H-.75;cyl(.006,.006,.75,mCord,0,.38,0,g,6);cyl(.05,.33,.28,mBrass,0,-.02,0,g,24,true).material.side=THREE.DoubleSide;cyl(.05,.05,.06,mBrass,0,.14,0,g,12);
    const b=new THREE.Mesh(new THREE.SphereGeometry(.08,14,10),mat);b.position.y=-.1;g.add(b)}
  else{g.add(new THREE.Mesh(fixGeo,mat));const h=new THREE.Mesh(new THREE.BoxGeometry(1.8,.05,.5),housing);h.position.y=.04;g.add(h)}
  if(!lit&&fx==='tube'&&lr()<.4){g.rotation.z=.35;g.position.y-=.25}
  const lowFx=fx==='post'||fx==='street'||fx==='lantern'||fx==='bay';
  if(fx==='post'||fx==='street'){g.updateMatrixWorld(true);const pp=new THREE.Vector3(fx==='post'?0:0,0,fx==='post'?0:1.05).applyMatrix4(g.matrixWorld);LAMPCOL.push({l,h:3,x0:pp.x-.15,x1:pp.x+.15,z0:pp.z-.15,z1:pp.z+.15})}
  if(lit&&(tallL(l)||lowFx)){const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:LV[l].light,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.6}));halo.scale.set(2.2,1.1,1);halo.position.set(x,lightY(l,x,z)+.1,z);if(lowFx)halo.scale.set(1.6,1.6,1);G[l].add(halo);mat.userData.fx=[halo,null]}
  else if(lit){const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:LV[l].light,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.6}));halo.scale.set(2.2,1.1,1);halo.position.set(x,LY[l]+CEIL(l)-.16,z);G[l].add(halo);
    const beam=new THREE.Mesh(beamGeo,new THREE.MeshBasicMaterial({map:beamT,color:LV[l].light,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.07,side:THREE.DoubleSide}));beam.position.set(x,LY[l]+CEIL(l)/2-.05,z);if(l===SANDBOX_L)beam.scale.y=CEIL(l)/H;G[l].add(beam);mat.userData.fx=[halo,beam]}
  G[l].add(g);return mat;
}
for(let l=0;l<NL;l++)for(let z=0;z<rows;z++)for(let x=0;x<cols;x++){
  const ch=at(l,x,z),cx=x*S+S/2,cz=z*S+S/2;
  if(ch==='L')lights.push({l,x:cx,y:lightY(l,cx,cz),z:cz,fix:fixture(l,cx,cz,true,true),base:THL(l).lb,v:1,cd:2+lr()*8,burst:0,dead:0,broken:lr()<THL(l).brk,ph:lr()*9});
  else if(ch==='v')lights.push({l,x:cx,y:LY[l]+.8,z:cz,fix:mCrysL,base:3.2,v:1,cd:1e9,burst:0,dead:0,broken:false,ph:lr()*9,col:0x3ad0ff});
  else if(ch!=='#'&&ch!=='/'&&ch!=='^'&&themeOf(l)!==3&&themeOf(l)<5&&lr()<(themeOf(l)===1?.16:.09))fixture(l,cx,cz,false);
}
const POOL=[];for(let i=0;i<(QUALITY.high?8:5);i++){const p=new THREE.PointLight(0xb4f5c0,0,12,2);scene.add(p);POOL.push({p,f:null})}
let poolT=0;
function assignPool(){
  const pl=levelOf(pos.y),k=L=>Math.hypot(L.x-pos.x,L.z-pos.z)+Math.abs(L.l-pl)*40;
  const c=lights.slice().sort((a,b)=>k(a)-k(b));
  POOL.forEach((s,i)=>{const f=c[i];s.f=f;if(f){s.p.position.set(f.x,f.y,f.z);s.p.color.setHex(f.col||LV[f.l].light)}});
}

/* ---------- props ---------- */
const colliders=[...LAMPCOL],pr=rng(41),LABDOORC=[];
if(LABD)for(const c of LABD.cols){const b={l:LOBBY_L,x0:LOX+c[0],x1:LOX+c[1],z0:LOZ-c[3],z1:LOZ-c[2],y:c[4],h:c[5],n:c[6]};colliders.push(b);if(/^SlideDoor/.test(c[6]))LABDOORC.push(b)}
const SPH0=new THREE.SphereGeometry(1,24,16);
const lt=tex(lockerTex());
const mMetal=new THREE.MeshStandardMaterial({color:0x50564c,metalness:.7,roughness:.55});
const mRust=pbr('rusty_metal_02',1,1,{metalness:.4})||new THREE.MeshStandardMaterial({map:tex(rustTex()),metalness:.35,roughness:.9});
const mLocker=pbr('green_metal_rust',1,2,{metalness:.35})||new THREE.MeshStandardMaterial({map:lt,bumpMap:lt,bumpScale:.03,metalness:.45,roughness:.78});
const mSteel=pbr('metal_plate',1,1,{color:0xc8ccc8,metalness:.7})||new THREE.MeshStandardMaterial({map:lt,color:0xc4cccc,metalness:.6,roughness:.5});
const mPaint=new THREE.MeshStandardMaterial({color:0x3a4834,roughness:.8,metalness:.25});
const mMatt=new THREE.MeshStandardMaterial({map:tex(mattTex()),roughness:.95});
const mSheet=new THREE.MeshStandardMaterial({color:0x5f5b49,roughness:1});
const mGlass=new THREE.MeshStandardMaterial({color:0x7aa866,emissive:0x0c2a08,transparent:true,opacity:.4,roughness:.08,metalness:.1,depthWrite:false});
const mFluid=new THREE.MeshStandardMaterial({color:0x34501a,emissive:0x2a5a0a,emissiveIntensity:.9,roughness:.3});
const mTank=new THREE.MeshStandardMaterial({color:0x9ab8a0,transparent:true,opacity:.2,roughness:.05,metalness:.2,depthWrite:false,side:THREE.DoubleSide});
const mMurk=new THREE.MeshStandardMaterial({color:0x2a3e16,emissive:0x16320a,emissiveIntensity:.7,transparent:true,opacity:.82,roughness:.2,depthWrite:false});
const mFlesh=new THREE.MeshStandardMaterial({color:0x4d4032,roughness:.55});
const mDark=new THREE.MeshStandardMaterial({color:0x040404,roughness:1});
const mPlastic=new THREE.MeshStandardMaterial({color:0x3b4842,roughness:.75});
const mLeather=new THREE.MeshStandardMaterial({color:0x241a12,roughness:.8});
const mTile=new THREE.MeshStandardMaterial({map:ct,roughness:1});
const mConc=new THREE.MeshStandardMaterial({color:0x4a4a42,roughness:1});
const mWire=new THREE.MeshStandardMaterial({map:tex(wireTex(),2,2),transparent:true,alphaTest:.4,side:THREE.DoubleSide,metalness:.4,roughness:.7});
const mPool=new THREE.MeshStandardMaterial({color:0x1c0302,roughness:.12,metalness:.2,transparent:true,opacity:.9,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2});
const mWood=new THREE.MeshStandardMaterial({color:0x4a3524,roughness:.82}),mWater=new THREE.MeshStandardMaterial({color:0x2a3418,roughness:.05,metalness:.3,transparent:true,opacity:.8,depthWrite:false});
const M_=(c,r=.8,m=0,e)=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:r,metalness:m},e||{}));
const mFormica=M_(0xb8c2c4,.5),mCarton=M_(0xf0f0e8,.7),mFood=M_(0x7a4a22,.6),TRAYM=[M_(0xc8601e,.5),M_(0x2a7a7a,.5),M_(0xc8b890,.5)],FOODM=[M_(0xc8a040,.5),M_(0x6a8a2a,.6),M_(0x8a3a1a,.5)];
const mSteelB=M_(0x9aa0a0,.35,.7),mGlassC=M_(0xc8e0e8,.05,.1,{transparent:true,opacity:.25,depthWrite:false}),mVendR=M_(0x9a1e1e,.45,.3),mVendB=M_(0x1e3a8a,.45,.3),mVendGlow=M_(0x222a2a,.1,0,{emissive:0x9ad0ff,emissiveIntensity:.35,transparent:true,opacity:.55,depthWrite:false});
const CANM=[M_(0xc81e1e,.3,.6),M_(0x1e6ac8,.3,.6),M_(0xe0c020,.3,.6),M_(0x2a9a3a,.3,.6)],mPipe=M_(0x3a443a,.5,.6),mRed=M_(0x8a1a12,.5,.3),mConcP=M_(0x5a5a50,1),mRedP=M_(0xc81e1e,.4);
const mSofa=M_(0x6a2a24,.85),mSofaC=M_(0x7e3a30,.9),mWoodD=M_(0x3a2416,.6),mPot=M_(0xa65a36,.8),mSoil=M_(0x2a1a10,1),mLeaf=M_(0x2e6a2a,.7,0,{side:THREE.DoubleSide}),mMug=M_(0xe8e4d8,.4);
const mRug=new THREE.MeshStandardMaterial({map:tex(carpetTex(),2,2),color:0x6a8a9a,roughness:1,polygonOffset:true,polygonOffsetFactor:-1});
const mChalk=[0,1,2].map(i=>{const r=rng(91+i),[c,g]=mk(512,192);g.fillStyle='#1e3a2a';g.fillRect(0,0,512,192);speck(g,r,3000,0,0,512,192,v=>`rgba(255,255,255,${v*.05})`,3);
  for(let k=0;k<6;k++){g.strokeStyle='rgba(230,230,220,.08)';g.lineWidth=20;g.beginPath();g.moveTo(r()*512,r()*192);g.lineTo(r()*512,r()*192);g.stroke()}
  g.fillStyle='rgba(235,235,225,.85)';g.font='30px "Rock Salt", cursive';const T=[['2 + 2 = ?','HOMEWORK  p. 42'],['NO RUNNING','in the halls'],['x² + 5x = 0','test on FRIDAY']][i];
  g.fillText(T[0],30,70);g.font='24px "Rock Salt", cursive';g.fillText(T[1],60,140);if(i===1){g.fillStyle='rgba(200,40,30,.7)';g.fillText('it hears you',300,170)}
  return new THREE.MeshStandardMaterial({map:tex(c),roughness:.95})});
const mArcade=(()=>{const[c,g]=mk(256,192);g.fillStyle='#050510';g.fillRect(0,0,256,192);g.fillStyle='#ff3a2a';g.font='bold 40px monospace';g.textAlign='center';g.fillText('HUSH',128,60);
  g.fillStyle='#8a5a32';g.beginPath();g.arc(128,118,22,0,7);g.fill();g.fillStyle='#e9c3a0';g.beginPath();g.arc(128,122,13,0,7);g.fill();g.fillStyle='#000';g.fillRect(120,116,5,5);g.fillRect(131,116,5,5);
  g.fillStyle='#ffe24a';g.font='16px monospace';g.fillText('INSERT COIN',128,176);return new THREE.MeshBasicMaterial({map:tex(c),toneMapped:false})})();
const mArcR=M_(0x2a1a6a,.5),mArcB=M_(0x6a1a3a,.5),leafGeo=new THREE.PlaneGeometry(.16,.62);leafGeo.translate(0,.31,0);
const BOOKM=[0x5a2420,0x24384a,0x3a4a26,0x6a5a3a].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.85}));
const mSmear=new THREE.MeshStandardMaterial({map:tex(smearTex()),transparent:true,depthWrite:false,roughness:.3,polygonOffset:true,polygonOffsetFactor:-2});
function box(w,h,d,m,x,y,z,p){const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);b.position.set(x,y,z);p.add(b);return b}
function cyl(rt,rb,h,m,x,y,z,p,seg=24,open=false){const c=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,seg,1,open),m);c.position.set(x,y,z);p.add(c);return c}
function blob(sx,sy,sz,m,x,y,z,p){const s=new THREE.Mesh(SPH0,m);s.scale.set(sx,sy,sz);s.position.set(x,y,z);p.add(s);return s}
function pool(r,x,z,p){const c=new THREE.Mesh(new THREE.CircleGeometry(r,20),mPool);c.rotation.x=-Math.PI/2;c.scale.y=.7+pr()*.6;c.position.set(x,.012,z);p.add(c)}
function legs(p,w,d,h,m){for(const sx of[-1,1])for(const sz of[-1,1])box(.05,h,.05,m,sx*w/2,h/2,sz*d/2,p)}
function placeAt(l,g,x,z,th,w,d,h=1){
  g.position.set(x,floorY(l,x,z),z);g.rotation.y=th;G[l].add(g);
  if(!w)return;const c=Math.abs(Math.cos(th)),s=Math.abs(Math.sin(th)),hw=c*w/2+s*d/2+.04,hd=s*w/2+c*d/2+.04;
  colliders.push({l,h,x0:x-hw,x1:x+hw,z0:z-hd,z1:z+hd});
}
function place(l,g,cx,cz,w,d,h){placeAt(l,g,cx+(pr()-.5)*.8,cz+(pr()-.5)*.8,(pr()<.5?Math.PI/2:0)+(pr()-.5)*.3+(pr()<.5?Math.PI:0),w,d,h)}
const DIRS=[[1,0],[-1,0],[0,1],[0,-1]];
function wallDir(l,x,z){const ds=DIRS.filter(([dx,dz])=>isWall(l,x+dx,z+dz));return ds.length?ds[pr()*ds.length|0]:null}
function locker(){
  const g=new THREE.Group(),w=1.1,h=2.2,d=.8,t=.04;
  box(w,h,t,mLocker,0,h/2,-d/2+t/2,g);box(t,h,d,mLocker,-w/2+t/2,h/2,0,g);box(t,h,d,mLocker,w/2-t/2,h/2,0,g);
  box(w,t,d,mLocker,0,h-t/2,0,g);box(w,t,d,mRust,0,t/2,0,g);
  const door=new THREE.Group();door.userData.dyn=true;door.position.set(-w/2,0,d/2-t/2);g.add(door);
  box(w,1.22,t,mLocker,w/2,.61,0,door);box(w,.1,t,mLocker,w/2,h-.05,0,door);
  box(.05,.85,t,mLocker,.025,1.7,0,door);box(.05,.85,t,mLocker,w-.025,1.7,0,door);
  for(let y=1.3;y<2.1;y+=.12)box(w-.1,.06,t,mLocker,w/2,y,0,door).rotation.x=-.4;
  box(.04,.2,.05,mRust,w-.12,1.05,.03,door);
  return{g,door,w:w+.05,d:d+.05};
}
const mRockP=pbr('rock_wall_08',1,1,{color:0x8a8078})||M_(0x3a342e,.95);
const mHay=M_(0xb8963e,.95),mCornS=M_(0x4a5a1e,.85),mCornL=M_(0x3e5a1c,.8,0,{side:THREE.DoubleSide}),mSack=M_(0x8a7650,.95),mRag=M_(0x3a3426,.95),mRackB=M_(0x1e4a9a,.5,.4),mRackO=M_(0xd8661e,.5,.3),mCard=M_(0x9a7a4e,.9),mCard2=M_(0x7a6040,.9),
  mPallet=M_(0x8a6a44,.9),mFork=M_(0xd8a81e,.5,.3),mTyre=M_(0x141414,.8),mDump=M_(0x1e4a2e,.6,.4),mHyd=M_(0xb81e14,.5,.3),mBag=M_(0x0a0a0a,.25,.1),mCrate=pbr('raw_plank_wall',1,1,{color:0x9a7a5a})||M_(0x6a4a2a,.9),
  mCont=pbr('container_side',1,1)||M_(0x8a2a1e,.6,.4),mCrys=M_(0x1a6a8a,.1,.2,{emissive:0x2ac8ff,emissiveIntensity:1.1}),mRail=M_(0x3a3a3a,.4,.8),mCone=M_(0xe85a14,.6),
  CARC=[0x6a1a14,0x1a2a4a,0x2a2a2a,0x8a8a80,0x2a3a22,0x6a5a2a].map(c=>M_(c,.3,.6));
const PROPS={
  B(){const g=new THREE.Group();g.userData.dyn=true;legs(g,.9,1.9,.42,mRust);box(1,.08,2.1,mRust,0,.45,0,g);box(.92,.16,1.96,mMatt,0,.57,0,g);
      box(1,.75,.05,mRust,0,.8,-1.05,g);box(1,.45,.05,mRust,0,.65,1.05,g);
      for(const s of[-1,1])box(.04,.04,1.9,mRust,s*.5,.62,0,g);
      if(pr()<.5){const s=box(.95,.04,1.1,mSheet,0,.67,.5,g);s.rotation.z=.08;s.rotation.x=-.05}
      if(pr()<.3)pool(.35,.2,.3,g);
      return{g,h:.8,w:1.05,d:2.15,kind:'bed',wall:1.13,wallP:.75,slide:1.2}},
  G(){const g=new THREE.Group();legs(g,.6,1.7,.8,mMetal);box(.7,.05,1.9,mMetal,0,.85,0,g);
      blob(.3,.14,.88,mSheet,0,.93,0,g);box(.78,.02,1.95,mSheet,0,.89,0,g).rotation.z=.02;
      const toe=new THREE.Mesh(new THREE.BoxGeometry(.12,.08,.08),new THREE.MeshStandardMaterial({color:0x9a917c,roughness:.9}));toe.position.set(.08,.92,.97);g.add(toe);
      if(pr()<.4){const a=blob(.04,.04,.3,mFlesh,.33,.75,-.2,g);a.rotation.set(.9,0,.3)}
      return{g,h:.95,w:.75,d:1.95}},
  T(){const g=new THREE.Group();legs(g,2.4,.95,.86,mMetal);box(2.6,.07,1.1,mPaint,0,.9,0,g);box(2.5,.05,1,mRust,0,.3,0,g);
      const n=4+pr()*4|0;for(let i=0;i<n;i++){const r=.08+pr()*.08,h=.22+pr()*.2,x=-1.1+pr()*2.2,z=-.35+pr()*.7;
        const jar=new THREE.Group();jar.position.set(x,.935,z);
        cyl(r,r,h,mGlass,0,h/2,0,jar,14);const fh=h*(.4+pr()*.5);cyl(r*.9,r*.9,fh,mFluid,0,fh/2+.005,0,jar,14);
        if(pr()<.5)blob(r*.5,r*.5,r*.5,mFlesh,0,h*.3,0,jar);
        if(pr()<.2){jar.rotation.z=Math.PI/2;jar.position.y+=r}
        g.add(jar)}
      for(let i=0;i<5;i++){const p=box(.21,.005,.29,mSheet,-1+pr()*2,.94,-.3+pr()*.6,g);p.rotation.y=pr()*3}
      return{g,h:.95,w:2.65,d:1.15}},
  M(){const g=new THREE.Group(),w=3.3,h=2.15,d=.9;box(w,h,d,mSteel,0,h/2,0,g);box(w+.1,.1,d+.1,mRust,0,h+.05,0,g);
      for(let r=0;r<3;r++)for(let c=0;c<3;c++){const x=(c-1)*1.08,y=.42+r*.66;
        if(pr()<.2){box(.94,.58,.02,mDark,x,y,d/2+.005,g);box(.86,.05,1.7,mSteel,x,y-.22,d/2+.85,g);box(.94,.58,.04,mSteel,x,y,d/2+1.7,g);
          if(pr()<.75)blob(.26,.12,.78,mSheet,x,y-.1,d/2+.82,g)}
        else{box(.94,.58,.03,mSteel,x,y,d/2+.015,g);box(.24,.04,.05,mRust,x,y+.17,d/2+.05,g);box(.14,.08,.01,mSheet,x-.3,y+.17,d/2+.035,g)}}
      return{g,h:2.2,w:w+.05,d:d+.05,wall:.48,slide:.6}},
  A(){const g=new THREE.Group();cyl(.18,.28,.82,mSteel,0,.41,0,g,20);box(.85,.06,2.2,mSteel,0,.85,0,g);
      for(const s of[-1,1])box(.04,.08,2.2,mSteel,s*.42,.9,0,g);box(.85,.08,.04,mSteel,0,.9,1.1,g);box(.85,.08,.04,mSteel,0,.9,-1.1,g);
      cyl(.05,.05,.01,mDark,0,.885,1,g,12);
      if(pr()<.7){blob(.27,.14,.84,mSheet,0,.97,-.05,g);box(.8,.02,2,mSheet,0,.9,0,g);if(pr()<.5){const a=blob(.045,.045,.32,mFlesh,.36,.9,.3,g);a.rotation.set(.3,0,.9)}}
      pool(.4+pr()*.3,(pr()-.5)*.6,.9,g);
      const tt=new THREE.Group();tt.position.set(.85,0,-.6);g.add(tt);cyl(.02,.02,.95,mSteel,0,.475,0,tt,8);box(.5,.03,.35,mSteel,0,.95,0,tt);
      for(let i=0;i<4;i++)box(.015,.01,.2,mMetal,-.15+i*.1,.97,0,tt);
      return{g,h:.95,w:1.2,d:2.3}},
  P(){const g=new THREE.Group();cyl(.75,.75,2.6,mRust,0,1.3,0,g,32);
      for(const y of[.35,1.3,2.25]){const r=new THREE.Mesh(new THREE.TorusGeometry(.77,.045,8,40),mMetal);r.rotation.x=Math.PI/2;r.position.y=y;g.add(r)}
      const top=new THREE.Mesh(new THREE.SphereGeometry(.75,32,12,0,Math.PI*2,0,Math.PI/2),mRust);top.position.y=2.6;g.add(top);
      const p=cyl(.1,.1,2.2,mRust,1.1,2.75,0,g,14);p.rotation.z=Math.PI/2;cyl(.1,.1,.5,mRust,0,3.0,0,g,14);
      const gg=cyl(.12,.12,.06,mSteel,0,1.6,.77,g,16);gg.rotation.x=Math.PI/2;const gf=cyl(.1,.1,.01,mSheet,0,1.6,.8,g,16);gf.rotation.x=Math.PI/2;
      box(.3,.3,.2,mRust,0,.4,.8,g);
      return{g,h:2.9,w:1.6,d:1.6}},
  K(){const g=new THREE.Group(),broken=pr()<.3;cyl(.62,.66,.3,mSteel,0,.15,0,g,28);
      if(!broken){cyl(.62,.62,.25,mSteel,0,2.45,0,g,28);cyl(.55,.55,2.05,mTank,0,1.35,0,g,28,true);cyl(.52,.52,1.85,mMurk,0,1.24,0,g,28);
        const sp=new THREE.Group();sp.position.set(0,1.2,0);sp.rotation.set(pr()*.5,pr()*6,pr()*.5);g.add(sp);
        blob(.2,.28,.17,mFlesh,0,0,0,sp);blob(.12,.14,.12,mFlesh,0,.34,.06,sp);
        for(const s of[-1,1]){const a=blob(.04,.25,.04,mFlesh,s*.18,-.05,.08,sp);a.rotation.z=s*.6;const b=blob(.05,.22,.05,mFlesh,s*.08,-.38,.06,sp);b.rotation.x=.8}
        for(let i=0;i<3;i++)cyl(.025,.025,.55,mDark,(i-1)*.2,2.85,0,g,8)}
      else{cyl(.55,.55,.7,mTank,0,.65,0,g,28,true);for(let i=0;i<6;i++){const a=i/6*6.28+pr()*.5,sh=box(.25,.18+pr()*.3,.01,mTank,Math.cos(a)*.55,1.05,Math.sin(a)*.55,g);sh.rotation.y=-a+Math.PI/2;sh.rotation.z=(pr()-.5)*.6}
        const pd=new THREE.Mesh(new THREE.CircleGeometry(1.1,24),mMurk);pd.rotation.x=-Math.PI/2;pd.position.y=.012;g.add(pd);
        blob(.22,.12,.35,mFlesh,.7,.12,.3,g);blob(.1,.08,.1,mFlesh,.85,.1,.62,g);
        for(let i=0;i<5;i++){const s=box(.1+pr()*.15,.01,.06+pr()*.1,mTank,(pr()-.5)*2.4,.015,(pr()-.5)*2.4,g);s.rotation.y=pr()*3}}
      return{g,h:2.6,w:1.4,d:1.4}},
  O(){const g=new THREE.Group();cyl(.2,.3,.85,mSteel,0,.42,0,g,20);box(.75,.1,2.1,mPlastic,0,.9,0,g);box(.7,.08,.45,mPlastic,0,.97,-.85,g);
      for(const z of[-.35,.25,.75])box(.8,.03,.09,mLeather,0,.96,z,g);
      cyl(.03,.03,.6,mSteel,0,H-.3,0,g,8);cyl(.55,.42,.14,mSteel,0,H-.65,0,g,28);
      const lens=cyl(.42,.42,.01,new THREE.MeshStandardMaterial({color:0x101210,emissive:0x1e2a1c,emissiveIntensity:.5}),0,H-.725,0,g,28);
      pool(.7,.2,.3,g);pool(.4,-.6,-.9,g);
      const tt=new THREE.Group();tt.position.set(-.85,0,.5);g.add(tt);cyl(.02,.02,1,mSteel,0,.5,0,tt,8);box(.55,.03,.4,mSteel,0,1,0,tt);
      for(let i=0;i<5;i++){const k=box(.015,.01,.18,mMetal,-.2+i*.1,1.02,0,tt);k.rotation.y=(pr()-.5)*.6}
      return{g,h:1,w:1,d:2.2}},
  Q(){const g=new THREE.Group(),s=1.1,h=1.15;box(s,.05,s,mRust,0,.025,0,g);box(s,.04,s,mRust,0,h,0,g);
      for(const[x,z,ry]of[[0,-s/2,0],[-s/2,0,Math.PI/2],[s/2,0,Math.PI/2]]){const p=new THREE.Mesh(new THREE.PlaneGeometry(s,h),mWire);p.position.set(x,h/2,z);p.rotation.y=ry;g.add(p)}
      const dr=new THREE.Group();dr.position.set(-s/2,0,s/2);dr.rotation.y=-.4-pr()*1.4;g.add(dr);const dp=new THREE.Mesh(new THREE.PlaneGeometry(s,h),mWire);dp.position.set(s/2,h/2,0);dr.add(dp);
      for(let i=0;i<8;i++){const st=box(.3,.01,.02,new THREE.MeshStandardMaterial({color:0x6a5a30,roughness:1}),(pr()-.5)*.8,.06,(pr()-.5)*.8,g);st.rotation.y=pr()*3}
      if(pr()<.5)pool(.3,0,0,g);
      return{g,h:1.2,w:s+.05,d:s+.05,wall:.6,wallP:.6,slide:1.6}},
  H(){const g=new THREE.Group();for(let i=0;i<3;i++){const c=new THREE.Group();c.position.set((i-1)*.6,0,0);g.add(c);
        box(.5,.05,.45,mPlastic,0,.45,0,c);box(.5,.48,.05,mPlastic,0,.72,-.22,c);legs(c,.42,.38,.45,mMetal);
        if(pr()<.25){c.rotation.x=-Math.PI/2;c.position.set((i-1)*.6,.24,.5)}}
      return{g,h:.9,w:1.9,d:.6,wall:.4,wallP:.7,slide:1.6}},
  W(){const g=new THREE.Group();box(.5,.05,.45,mLeather,0,.5,0,g);box(.5,.5,.04,mLeather,0,.8,-.22,g);
      for(const s of[-1,1]){const w=new THREE.Mesh(new THREE.TorusGeometry(.3,.025,8,28),mMetal);w.rotation.y=Math.PI/2;w.position.set(s*.29,.32,-.05);g.add(w);
        const f=new THREE.Mesh(new THREE.TorusGeometry(.07,.02,6,14),mMetal);f.rotation.y=Math.PI/2;f.position.set(s*.2,.08,.32);g.add(f);box(.03,.03,.45,mMetal,s*.26,.68,0,g)}
      box(.4,.02,.15,mMetal,0,.12,.38,g);
      return{g,h:.9,w:.8,d:.9}},
  D(){const g=new THREE.Group();for(const sx of[-.55,.55]){const d=new THREE.Group();d.position.x=sx;g.add(d);box(.9,.04,.6,mWood,0,.74,0,d);box(.86,.25,.03,mWood,0,.6,-.28,d);legs(d,.8,.5,.72,mMetal);
        const c=new THREE.Group();c.position.set(0,0,.55);d.add(c);box(.42,.04,.4,mWood,0,.44,0,c);box(.42,.34,.03,mWood,0,.66,.2,c);legs(c,.36,.34,.43,mMetal);
        if(pr()<.25){c.rotation.z=Math.PI/2;c.position.set(.25,.21,.6)}}
      if(pr()<.5){const b=box(.3,.03,.22,mSheet,(pr()-.5)*.8,.775,0,g);b.rotation.y=pr()*3}
      return{g,h:.8,w:2.1,d:1.6}},
  E(){const g=new THREE.Group(),w=1.8,h=2.1,d=.4;box(w,h,.03,mWood,0,h/2,-d/2,g);for(const sx of[-1,1])box(.04,h,d,mWood,sx*w/2,h/2,0,g);
      for(let i=0;i<5;i++){const y=.05+i*.5;box(w,.035,d,mWood,0,y,0,g);if(i<4){let x=-w/2+.06;while(x<w/2-.12){const bw=.04+pr()*.05,bh=.22+pr()*.18;if(pr()<.82){const b=box(bw,bh,.24+pr()*.08,BOOKM[pr()*4|0],x+bw/2,y+.02+bh/2,0,g);if(pr()<.08)b.rotation.z=.3}x+=bw+.006}}}
      if(pr()<.4)for(let i=0;i<4;i++){const b=box(.05,.2,.15,BOOKM[i],(pr()-.5)*1.4,.03,.45+pr()*.4,g);b.rotation.set(Math.PI/2,pr()*3,0)}
      return{g,h:2.1,w:w+.05,d:d+.05,wall:.25,wallP:.95,slide:1.2}},
  F(){const g=new THREE.Group();box(2.6,.05,.8,mFormica,0,.74,0,g);box(2.6,.02,.82,mMetalW,0,.715,0,g);
      for(const sx of[-1,1]){cyl(.04,.04,.7,mMetalW,sx,.36,0,g,10);box(.08,.03,1.9,mMetalW,sx,.03,0,g)}
      for(const sz of[-1,1]){box(2.5,.05,.32,mFormica,0,.44,sz*.75,g);for(const sx of[-1,1])box(.06,.42,.06,mMetalW,sx,.22,sz*.75,g)}
      const n=2+pr()*4|0;for(let i=0;i<n;i++){const tx=(pr()-.5)*2.1,tz=(pr()-.5)*.4,tr=box(.42,.025,.3,TRAYM[pr()*3|0],tx,.777,tz,g);tr.rotation.y=(pr()-.5)*.6;
        if(pr()<.7)box(.06,.1,.06,mCarton,tx+.12,.84,tz,g);if(pr()<.6)blob(.07,.025,.07,mFood,tx-.08,.8,tz,g)}
      return{g,h:.8,w:2.7,d:1.95}},
  U(){const g=new THREE.Group(),w=3.2;box(w,.9,.8,mSteelB,0,.45,0,g);box(w,.04,.84,mMetalW,0,.92,0,g);
      for(let i=0;i<4;i++){box(.6,.06,.5,mDark,-1.2+i*.8,.92,0,g);if(pr()<.8)box(.56,.03,.46,FOODM[i%3],-1.2+i*.8,.935,0,g)}
      const gl=box(w,.4,.02,mGlassC,0,1.32,.28,g);gl.rotation.x=-.35;for(const sx of[-1,1])box(.03,.55,.03,mMetalW,sx*1.55,1.2,.25,g);
      for(const y of[.8,.92])box(w,.03,.03,mMetalW,0,y,.46,g);
      return{g,h:1.4,w:w+.05,d:.95,wall:.5,wallP:1,slide:.6}},
  Y(){const g=new THREE.Group();box(1,1.9,.8,pr()<.5?mVendR:mVendB,0,.95,0,g);box(.66,1.4,.02,mVendGlow,-.1,1.15,.405,g);
      for(let r=0;r<5;r++)for(let k=0;k<4;k++)cyl(.035,.035,.12,CANM[(r+k)%4],-.34+k*.16,.6+r*.26,.34,g,8);
      box(.2,.5,.03,mDark,.36,1.2,.41,g);box(.6,.18,.05,mDark,-.1,.25,.41,g);
      return{g,h:1.9,w:1.05,d:.85,wall:.42,wallP:1,slide:1.4}},
  J(){const g=new THREE.Group();box(3.36,1.36,.04,mWood,0,1.55,-1.1,g);const b=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.2),mChalk[pr()*3|0]);b.position.set(0,1.55,-1.075);g.add(b);box(3.2,.04,.08,mWood,0,.9,-1.04,g);
      box(1.5,.05,.75,mWood,0,.76,0,g);box(1.46,.7,.04,mWood,0,.4,.34,g);for(const sx of[-1,1])box(.04,.74,.7,mWood,sx*.72,.37,0,g);
      blob(.045,.05,.045,mRedP,.5,.83,.1,g);box(.26,.06,.2,BOOKM[0],-.4,.815,0,g);box(.24,.05,.19,BOOKM[2],-.4,.87,.01,g);
      const ch=new THREE.Group();ch.position.set(0,0,-.6);g.add(ch);box(.45,.04,.42,mWood,0,.46,0,ch);box(.45,.4,.03,mWood,0,.68,-.2,ch);legs(ch,.4,.38,.45,mMetal);
      return{g,h:.8,w:1.55,d:.8,wall:1.15,wallP:1,slide:.4}},
  R(){const g=new THREE.Group();box(2.4,.88,.9,mWood,0,.44,0,g);box(2.5,.05,1,mDark,0,.905,0,g);box(.42,.06,.32,mSteel,.75,.9,0,g);
      const fa=cyl(.015,.015,.35,mSteel,.75,1.1,-.18,g,8);const sp=cyl(.012,.012,.16,mSteel,.75,1.27,-.11,g,8);sp.rotation.x=Math.PI/2;
      for(const x of[-.9,-.3])cyl(.02,.02,.1,mBrass,x,.98,-.35,g,8);
      for(let i=0;i<4;i++){const x=-1+pr()*1.4,z=-.25+pr()*.5,h=.1+pr()*.12;cyl(.04,.05,h,mGlass,x,.93+h/2,z,g,12);cyl(.04,.045,h*.5,CANM[i%4],x,.93+h*.25,z,g,12)}
      for(const sx of[-.7,.7]){cyl(.17,.17,.04,mDark,sx,.68,.8,g,16);cyl(.02,.02,.66,mMetal,sx,.33,.8,g,6)}
      return{g,h:.95,w:2.5,d:1.9}},
  N(){const g=new THREE.Group();for(const[y,r]of[[.35,.13],[1.1,.08],[1.6,.06]]){const p=cyl(r,r,3.9,mPipe,0,y,-.06,g,14);p.rotation.z=Math.PI/2;for(const x of[-1.3,0,1.3]){const f=cyl(r*1.35,r*1.35,.06,mRust,x,y,-.06,g,14);f.rotation.z=Math.PI/2}}
      for(const x of[-1.6,1.6])box(.06,1.8,.2,mRust,x,.9,-.12,g);cyl(.07,.07,1.5,mPipe,1,2.25,-.06,g,10);
      return{g,h:1.7,w:3.9,d:.45,wall:.24,wallP:1,slide:.1}},
  I(){const g=new THREE.Group();box(.9,H,.9,mConcP,0,H/2,0,g);box(1,.3,1,mConcP,0,.15,0,g);box(.95,.08,.95,mRust,0,1.8,0,g);box(1.04,.22,1.04,mConcP,0,H-.11,0,g);
      return{g,h:H,w:1.05,d:1.05}},
  V(){const g=new THREE.Group();cyl(.1,.1,1.6,mPipe,0,.8,-.05,g,14);const st=cyl(.04,.04,.15,mPipe,0,1.2,.03,g,8);st.rotation.x=Math.PI/2;
      const wh=new THREE.Group();wh.position.set(0,1.2,.12);g.add(wh);wh.add(new THREE.Mesh(new THREE.TorusGeometry(.22,.025,8,24),mRed));for(let i=0;i<4;i++)box(.42,.025,.025,mRed,0,0,0,wh).rotation.z=i*Math.PI/4;
      const ga=cyl(.1,.1,.04,mMetalW,.36,1.55,.0,g,16);ga.rotation.x=Math.PI/2;const gf=cyl(.085,.085,.01,mSheet,.36,1.55,.025,g,16);gf.rotation.x=Math.PI/2;
      return{g,h:1.6,w:.8,d:.5,wall:.2,wallP:1,slide:1.4}},
  // fields
  t(){const g=new THREE.Group(),h=8+pr()*4;g.add(treeProp(h,pr));return{g,w:.7,d:.7,h:h}},
  h(){const g=new THREE.Group(),n=2+(pr()*2|0);for(let i=0;i<n;i++){const b=box(1.3,.55,.6,mHay,(i%2)*.15,.28+(i>1?.55:0),i<2?(i-.5)*.62:0,g);b.rotation.y=(pr()-.5)*.2}return{g,w:1.5,d:1.3,h:n>2?1.1:.55}},
  e(){const g=new THREE.Group();for(const x of[-1.8,-.6,.6,1.8])box(.1,1.15,.1,mWoodD,x,.57,0,g);for(const y of[.45,.9])box(3.7,.1,.04,mWoodD,0,y,0,g).rotation.z=(pr()-.5)*.05;return{g,w:3.8,d:.25,h:1.15,fixed:true}},
  b(){const g=new THREE.Group(),n=3+(pr()*3|0);for(let i=0;i<n;i++){const s2=.45+pr()*.4,m=new THREE.Mesh(leafGeo2,mLeafT[i%3]);m.scale.set(s2*1.2,s2,s2*1.2);m.position.set((pr()-.5)*1.4,s2*.6,(pr()-.5)*1.4);m.rotation.set(pr()*3,pr()*3,0);g.add(m)}return{g,w:0,d:0,h:1.2}},
  q(){const g=new THREE.Group();cyl(.04,.05,2.4,mWoodD,0,1.2,0,g,6);box(1.4,.06,.06,mWoodD,0,1.75,0,g);blob(.17,.2,.17,mSack,0,2.15,0,g);box(.55,.7,.25,mRag,0,1.55,0,g);for(const s of[-1,1])box(.5,.3,.2,mRag,s*.45,1.68,0,g);
    for(const s of[-1,1])blob(.03,.03,.01,mDark,s*.06,2.18,-.16,g);const hat=new THREE.Mesh(new THREE.ConeGeometry(.3,.3,10),mSack);hat.position.y=2.42;g.add(hat);return{g,w:.5,d:.5,h:2.4}},
  a(){const g=new THREE.Group();for(let i=0;i<15;i++){const x=(pr()-.5)*3.4,z=(pr()-.5)*3.4,h=2.1+pr()*.6,s2=cyl(.025,.035,h,mCornS,x,h/2,z,g,3,true);s2.rotation.z=(pr()-.5)*.12;
    for(let k=0;k<2;k++){const lf=new THREE.Mesh(leafGeo,mCornL);lf.scale.set(1.6,1.5,1);lf.position.set(x,h*(.45+k*.25),z);lf.rotation.set((pr()-.5)*.6,pr()*6.28,.9+pr()*.5);g.add(lf)}}return{g,w:0,d:0,h:2.4,fixed:true}},
  // caves
  i(){const g=new THREE.Group();for(let k=0;k<3;k++){const h=.6+pr()*1.6,c=new THREE.Mesh(new THREE.ConeGeometry(.18+pr()*.22,h,7),mRockP);c.position.set((pr()-.5)*.8,h/2,(pr()-.5)*.8);g.add(c)}return{g,w:1,d:1,h:1.4}},
  x(){const g=new THREE.Group();for(let k=0;k<3;k++){const m=new THREE.Mesh(rockGeo,mRockP),sc=.45+pr()*.6;m.scale.set(sc,sc*.75,sc);m.position.set((pr()-.5)*1.2,sc*.5,(pr()-.5)*1.2);m.rotation.set(pr()*3,pr()*3,pr()*3);g.add(m)}return{g,w:1.8,d:1.8,h:1}},
  j(){const g=new THREE.Group();for(const x of[-.45,.45])box(.06,.05,3.8,mRail,x,.03,0,g);for(let k=-1.6;k<=1.6;k+=.4)box(1.2,.05,.14,mWoodD,0,.01,k,g);
    const c=new THREE.Group();c.position.z=(pr()-.5)*1.5;c.rotation.z=pr()<.3?.25:0;g.add(c);box(.9,.6,1.3,mRust,0,.58,0,c);box(.8,.08,1.2,mDark,0,.86,0,c);for(const sx of[-.45,.45])for(const sz of[-.4,.4])cyl(.12,.12,.06,mRail,sx,.15,sz,c,10).rotation.z=Math.PI/2;
    return{g,w:1.1,d:1.5,h:1,fixed:true}},
  v(){const g=new THREE.Group();for(let k=0;k<6;k++){const h=.3+pr()*.9,c=new THREE.Mesh(new THREE.ConeGeometry(.06+pr()*.08,h,5),mCrys);c.position.set((pr()-.5)*1.4,h/2-.05,(pr()-.5)*1.4);c.rotation.set((pr()-.5)*.8,0,(pr()-.5)*.8);g.add(c)}return{g,w:0,d:0,h:1}},
  // warehouse
  r(){const g=new THREE.Group(),L=3.9,H2=4.2;for(const z of[-L/2+.05,L/2-.05])for(const x of[-.5,.5])box(.08,H2,.08,mRackB,x,H2/2,z,g);
    for(const y of[.12,1.5,2.9])for(const x of[-.5,.5])box(.06,.12,L,mRackO,x,y,0,g);for(const y of[.12,1.5,2.9]){box(1.02,.03,L,mPallet,0,y+.07,0,g);
      for(let z=-1.5;z<=1.5;z+=1){if(pr()<.25)continue;const bh=.5+pr()*.7,b=box(.9,bh,.85,pr()<.5?mCard:mCard2,(pr()-.5)*.06,y+.09+bh/2,z+(pr()-.5)*.1,g);b.rotation.y=(pr()-.5)*.08}}return{g,w:1.15,d:L,h:H2,fixed:true}},
  p(){const g=new THREE.Group();box(1.2,.14,1.2,mPallet,0,.07,0,g);const n=1+(pr()*3|0);for(let i=0;i<n;i++){const bh=.4+pr()*.3;box(.55,bh,.55,pr()<.5?mCard:mCard2,(i%2-.5)*.58,.14+bh/2+(i>1?.5:0),((i>>1)%2-.5)*.5,g)}return{g,w:1.3,d:1.3,h:1}},
  k(){const g=new THREE.Group(),n=1+(pr()*3|0);for(let i=0;i<n;i++){const s2=.7+pr()*.3,b=box(s2,s2,s2,mCrate,(i===1?.8:0),s2/2+(i===2?.9:0),(pr()-.5)*.2,g);b.rotation.y=(pr()-.5)*.4}return{g,w:1.7,d:1.1,h:n>2?1.8:1}},
  f(){const g=new THREE.Group();box(1.1,.9,1.8,mFork,0,.65,.1,g);box(1,.5,.6,mDark,0,.4,.85,g);for(const x of[-.5,.5]){box(.08,2.3,.08,mDark,x,1.25,-.85,g);box(.1,.05,1.1,mMetal,x*.6,.12,-1.4,g)}box(1,.08,.1,mDark,0,2.35,-.85,g);
    for(const x of[-.5,.5])box(.06,1.3,.06,mDark,x,1.7,.55,g);box(1.1,.06,1.3,mDark,0,2.35,.3,g);for(const sx of[-.55,.55])for(const sz of[-.5,.6])cyl(.26,.26,.22,mTyre,sx,.26,sz,g,12).rotation.z=Math.PI/2;return{g,w:1.3,d:3,h:2.4}},
  z(){const g=new THREE.Group();box(3.85,2.55,2.35,mCont,0,1.28,0,g);for(let x=-1.7;x<=1.7;x+=.34)box(.06,2.4,.03,mCont,x,1.28,1.19,g);box(.03,2.4,2.2,mDark,1.93,1.28,0,g);return{g,w:3.9,d:2.4,h:2.6,fixed:true,rot:0}},
  // city
  c(){const g=new THREE.Group(),m=CARC[pr()*CARC.length|0],body=new THREE.Group();body.rotation.z=(pr()-.5)*.04;g.add(body);box(1.8,.62,4.1,m,0,.6,0,body);box(1.6,.55,2.1,m,0,1.18,.2,body);
    box(1.62,.46,1.9,mWinD,0,1.18,.2,body);for(const z of[-1.3,1.35])for(const x of[-.85,.85])cyl(.33,.33,.24,mTyre,x,.33,z,g,14).rotation.z=Math.PI/2;
    for(const x of[-.6,.6]){box(.3,.12,.03,M_(0x8a8a6a,.3,0,{emissive:0x302a10}),x,.7,-2.06,body);box(.3,.1,.03,M_(0x5a0a0a,.4,0,{emissive:0x2a0000}),x,.72,2.06,body)}return{g,w:1.9,d:4.2,h:1.5}},
  m(){const g=new THREE.Group();box(1.9,1.2,1.1,mDump,0,.7,0,g);const lid=box(1.95,.08,1.15,mDump,0,1.36,-.1,g);lid.rotation.x=pr()<.4?-.5:0;for(const x of[-.8,.8])for(const z of[-.45,.45])cyl(.06,.06,.1,mTyre,x,.06,z,g,8);
    for(let i=0;i<2;i++)blob(.28,.22,.26,mBag,(pr()-.5)*2.4,.2,.75,g);return{g,w:2,d:1.3,h:1.4,wall:.75,wallP:.8}},
  n(){const g=new THREE.Group();for(const y of[.45,.5])box(1.8,.04,.14,mWoodD,0,y,(y-.47)*4,g);for(const z of[.18,.3])box(1.8,.12,.04,mWoodD,0,.75+(z-.18)*1.2,z+.05,g);for(const x of[-.8,.8])box(.06,.7,.5,mMetal,x,.35,.1,g);return{g,w:1.9,d:.6,h:.9,wall:.4}},
  y(){const g=new THREE.Group();cyl(.12,.15,.7,mHyd,0,.35,0,g,12);blob(.13,.1,.13,mHyd,0,.72,0,g);for(const s of[-1,1])cyl(.05,.05,.14,mHyd,s*.15,.48,0,g,8).rotation.z=Math.PI/2;for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(.16,.5,10),mCone);c.position.set(.7+i*.5,.25,(pr()-.5)*.6);g.add(c)}return{g,w:.45,d:.45,h:.85}},
  g(){const g=new THREE.Group();for(let i=0;i<5;i++)blob(.28+pr()*.1,.25+pr()*.1,.26,mBag,(pr()-.5)*1.4,.22,(pr()-.5)*.8,g);return{g,w:1.4,d:1,h:.5,wall:.5}},
  X(){const g=new THREE.Group();
      for(let i=0;i<8;i++){const tl=box(.6,.03,.6,mTile,(pr()-.5)*2.6,.02+pr()*.12,(pr()-.5)*2.6,g);tl.rotation.set((pr()-.5)*.5,pr()*3,(pr()-.5)*.5)}
      for(let i=0;i<6;i++){const s=.1+pr()*.25,c=box(s,s*.7,s,mConc,(pr()-.5)*2,s*.35,(pr()-.5)*2,g);c.rotation.y=pr()*3}
      const cb=cyl(.012,.012,1.6,mDark,(pr()-.5),H-.8,(pr()-.5),g,6);cb.rotation.z=(pr()-.5)*.4;
      const ht=box(.6,.03,.6,mTile,(pr()-.5),H-.45,(pr()-.5),g);ht.rotation.set(.9,pr(),.2);
      return{g,w:0,d:0}}
};
const SWAP={
  D(it){const d=model('SchoolDesk_01',.9,.78,.6),c=model('SchoolChair_01',.46,.86,.46);if(!d||!c)return;it.g.clear();
    for(const sx of[-.55,.55]){const a=d.clone(true);a.position.x=sx;it.g.add(a);const b=c.clone(true);b.position.set(sx,0,.55);b.rotation.y=Math.PI;it.g.add(b)}},
  E(it){const m=model('wooden_bookshelf_worn',1.8,2.1,.42);if(m){it.g.clear();it.g.add(m)}},
  B(it){const m=model('old_bed_frame',1.05,.85,2.1,{byHeight:false});if(m){const keep=it.g.children.filter(o=>o.material===mMatt||o.material===mSheet);it.g.clear();it.g.add(m);for(const o of keep)it.g.add(o)}},
  H(it){const c=model('plastic_monobloc_chair_01',.52,.86,.52);if(!c)return;it.g.clear();for(let i=0;i<3;i++){const a=c.clone(true);a.position.x=(i-1)*.6;a.rotation.y=Math.PI;it.g.add(a)}}};
const spots=[];
function mkSpot(kind,g,door,l){
  const th=g.rotation.y,cx=g.position.x,cz=g.position.z,y=LY[l];
  if(kind==='locker'){const fx=Math.sin(th),fz=Math.cos(th),dp=door.position.clone(),dr=door.rotation.clone();
    return{kind,l,y,door,x:cx,z:cz,cx:cx-fx*.05,cz:cz-fz*.05,camY:1.52,yaw:th+Math.PI,ex:cx+fx*1.05,ez:cz+fz*1.05,label:'hide in the locker',dp,
      restore(){door.position.copy(dp);door.rotation.copy(dr)}}}
  const sx=Math.cos(th),sz=-Math.sin(th),ok=s=>{const x=cx+sx*s*1.3,z=cz+sz*s*1.3;return!isWall(l,Math.floor(x/S),Math.floor(z/S))};
  const s=ok(1)?1:-1,op=g.position.clone(),orot=g.rotation.clone();
  return{kind,l,y,g,side:s,sx,sz,op,x:cx,z:cz,cx:cx+sx*s*.18,cz:cz+sz*s*.18,camY:.24,yaw:s>0?th-Math.PI/2:th+Math.PI/2,ex:cx+sx*s*1.2,ez:cz+sz*s*1.2,label:'crawl under the bed',
    restore(){g.position.copy(op);g.rotation.copy(orot)}};
}
let SPAWN={x:0,y:0,z:0},MSPAWN={x:0,y:0,z:0};
const floors=LV.map(()=>[]),WALK=[];
for(let l=0;l<NL;l++)for(let z=0;z<rows;z++)for(let x=0;x<cols;x++){
  const ch=at(l,x,z),cx=x*S+S/2,cz=z*S+S/2,f=PROPS[ch];
  if(ch!=='#'&&ch!=='/'&&ch!=='^'){floors[l].push([x,z]);WALK.push(l*NC+z*cols+x)}
  if(ch==='S')SPAWN={x:cx,y:LY[l],z:cz};
  if(ch==='Z')MSPAWN={x:cx,y:LY[l],z:cz};
  if(ch==='C'){
    const dir=wallDir(l,x,z);
    if(dir){const[dx,dz]=dir,th=Math.atan2(-dx,-dz),tx=-dz,tz=dx,n=pr()<.5?3:2,off=(pr()-.5)*.6;
      for(let i=0;i<n;i++){const L=locker(),o=off+(i-(n-1)/2)*1.14;placeAt(l,L.g,cx+dx*(S/2-.43)+tx*o,cz+dz*(S/2-.43)+tz*o,th+(pr()-.5)*.05,L.w,L.d,2.2);spots.push(mkSpot('locker',L.g,L.door,l))}}
    else{const L=locker();place(l,L.g,cx,cz,L.w,L.d,2.2);spots.push(mkSpot('locker',L.g,L.door,l))}
  }else if(f){
    const it=f(),dir=it.wall&&pr()<(it.wallP??1)?wallDir(l,x,z):null;if(SWAP[ch])SWAP[ch](it);
    if(dir){const[dx,dz]=dir,o=(pr()-.5)*(it.slide??1);placeAt(l,it.g,cx+dx*(S/2-it.wall)+(-dz)*o,cz+dz*(S/2-it.wall)+dx*o,Math.atan2(-dx,-dz)+(pr()-.5)*.06,it.w,it.d,it.h)}
    else if(it.fixed)placeAt(l,it.g,cx,cz,it.rot??0,it.w,it.d,it.h);else place(l,it.g,cx,cz,it.w,it.d,it.h);
    if(it.kind)spots.push(mkSpot(it.kind,it.g,null,l));
  }
}
SPAWN=LABP(0,-3,0);
/* ---------- the lobby: warm, bright and a bit cosy before the hunt ---------- */
if(false){const l=LOBBY_L,y0=LY[l],Gl=G[l];
 const rug=new THREE.Mesh(new THREE.PlaneGeometry(9,7.4),mRug);rug.rotation.x=-Math.PI/2;rug.position.set(42.6,y0+.012,26);Gl.add(rug);
 const sofa=(x,z,th,w)=>{const g=new THREE.Group(),n=Math.max(2,Math.round(w/1.1)),cw=w/n;box(w,.4,.9,mSofa,0,.22,0,g);
   for(let i=0;i<n;i++)blob(cw/2-.02,.11,.4,mSofaC,-w/2+(i+.5)*cw,.48,.06,g);blob(w/2,.34,.15,mSofaC,0,.72,-.36,g);
   for(const sx of[-1,1])blob(.13,.3,.46,mSofa,sx*(w/2-.03),.5,0,g);for(const sx of[-1,1])for(const sz of[-1,1])cyl(.03,.02,.06,mWoodD,sx*(w/2-.1),.03,sz*.35,g,8);
   {const m=model(w>2.4?'sofa_02':'Sofa_01',w,.9,1);if(m){g.clear();g.add(m)}}placeAt(l,g,x,z,th,w+.15,1,.9)};
 sofa(38.4,26,Math.PI/2,2.6);sofa(42.6,29.9,Math.PI,2.2);sofa(42.6,22.1,0,2.2);
 {const g=new THREE.Group();box(1.4,.05,.8,mWoodD,0,.42,0,g);legs(g,1.25,.65,.4,mWoodD);box(.3,.04,.22,BOOKM[1],-.3,.465,.1,g);cyl(.05,.04,.1,mMug,.3,.495,-.1,g,12);{const m=model('CoffeeTable_01',1.4,.5,.8);if(m){g.clear();g.add(m)}}placeAt(l,g,42.5,26,0,1.45,.85,.5)}
 const plant=(x,z,sc)=>{const g=new THREE.Group();cyl(.22*sc,.17*sc,.4*sc,mPot,0,.2*sc,0,g,16);blob(.2*sc,.03,.2*sc,mSoil,0,.39*sc,0,g);
   for(let i=0;i<11;i++){const a=i/11*6.28+pr(),lf=new THREE.Mesh(leafGeo,mLeaf);lf.position.set(Math.cos(a)*.05,.38*sc,Math.sin(a)*.05);lf.rotation.set(0,-a,0);lf.rotateX(.35+pr()*.6);lf.scale.setScalar(sc*(.8+pr()*.5));g.add(lf)}
   {const m=model(['potted_plant_01','potted_plant_02','potted_plant_04'][Math.abs(Math.round(x+z))%3],.6*sc,1.1*sc,.6*sc,{byHeight:true});if(m){g.clear();g.add(m)}}placeAt(l,g,x,z,0,.45*sc,.45*sc,1)};
 plant(37,13.1,1.3);plant(59,35,1.3);plant(37,35,1.2);plant(59,13.1,1.1);plant(64.9,13.1,1.1);plant(64.9,34.9,1.1);plant(87,13.1,1);plant(87,34.9,1);
 const arcade=(x,z,th,col)=>{const g=new THREE.Group();box(.8,1.8,.75,col,0,.9,0,g);const sc=new THREE.Mesh(new THREE.PlaneGeometry(.62,.46),mArcade);sc.position.set(0,1.38,.38);sc.rotation.x=-.12;g.add(sc);
   box(.82,.1,.42,mDark,0,1.02,.48,g);cyl(.01,.01,.08,mDark,-.15,1.11,.5,g,6);blob(.028,.028,.028,mRedP,-.15,1.16,.5,g);for(let i=0;i<3;i++)cyl(.022,.022,.02,CANM[i],.05+i*.08,1.08,.5,g,10);
   box(.8,.2,.12,mVendGlow,0,1.72,.33,g);placeAt(l,g,x,z,th,.85,.85,1.8)};
 arcade(59.4,16,-Math.PI/2,mArcR);arcade(59.4,17.1,-Math.PI/2,mArcB);arcade(59.4,32,-Math.PI/2,mArcB);
 // neon sign over the terminal
 {const[c,g]=mk(512,160);g.textAlign='center';g.font='bold 112px "Courier New", monospace';g.shadowColor='#ff2a1a';g.shadowBlur=26;g.fillStyle='#ff6a4a';for(let i=0;i<3;i++)g.fillText('HUSH',256,118);g.shadowBlur=0;g.fillStyle='#ffe0d0';g.fillText('HUSH',256,118);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.6,.82),new THREE.MeshBasicMaterial({map:tex(c),transparent:true,toneMapped:false,fog:false,depthWrite:false}));m.position.set(42,y0+2.2,12.04);Gl.add(m);m.userData.dyn=true;
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:0xff3a22,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.35}));halo.scale.set(4.5,1.6,1);halo.position.set(42,y0+2.2,12.2);Gl.add(halo)}
 // a poster for every map
 MAPS.forEach((Mp,i)=>{const[c,g]=mk(256,360),cols=[['#1a2a1c','#9ac88a'],['#d8c890','#7a2a22'],['#14201a','#8ab0a0'],['#0e1622','#c8a860'],['#1a140e','#e08a40'],['#16181c','#d8d8c8'],['#140e1a','#e8b060']][i];g.fillStyle=cols[0];g.fillRect(0,0,256,360);g.fillStyle=cols[1];g.fillRect(10,10,236,340);g.fillStyle=cols[0];g.fillRect(18,18,220,324);
   g.fillStyle=cols[1];g.textAlign='center';g.font='bold 34px "Courier New", monospace';g.fillText(Mp.short,128,70);g.font='17px "Courier New", monospace';const w=Mp.name.split(' ');g.fillText(w.slice(0,2).join(' '),128,300);g.fillText(w.slice(2).join(' '),128,322);
   g.strokeStyle=cols[1];g.lineWidth=4;if(i===0){g.strokeRect(78,110,100,120);g.beginPath();g.moveTo(128,130);g.lineTo(128,210);g.moveTo(88,170);g.lineTo(168,170);g.stroke()}
   else if(i===1){g.beginPath();g.moveTo(68,230);g.lineTo(68,140);g.lineTo(128,100);g.lineTo(188,140);g.lineTo(188,230);g.closePath();g.stroke();g.strokeRect(112,180,32,50)}
   else if(i===3){for(const[x,h]of[[70,90],[110,120],[150,80],[190,110]]){g.beginPath();g.moveTo(x-22,240);g.lineTo(x,240-h);g.lineTo(x+22,240);g.closePath();g.stroke()}g.beginPath();g.arc(190,120,14,0,7);g.stroke()}
   else if(i===4){g.beginPath();g.moveTo(60,240);g.quadraticCurveTo(60,110,128,110);g.quadraticCurveTo(196,110,196,240);g.stroke();for(const x of[96,128,160]){g.beginPath();g.moveTo(x-8,110);g.lineTo(x,140);g.lineTo(x+8,110);g.stroke()}}
   else if(i===5){g.strokeRect(60,120,136,120);for(const y of[150,180,210])g.strokeRect(70,y,116,22);g.beginPath();g.moveTo(60,120);g.lineTo(128,96);g.lineTo(196,120);g.stroke()}
   else if(i===6){for(const[x,w,h]of[[56,34,90],[94,40,140],[138,30,110],[172,30,70]]){g.strokeRect(x,240-h,w,h);for(let y=250-h;y<230;y+=18)g.fillRect(x+8,y,6,6)}}
   else{g.beginPath();g.arc(128,190,60,Math.PI,0);g.lineTo(188,240);g.lineTo(68,240);g.closePath();g.stroke();for(let k=0;k<3;k++){g.beginPath();g.moveTo(80,215+k*9);g.quadraticCurveTo(128,205+k*9,176,215+k*9);g.stroke()}}
   const m=new THREE.Mesh(new THREE.PlaneGeometry(.95,1.34),new THREE.MeshStandardMaterial({map:tex(c),roughness:.7}));m.scale.setScalar(.8);m.position.set(36.055,y0+1.7,27.2+i*1.02);m.rotation.y=Math.PI/2;Gl.add(m);
   box(.04,1.15,.84,mWoodD,36.02,y0+1.7,27.2+i*1.02,Gl)});
 {const tv=model('Television_01',1.1,.7,.4),cn=model('ClassicConsole_01',1.4,.7,.5);if(tv&&cn){const g=new THREE.Group();g.add(cn);tv.position.y=.7;g.add(tv);placeAt(l,g,38,34.6,0,1.45,.55,1.4)}
  const ac2=model('ArmChair_01',.9,.95,.9);if(ac2)placeAt(l,ac2,40.4,33.4,Math.PI,.9,.9,.95)}
 // a floor lamp by the sofas
 {const g=new THREE.Group();cyl(.18,.2,.04,mBrass,0,.02,0,g,16);cyl(.015,.015,1.55,mBrass,0,.8,0,g,8);cyl(.14,.24,.3,M_(0xe8d8b0,.9,0,{emissive:0xffc070,emissiveIntensity:.5,side:THREE.DoubleSide}),0,1.6,0,g,20,true);placeAt(l,g,38.4,28.6,0,.4,.4,1.7)}
}
/* ---------- decor: downloaded props placed along the walls, different for every map ---------- */
const DECOR=[[['tool_cart',.9,1,.55,2],['industrial_storage_cart',.9,1,.6,2],['steel_frame_shelves_01',1.6,1.9,.5,3],['drawer_cabinet',.8,1.1,.5,2],['WetFloorSign_01',.35,.65,.3,2],['metal_trash_can',.45,.7,.45,3]],
  [['metal_trash_can',.45,.75,.45,6],['WetFloorSign_01',.35,.65,.3,4],['korean_fire_extinguisher_01',.22,.6,.2,6],['plastic_crate_03',.55,.35,.4,3]],
  [['Barrel_01',.6,.9,.6,4],['Barrel_02',.6,.9,.6,3],['barrel_03',.6,.9,.6,3],['cardboard_box_01',.5,.4,.5,5],['old_tyre',.7,.25,.7,3],['plastic_crate_03',.55,.35,.4,4],['propane_tank',.35,1,.35,2],['portable_generator',.8,.6,.55,1]],[],null,
  [],
  [['Barrel_01',.6,.9,.6,3],['propane_tank',.35,1,.35,3],['cardboard_box_01',.5,.4,.5,4],['portable_generator',.8,.6,.55,2],['tool_cart',.9,1,.55,1]],
  [['cardboard_box_01',.5,.4,.5,8],['plastic_crate_03',.55,.35,.4,6],['Barrel_01',.6,.9,.6,4],['industrial_storage_cart',.9,1,.6,3],['steel_frame_shelves_01',1.6,1.9,.5,3],['metal_trash_can',.45,.7,.45,3],['propane_tank',.35,1,.35,2]],
  [['metal_trash_can',.45,.75,.45,8],['cardboard_box_01',.5,.4,.5,6],['plastic_crate_03',.55,.35,.4,4],['old_tyre',.7,.25,.7,4]]];
{const dr=rng(777);for(let l=0;l<NL;l++){const list=DECOR[themeOf(l)];if(!list)continue;
  for(const[id,w,h,d,n]of list){if(!hasModel(id))continue;let placed=0;
    for(let tries=0;tries<n*12&&placed<n;tries++){const[x,z]=floors[l][dr()*floors[l].length|0];if(at(l,x,z)!=='.')continue;const dir=DIRS.filter(([dx,dz])=>isWall(l,x+dx,z+dz));if(!dir.length)continue;
      const[dx,dz]=dir[dr()*dir.length|0],o=(dr()-.5)*2.4,px=x*S+S/2+dx*(S/2-d/2-.1)-dz*o,pz=z*S+S/2+dz*(S/2-d/2-.1)+dx*o;
      if(colliders.some(c=>c.l===l&&px>c.x0-.5&&px<c.x1+.5&&pz>c.z0-.5&&pz<c.z1+.5))continue;const m=model(id,w,h,d);if(!m)break;
      placeAt(l,m,px,pz,Math.atan2(-dx,-dz)+(dr()-.5)*.3,w,d,h);placed++}}}}
function ripAnim(s,k){
  if(s.kind==='locker'){const d=s.door,a=Math.min(1,k*2),b=Math.max(0,k*2-1);
    d.rotation.set(0,-a*1.6-b*1.4,b*1.4);d.position.set(s.dp.x+b*1.1,s.dp.y+Math.sin(b*Math.PI)*.6,s.dp.z+a*.12+b*2.4)}
  else{const g=s.g;g.rotation.z=s.side*k*1.9;g.position.set(s.op.x-s.sx*s.side*k*.9,s.y+Math.sin(k*Math.PI)*.45,s.op.z-s.sz*s.side*k*.9)}
}

/* standing water in the drains: you can wade through it, but every step splashes */
{const wg=new THREE.PlaneGeometry(S,S);wg.rotateX(-Math.PI/2);
 for(let l=0;l<NL;l++){const list=[];for(let z=0;z<rows;z++)for(let x=0;x<cols;x++)if(at(l,x,z)==='w')list.push([x,z]);
   const m=inst(wg,mWater,list,G[l],([x,z])=>dmy.position.set(x*S+S/2,LY[l]+.07,z*S+S/2));if(m){m.castShadow=false;m.userData.dyn=true}}}
const onWater=()=>at(levelOf(pos.y),Math.floor(pos.x/S),Math.floor(pos.z/S))==='w',wetK=()=>onWater()?1.6:1;
/* grass blades and wheat on the fields: crossed cards with a drawn blade texture, one draw call each */
{const gt=(()=>{const[c,g]=mk(128,128),r=rng(55);for(let i=0;i<70;i++){const x=r()*128,h=50+r()*78,w=2+r()*3,bend=(r()-.5)*30;const gr=g.createLinearGradient(0,128,0,128-h);gr.addColorStop(0,'#1a2a10');gr.addColorStop(1,r()<.5?'#5a7a34':'#4a6a2a');g.fillStyle=gr;g.beginPath();g.moveTo(x-w,128);g.quadraticCurveTo(x+bend*.4,128-h*.5,x+bend,128-h);g.quadraticCurveTo(x+bend*.4+w*.3,128-h*.5,x+w,128);g.fill()}return tex(c)})();
 const wt=(()=>{const[c,g]=mk(128,128),r=rng(56);for(let i=0;i<60;i++){const x=r()*128,h=70+r()*58,b=(r()-.5)*16;g.strokeStyle=r()<.5?'#8a6a2a':'#a8823a';g.lineWidth=1.5;g.beginPath();g.moveTo(x,128);g.lineTo(x+b,128-h);g.stroke();g.fillStyle='#c8a050';g.beginPath();g.ellipse(x+b,128-h+8,2.5,9,0,0,7);g.fill()}return tex(c)})();
 const card=(()=>{const a=new THREE.PlaneGeometry(1,1);a.translate(0,.5,0);const b=a.clone();b.rotateY(Math.PI/2);const g=new THREE.BufferGeometry();
   for(const k of['position','normal','uv']){const A1=a.attributes[k].array,B1=b.attributes[k].array,C=new Float32Array(A1.length+B1.length);C.set(A1);C.set(B1,A1.length);g.setAttribute(k,new THREE.BufferAttribute(C,a.attributes[k].itemSize))}
   const ia=a.index.array,ib=Array.from(a.index.array,i=>i+a.attributes.position.count);g.setIndex([...ia,...ib]);
   // blades lit from above, not from the card's own facing
   const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,0,1,0);return g})();
 const mG=new THREE.MeshStandardMaterial({map:gt,alphaTest:.45,side:THREE.DoubleSide,roughness:.9}),mW=new THREE.MeshStandardMaterial({map:wt,alphaTest:.4,side:THREE.DoubleSide,roughness:.85});
 for(let l=0;l<NL;l++){if(themeOf(l)!==5)continue;const r=rng(60+l),G2=[],W2=[];
   for(const[x,z]of floors[l]){const c=at(l,x,z);const n=LV[l].terrain?(c==='#'?0:14):c==='u'?30:c==='.'?10:c===','?2:c==='a'?3:0;
     for(let i=0;i<n;i++){const px=x*S+r()*S,pz=z*S+r()*S;if(c!=='u'&&colliders.some(b=>b.l===l&&px>b.x0&&px<b.x1&&pz>b.z0&&pz<b.z1))continue;(c==='u'?W2:G2).push([px,pz,c==='u'?.85+r()*.35:.25+r()*.3,r()*3.14])}}
   const put=([x,z,h,ry])=>{dmy.position.set(x,floorY(l,x,z)-.03,z);dmy.rotation.set(0,ry,0);dmy.scale.set(h*1.1,h,h*1.1)};
   for(const[L2,m]of[[G2,mG],[W2,mW]]){const im=inst(card,m,L2,G[l],put);if(im){im.castShadow=false;im.frustumCulled=false}}dmy.scale.set(1,1,1);dmy.rotation.set(0,0,0)}}
/* soft dark at the foot of every wall and along every ceiling edge, so rooms don't look flat and freshly painted */
{const ao=(()=>{const[c,g]=mk(8,64),gr=g.createLinearGradient(0,64,0,0);gr.addColorStop(0,'rgba(0,0,0,.62)');gr.addColorStop(.45,'rgba(0,0,0,.22)');gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,8,64);return tex(c)})();
 const mAO=new THREE.MeshBasicMaterial({map:ao,transparent:true,depthWrite:false,color:0x000000,polygonOffset:true,polygonOffsetFactor:-1}),mAOc=mAO.clone();mAOc.map=ao;mAOc.side=THREE.DoubleSide;
 const wg=new THREE.PlaneGeometry(S,.9);wg.translate(0,.45,0);
 const fgeo=new THREE.PlaneGeometry(S,.8);fgeo.translate(0,.4,0);fgeo.rotateX(-Math.PI/2);
 for(let l=0;l<NL;l++){const st=LV[l].style||'box';if(st==='trees'||st==='cave'||LV[l].terrain||LV[l].custom)continue;const W1=[],F1=[],C1=[],ch=tallL(l)?0:CEIL(l);
   for(let z=0;z<rows;z++)for(let x=0;x<cols;x++){const c=at(l,x,z);if(c==='#'||c==='/'||c==='^')continue;
     for(const[dx,dz]of DIR4){if(!isWall(l,x+dx,z+dz))continue;const fx=x*S+S/2+dx*(S/2-.012),fz=z*S+S/2+dz*(S/2-.012),ry=Math.atan2(-dx,-dz);W1.push([fx,fz,ry]);F1.push([x*S+S/2+dx*(S/2-.01),z*S+S/2+dz*(S/2-.01),ry]);if(ch&&!zoneAt(l,x,z))C1.push([fx,fz,ry])}}
   const y0=LY[l];inst(wg,mAO,W1,G[l],([x,z,ry])=>{dmy.position.set(x,y0,z);dmy.rotation.set(0,ry,0);dmy.scale.set(1,1,1)});
   inst(fgeo,mAO,F1,G[l],([x,z,ry])=>{dmy.position.set(x,y0+.006,z);dmy.rotation.set(0,ry+Math.PI,0)});
   inst(wg,mAOc,C1,G[l],([x,z,ry])=>{dmy.position.set(x,y0+ch,z);dmy.rotation.set(Math.PI,ry+Math.PI,0)});dmy.rotation.set(0,0,0)}
 // rubble, cans and bottles along the walls
 const RUBM=[M_(0x5a5650,.95),M_(0x4a3e34,.95)],canG=new THREE.CylinderGeometry(.033,.033,.12,10),botG=new THREE.CylinderGeometry(.035,.035,.26,10),canM=[M_(0x8a1a14,.35,.7),M_(0x2a5a8a,.35,.7),M_(0xb0b0a8,.3,.8)],botM=M_(0x1e4a22,.1,.1,{transparent:true,opacity:.8});
 for(let l=0;l<NL;l++){if(l===LOBBY_L||l===SANDBOX_L||LV[l].terrain)continue;const r=rng(1300+l),cave=LV[l].style==='cave',Rb=[],Cn=[[],[],[]],Bt=[];
   for(const[x,z]of floors[l]){const c=at(l,x,z);if(c!=='.'&&c!==',')continue;let wl=null;for(const d of DIR4)if(isWall(l,x+d[0],z+d[1]))wl=d;if(!wl&&r()>.15)continue;
     const n=cave?5:2+(r()*3|0);for(let i=0;i<n;i++){const o=(r()-.5)*3.4,px=x*S+S/2+(wl?wl[0]*(S/2-.25-r()*.5)+(wl[1]?o:0):o),pz=z*S+S/2+(wl?wl[1]*(S/2-.25-r()*.5)+(wl[0]?o:0):(r()-.5)*3.4);
       if(colliders.some(b=>b.l===l&&px>b.x0&&px<b.x1&&pz>b.z0&&pz<b.z1))continue;const k=r();
       if(k<.7)Rb.push([px,pz,.04+r()*(cave?.18:.09)]);else if(k<.9&&!cave)Cn[r()*3|0].push([px,pz]);else if(!cave)Bt.push([px,pz])}}
   const ry=()=>r()*6.28;inst(rockLo,RUBM[themeOf(l)===8||themeOf(l)===7?0:1],Rb,G[l],([x,z,k])=>{dmy.position.set(x,LY[l]+k*.4,z);dmy.rotation.set(r()*3,r()*3,r()*3);dmy.scale.set(k*1.3,k*.7,k)});
   Cn.forEach((L2,i)=>inst(canG,canM[i],L2,G[l],([x,z])=>{const lie=r()<.6;dmy.position.set(x,LY[l]+(lie?.033:.06),z);dmy.rotation.set(lie?Math.PI/2:0,ry(),0);dmy.scale.set(1,1,1)}));
   inst(botG,botM,Bt,G[l],([x,z])=>{dmy.position.set(x,LY[l]+.035,z);dmy.rotation.set(Math.PI/2,ry(),0)});dmy.scale.set(1,1,1);dmy.rotation.set(0,0,0)}
 // the city: curbs where the pavement meets the road, and worn lane markings down the middle of the streets
 for(let l=0;l<NL;l++){if(themeOf(l)!==8)continue;const Cb=[],Ln=[],y0=LY[l];
   for(let z=0;z<rows;z++)for(let x=0;x<cols;x++){const c=at(l,x,z);if(c!==',')continue;for(const[dx,dz]of DIR4){const n=at(l,x+dx,z+dz);if(n==='#'||n===',')continue;Cb.push([x*S+S/2+dx*(S/2-.1),z*S+S/2+dz*(S/2-.1),dx?Math.PI/2:0])}}
   for(let z=0;z<rows;z++)for(let x=0;x<cols;x++){const c=at(l,x,z);if(c==='#'||c===',')continue;const h1=!isWall(l,x-1,z)&&at(l,x-1,z)!==','&&!isWall(l,x+1,z)&&at(l,x+1,z)!==',',v1=!isWall(l,x,z-1)&&at(l,x,z-1)!==','&&!isWall(l,x,z+1)&&at(l,x,z+1)!==',';
     if(h1&&!v1)Ln.push([x*S+S/2,z*S+S/2,Math.PI/2]);else if(v1&&!h1)Ln.push([x*S+S/2,z*S+S/2,0])}
   inst(new THREE.BoxGeometry(.22,.16,S),M_(0x6a6a64,.9),Cb,G[l],([x,z,ry])=>{dmy.position.set(x,y0+.08,z);dmy.rotation.set(0,ry,0)});
   const lg=new THREE.PlaneGeometry(.14,1.8);lg.rotateX(-Math.PI/2);inst(lg,M_(0xc8b060,.8,0,{polygonOffset:true,polygonOffsetFactor:-2}),Ln,G[l],([x,z,ry])=>{dmy.position.set(x,y0+.012,z);dmy.rotation.set(0,ry,0)});dmy.rotation.set(0,0,0)}
 // the warehouse: steel roof beams across the hall and pipes along the walls
 for(let l=0;l<NL;l++){if(themeOf(l)!==7)continue;const y0=LY[l],ch=CEIL(l),Bm=[],Pp=[];for(let x=2;x<cols*S;x+=8)Bm.push([x]);
   inst(new THREE.BoxGeometry(.25,.5,rows*S),M_(0x3a3e44,.6,.6),Bm,G[l],([x])=>{dmy.position.set(x,y0+ch-.4,rows*S/2);dmy.rotation.set(0,0,0)});
   for(let z=0;z<rows;z++)for(let x=0;x<cols;x++){if(isWall(l,x,z)||zoneAt(l,x,z))continue;if(isWall(l,x,z-1))Pp.push([x*S+S/2,z*S+.25,Math.PI/2]);if(isWall(l,x-1,z))Pp.push([x*S+.25,z*S+S/2,0])}
   const pg=new THREE.CylinderGeometry(.09,.09,S,10);pg.rotateX(Math.PI/2);inst(pg,M_(0x4a5a4a,.5,.7),Pp,G[l],([x,z,ry])=>{dmy.position.set(x,y0+5.8,z);dmy.rotation.set(0,ry,0)});dmy.rotation.set(0,0,0)}}
/* paper and blood smears on the floors */
{const pm=new THREE.MeshStandardMaterial({color:0x8a8b78,roughness:.95,side:THREE.DoubleSide}),pg=new THREE.PlaneGeometry(.21,.29),sg=new THREE.PlaneGeometry(1.4,1.4);
 for(let l=0;l<NL;l++){const fc=floors[l];
  inst(pg,pm,Array.from({length:l===LOBBY_L||l===SANDBOX_L||LV[l].terrain?0:themeOf(l)>=5?60:130},(_,i)=>i),G[l],i=>{const[x,z]=fc[pr()*fc.length|0];dmy.position.set(x*S+pr()*S,LY[l]+.004+i*.0001,z*S+pr()*S);dmy.rotation.set(-Math.PI/2+(pr()-.5)*.15,0,pr()*6.28)});
  inst(sg,mSmear,Array.from({length:l===LOBBY_L||l===SANDBOX_L||LV[l].terrain?0:22},(_,i)=>i),G[l],i=>{const[x,z]=fc[pr()*fc.length|0];dmy.position.set(x*S+pr()*S,LY[l]+.008+i*.0002,z*S+pr()*S);dmy.rotation.set(-Math.PI/2,0,pr()*6.28);dmy.scale.set(.6+pr()*1.4,.5+pr()*2.4,1)});
  dmy.scale.set(1,1,1);
 }}

/* merge static meshes per floor and material so each floor costs a few dozen draw calls */
const _mgv=new THREE.Vector3();
function mergeLevel(grp,split){
  grp.updateMatrixWorld(true);const buckets=new Map(),kill=[],KM=new Map();
  grp.traverse(o=>{if(!o.isMesh||o.isInstancedMesh)return;let p=o;while(p&&p!==grp){if(p.userData.dyn)return;p=p.parent}
    let key=o.material;if(split){o.getWorldPosition(_mgv);const rx=Math.max(0,Math.min(2,Math.floor(_mgv.x/(cols*S/3)))),rz=Math.max(0,Math.min(1,Math.floor(_mgv.z/(rows*S/2))));key=o.material.uuid+'|'+rx+rz;KM.set(key,o.material)}
    if(!buckets.has(key))buckets.set(key,[]);buckets.get(key).push(o)});
  const cat=a=>{let L=0;a.forEach(x=>L+=x.length);const r=new Float32Array(L);let k=0;a.forEach(x=>{r.set(x,k);k+=x.length});return r};
  buckets.forEach((list,key)=>{const mat=KM.get(key)||key;if(list.length<2)return;const P=[],N=[],U=[];
    for(const o of list){const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();if(!g.attributes.position)continue;if(!g.attributes.normal)g.computeVertexNormals();g.applyMatrix4(o.matrixWorld);
      const pa=g.attributes.position.array;P.push(pa);N.push(g.attributes.normal.array);U.push(g.attributes.uv?g.attributes.uv.array:new Float32Array(pa.length/3*2));kill.push(o)}
    const mg=new THREE.BufferGeometry();mg.setAttribute('position',new THREE.BufferAttribute(cat(P),3));mg.setAttribute('normal',new THREE.BufferAttribute(cat(N),3));mg.setAttribute('uv',new THREE.BufferAttribute(cat(U),2));
    mg.computeBoundingSphere();const mm=new THREE.Mesh(mg,mat);mm.receiveShadow=true;mm.castShadow=!mat.transparent;grp.add(mm)});
  kill.forEach(o=>o.parent.remove(o));
}
G.forEach((g,l)=>{try{mergeLevel(g,themeOf(l)>=5)}catch(e){console.warn('merge skipped on floor',l,e)}});
G.forEach(g=>g.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh){o.receiveShadow=true;o.castShadow=!o.material.transparent}}));

/* wall writing and signs */
function decal(l,x,z,dx,dz,lines,sign,r){
  const[c,g]=mk(512,256);g.translate(256,128);g.rotate((r()-.5)*(sign?.03:.12));g.textAlign='center';
  if(sign){g.font='46px "Special Elite", monospace';g.fillStyle='rgba(176,180,160,.62)';lines.forEach((t,i)=>g.fillText(t,0,-14+i*64))}
  else{g.font='48px "Rock Salt", cursive';g.fillStyle='rgba(70,10,5,.88)';lines.forEach((t,i)=>g.fillText(t,0,-20+i*70));
    g.setTransform(1,0,0,1,0,0);for(let i=0;i<14;i++){const ex=60+r()*390,ey=110+r()*60,ln=20+r()*70,gr=g.createLinearGradient(0,ey,0,ey+ln);gr.addColorStop(0,'rgba(70,10,5,.7)');gr.addColorStop(1,'rgba(70,10,5,0)');g.fillStyle=gr;g.fillRect(ex,ey,2+r()*2,ln)}}
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.8,1.4),new THREE.MeshStandardMaterial({map:tex(c),transparent:true,depthWrite:false,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2}));
  m.position.set(x*S+S/2+dx*(S/2-.02)+(dz?(r()-.5)*.8:0),LY[l]+(sign?1.95:1.75),z*S+S/2+dz*(S/2-.02)+(dx?(r()-.5)*.8:0));m.rotation.y=Math.atan2(-dx,-dz);G[l].add(m);
}
(async()=>{
  try{await Promise.race([Promise.all([document.fonts.load('54px "Rock Salt"'),document.fonts.load('46px "Special Elite"')]),new Promise(r=>setTimeout(r,2500))])}catch(e){}
  const r=rng(77);termLabels();termDraw();for(const P of MP.players.values()){P.ape.key='';setApeLook(P.ape,P.color,P.name,P.cr,P.gold)}
  [[1,26,2,0,-1,['STAIRS DOWN','B1  MORGUE']],[1,1,17,0,1,['STAIRS UP','2F  RESEARCH']],[0,23,2,0,-1,['UP TO','WARD 9']],[2,4,17,0,-1,['DOWN TO','WARD 9']],
   [0,2,11,0,-1,['BOILER ROOM','NO ENTRY']],[0,17,7,0,1,['MORGUE','COLD STORAGE']],[2,17,10,0,-1,['EXPERIMENT 9','AUTHORISED ONLY']],[2,2,10,0,-1,['SUBJECT','HOLDING']],[2,19,1,0,-1,['THEATRE 2','']],[3,22,9,0,-1,['STAIRS UP','']],[3,13,9,0,-1,['NURSE','']],[3,5,9,0,-1,['CAFETERIA','']],[3,3,1,0,-1,['ROOM 101','']],[3,9,1,0,-1,['ROOM 102','']],[3,16,1,0,-1,['ROOM 103','']],[3,24,1,0,-1,['ROOM 104','']],[3,21,9,0,-1,['OFFICE','']],[4,14,1,0,-1,['SCIENCE LAB','GOGGLES ON']],[4,5,1,0,-1,['LIBRARY','QUIET PLEASE']],[4,22,1,0,-1,['ROOM 201','']],[4,4,10,0,-1,['ROOM 202','']],[4,13,10,0,-1,['ROOM 203','']],[4,22,10,0,-1,['STAIRS DOWN','']],[5,1,1,0,-1,['PUMP STATION 3','']],[5,14,1,0,-1,['OVERFLOW','KEEP CLEAR']]]
   .forEach(([l,x,z,dx,dz,t])=>decal(l,x,z,dx,dz,t,true,r));
  const msgs=[[['IT CAME UP','FROM BELOW'],['THEY KEPT','THE BODIES'],['COLD','COLD COLD']],
              [['IT HEARS','YOU'],['WARD 9','IS CLOSED'],["DON'T LET THE","LIGHTS GO OUT"],['HE WAS NEVER','DISCHARGED'],['KEEP','WALKING']],
              [['SUBJECT 9','ESCAPED'],['IT CANNOT','SEE YOU'],['WE MADE IT','LISTEN'],['DO NOT','RUN']],
              [['NO RUNNING','IN THE HALLS'],['IT WAS IN','THE GYM'],['STAY IN','YOUR SEAT']],[['QUIET','QUIET'],['IT HEARS','EVERY STEP'],['CLASS','DISMISSED']],
              [['THE WATER','GIVES YOU AWAY'],['IT LIVES','DOWN HERE'],['TURN','BACK']]];
  msgs.forEach((list,l)=>{const sp=floors[l].filter(([x,z])=>isWall(l,x,z-1)&&at(l,x,z)!=='L'&&at(l,x,z)!=='w');
    list.forEach(lines=>{if(!sp.length)return;const[x,z]=sp.splice(r()*sp.length|0,1)[0];decal(l,x,z,0,-1,lines,false,r)})});
})();

/* flashlight */
const flash=new THREE.SpotLight(0xfff0d2,0,24,.5,.6,1.35);
flash.position.set(.22,-.18,.05);camera.add(flash);flash.castShadow=QUALITY.high;flash.shadow.mapSize.set(1024,1024);flash.shadow.camera.near=.1;flash.shadow.camera.far=24;flash.shadow.bias=-.0006;flash.shadow.normalBias=.02;flash.target.position.set(0,-.12,-1);camera.add(flash.target);
let flashOn=true,flashV=0,flashDip=0;

/* dust */
const DN=900,dpos=new Float32Array(DN*3);for(let i=0;i<DN*3;i++)dpos[i]=(Math.random()-.5)*14;
const dgeo=new THREE.BufferGeometry();dgeo.setAttribute('position',new THREE.BufferAttribute(dpos,3));
const dust=new THREE.Points(dgeo,new THREE.PointsMaterial({color:0x9aa58c,size:.03,transparent:true,opacity:.55,depthWrite:false}));scene.add(dust);

/* ---------- WebXR: headset rig, controllers, in-headset HUD and fear overlay ---------- */
const TURN_SPEED=2.4; // radians per second at full right-stick tilt (about 140°/s)
let inVR=false,vrPending=false,skipPV=true,physV=0,xrRun=false,turnArmed=true,xrSt=null,vrPrompt='',vrMenuSub='',vrFloorT=0;
const hw=new THREE.Vector3(),hd=new THREE.Vector3(),lastHw=new THREE.Vector3();
const torch=new THREE.Group();
{const b=new THREE.Mesh(new THREE.CylinderGeometry(.022,.03,.2,16),new THREE.MeshStandardMaterial({color:0x1a1c18,metalness:.6,roughness:.4}));b.rotation.x=Math.PI/2;b.position.z=.05;torch.add(b);
 const lens=new THREE.Mesh(new THREE.CircleGeometry(.026,16),new THREE.MeshBasicMaterial({color:0xfff0d2}));lens.position.z=-.051;lens.rotation.y=Math.PI;torch.add(lens);torch.userData.lens=lens}
function attachFlash(p){p.add(flash);p.add(flash.target);
  if(p===camera){flash.position.set(.22,-.18,.05);flash.target.position.set(0,-.12,-1);if(torch.parent)torch.parent.remove(torch)}
  else{flash.position.set(0,0,-.07);flash.target.position.set(0,-.06,-1);p.add(torch)}}
const ctrls=[0,1].map(i=>{const c=renderer.xr.getController(i);rig.add(c);
  c.addEventListener('connected',e=>{c.userData.hand=e.data&&e.data.handedness});
  c.addEventListener('disconnected',()=>{c.userData.hand=null;if(flash.parent===c)attachFlash(camera)});return c});
const[hc,hg]=mk(1024,256),hTex=tex(hc);
const hudM=new THREE.Mesh(new THREE.PlaneGeometry(.72,.18),new THREE.MeshBasicMaterial({map:hTex,transparent:true,depthTest:false,depthWrite:false,fog:false}));
hudM.position.set(0,-.16,-.8);hudM.renderOrder=1002;hudM.visible=false;camera.add(hudM);
let hudKey='';
function vrHUD(a,b){const k=a+'|'+b;if(k===hudKey)return;hudKey=k;hg.clearRect(0,0,1024,256);
  if(a||b){hg.fillStyle='rgba(0,0,0,.6)';hg.fillRect(40,46,944,170)}
  hg.textAlign='center';hg.font='56px "Special Elite", monospace';hg.fillStyle='#d2dcc6';hg.fillText(a,512,118,920);
  hg.font='38px "Special Elite", monospace';hg.fillStyle='#a9cf86';hg.fillText(b,512,186,920);hTex.needsUpdate=true;hudM.visible=inVR&&!!(a||b)}
function radTex(){const[c,g]=mk(256,256),gr=g.createRadialGradient(128,128,20,128,128,128);gr.addColorStop(0,'rgba(120,0,0,0)');gr.addColorStop(.55,'rgba(140,0,0,.45)');gr.addColorStop(1,'rgba(60,0,0,1)');g.fillStyle=gr;g.fillRect(0,0,256,256);return c}
const nTex=(()=>{const[c,g]=mk(128,128),d=g.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=Math.random()*255}g.putImageData(d,0,0);return tex(c,3,3)})();
const vrRed=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:tex(radTex()),transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false}));vrRed.position.z=-.2;vrRed.renderOrder=1000;vrRed.visible=false;camera.add(vrRed);
const vrStatic=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:nTex,transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));vrStatic.position.z=-.19;vrStatic.renderOrder=1001;vrStatic.visible=false;camera.add(vrStatic);
function headYaw(){camera.getWorldDirection(hd);return Math.atan2(-hd.x,-hd.z)}
function placeHead(x,y,z){const c=camera.position,a=rig.rotation.y,ox=c.x*Math.cos(a)+c.z*Math.sin(a),oz=-c.x*Math.sin(a)+c.z*Math.cos(a);rig.position.x=x-ox;rig.position.z=z-oz;if(y!==null)rig.position.y=y-c.y;skipPV=true}
function turnRig(a){camera.getWorldPosition(hw);const dx=rig.position.x-hw.x,dz=rig.position.z-hw.z,c=Math.cos(a),s=Math.sin(a);rig.position.x=hw.x+dx*c+dz*s;rig.position.z=hw.z-dx*s+dz*c;rig.rotation.y+=a;skipPV=true}
function vrPlace(){rig.rotation.y+=yaw-headYaw();placeHead(pos.x,pos.y+restH(),pos.z);V.set(0,0,0);vhist.length=0;for(const k in hands)hands[k].inited=false}
const xrPrev={};
function pollXR(){
  const ss=renderer.xr.getSession();if(!ss){xrSt=null;return}
  const st={turn:0};
  for(const src of ss.inputSources){const gp=src.gamepad;if(!gp)continue;const hnd=src.handedness,prev=xrPrev[hnd]||[];
    const b=i=>!!(gp.buttons[i]&&gp.buttons[i].pressed),edge=i=>b(i)&&!prev[i],val=i=>gp.buttons[i]?gp.buttons[i].value||0:0;
    const ax=gp.axes.length>=4?[gp.axes[2],gp.axes[3]]:[gp.axes[0]||0,gp.axes[1]||0];
    const h=hands[hnd];if(h){h.trigIn=val(0);h.gripIn=val(1);h.thumbIn=[3,4,5,6].some(i=>gp.buttons[i]&&(gp.buttons[i].touched||gp.buttons[i].pressed))?1:0}
    if(hnd==='left'){if(running&&edge(4))toggleFlash();if(edge(5))micToggle()}
    else if(hnd==='right'){st.turn=ax[0];
      if(menuOpen&&dying<=0){if(edge(4))begin(true)}
      else if(running){if(edge(4))interact()}}
    xrPrev[hnd]=gp.buttons.map((x,i)=>b(i));}
  xrSt=st;
}
function hushErr(t){try{if(window.HUSH_BOOT&&HUSH_BOOT.err)HUSH_BOOT.err(t);else console.warn(t)}catch(e){}}
const vrBtn=document.getElementById('vr'),vrNote=document.getElementById('vrNote');
(async()=>{
  if(!navigator.xr){vrNote.textContent='VR needs a WebXR browser, such as the Meta Quest Browser.';return}
  try{const ok=await navigator.xr.isSessionSupported('immersive-vr');
    vrBtn.disabled=false;   // always pressable when the browser has WebXR: if it can't start, the reason is shown
    if(ok){vrNote.textContent='Headset ready. In VR you move like an ape: push off floors and walls with your hands.'}
    else vrNote.textContent='No VR headset found. Open this page in the Meta Quest Browser.'}
  catch(e){vrNote.textContent='This viewer blocks VR. Host the file over HTTPS and open it on your Quest.'}
})();
vrBtn.addEventListener('click',()=>{
  // ask for VR first, straight from the press (a headset refuses VR that isn't started by a press); everything else after
  let req;try{req=navigator.xr.requestSession('immersive-vr',{optionalFeatures:['local-floor','bounded-floor']})}
  catch(e){vrNote.textContent='Could not start VR: '+((e&&e.message)||e);hushErr('VR: '+((e&&e.message)||e));return}
  try{initAudio()}catch(e){hushErr('audio: '+((e&&e.message)||e))}
  req.then(async ss=>{try{renderer.xr.setReferenceSpaceType('local-floor');try{renderer.xr.setFramebufferScaleFactor(QUALITY.high?1:.85)}catch(e){}await renderer.xr.setSession(ss);ss.addEventListener('end',xrEnd);xrStart()}
      catch(e){vrNote.textContent='Could not start VR: '+((e&&e.message)||e);hushErr('VR start: '+((e&&e.message)||e))}})
    .catch(e=>{vrNote.textContent='Could not start VR: '+((e&&e.message)||e);hushErr('VR: '+((e&&e.message)||e))});
});
function xrStart(){
  inVR=true;attachFlash(camera);PM.visible=true;
  vrRed.visible=vrStatic.visible=true;hudKey='';camera.position.set(0,0,0);camera.rotation.set(0,0,0);
  if(typeof renderer.xr.setFoveation==='function')renderer.xr.setFoveation(1);flash.castShadow=false;
  if(document.pointerLockElement)document.exitPointerLock();
  if(dying<=0)begin(true);
}
function xrEnd(){
  inVR=false;PM.visible=false;MA.g.visible=false;flash.castShadow=QUALITY.high;rig.position.set(0,0,0);rig.rotation.set(0,0,0);attachFlash(camera);vrRed.visible=vrStatic.visible=hudM.visible=false;
  camera.position.set(pos.x,pos.y+camH,pos.z);if(running)pause();
}

/* ---------- ape locomotion: push off the world with your hands ---------- */
const MON={REST:1.2,DROP:.85,R:.35,ARM:1.5};
const isMonLocal=()=>myRole==='monster'&&(game==='play'||game==='sandbox'),restH=()=>isMonLocal()?MON.REST:GT.REST,cpH=new THREE.Vector3();
// tuned to feel light and fast: a strong push multiplier, a high speed cap, and less drag on the floor
const GT={GRAV:9.4,MAX_JUMP:8.5,MULT:1.32,LIMIT:.3,UNSTICK:.85,HAND_R:.055,TOL:.03,HEAD_R:.2,BODY_R:.26,BODY_DROP:.42,REST:.75,HIST:6,FRICTION:2.6};
const V=new THREE.Vector3(),tA=new THREE.Vector3(),tB=new THREE.Vector3(),corr=new THREE.Vector3(),nrm=new THREE.Vector3(),vhist=[];
const mkHand=n=>({name:n,grip:null,last:new THREE.Vector3(),prev:new THREE.Vector3(),touch:false,inited:false,trigIn:0,gripIn:0,thumbIn:0,trig:0,grp:0,thumb:0});
const hands={left:mkHand('left'),right:mkHand('right')};
const grips=[0,1].map(i=>{const g=renderer.xr.getControllerGrip(i);rig.add(g);
  g.addEventListener('connected',e=>{const n=e.data&&e.data.handedness;g.userData.hand=n;if(hands[n]){hands[n].grip=g;hands[n].inited=false}});
  g.addEventListener('disconnected',()=>{const n=g.userData.hand;if(hands[n]&&hands[n].grip===g)hands[n].grip=null});return g});
function pushBox(c,r,x0,x1,y0,y1,z0,z1,out){
  const qx=Math.max(x0,Math.min(c.x,x1)),qy=Math.max(y0,Math.min(c.y,y1)),qz=Math.max(z0,Math.min(c.z,z1));
  const dx=c.x-qx,dy=c.y-qy,dz=c.z-qz,dist=Math.hypot(dx,dy,dz);
  if(dist>1e-6){const d=r-dist;if(d>0){out.x+=dx/dist*d;out.y+=dy/dist*d;out.z+=dz/dist*d}return d}
  const f=[c.x-x0,x1-c.x,c.y-y0,y1-c.y,c.z-z0,z1-c.z];let m=0;for(let i=1;i<6;i++)if(f[i]<f[m])m=i;const p=f[m]+r;
  if(m===0)out.x-=p;else if(m===1)out.x+=p;else if(m===2)out.y-=p;else if(m===3)out.y+=p;else if(m===4)out.z-=p;else out.z+=p;return p;
}
function solidPush(c,r,l,out){
  out.set(0,0,0);let depth=-9;
  let d=groundAt(l,c.x,c.z)-(c.y-r);depth=Math.max(depth,d);if(d>0)out.y+=d;
  const cx=Math.floor(c.x/S),cz=Math.floor(c.z/S),ch=at(l,cx,cz);
  if(ch!=='/'&&ch!=='^'){d=c.y+r-(LY[l]+ceilAt(l,c.x,c.z));depth=Math.max(depth,d);if(d>0)out.y-=d}
  for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)if(isWall(l,cx+dx,cz+dz))depth=Math.max(depth,pushBox(c,r,(cx+dx)*S,(cx+dx+1)*S,-1e3,1e3,(cz+dz)*S,(cz+dz+1)*S,out));
  const y0=LY[l];
  for(const b of colliders)if(b.l===l&&b.h>0&&c.x>b.x0-1&&c.x<b.x1+1&&c.z>b.z0-1&&c.z<b.z1+1)depth=Math.max(depth,pushBox(c,r,b.x0,b.x1,y0+(b.y||0),y0+b.h,b.z0,b.z1,out));
  return depth;
}
const hres={touch:false,x:0,y:0,z:0};
function handTest(p,l){const d=solidPush(p,GT.HAND_R,l,corr);hres.touch=d>-GT.TOL;hres.x=p.x+corr.x;hres.y=p.y+corr.y;hres.z=p.z+corr.z;return hres}
function resolveBody(l){
  let ground=false;
  const body=isMonLocal()?[[0,GT.HEAD_R],[MON.DROP,MON.R]]:[[0,GT.HEAD_R],[GT.BODY_DROP,GT.BODY_R]];
  for(let it=0;it<2;it++)for(const[off,r]of body){
    camera.getWorldPosition(hw);tA.set(hw.x,hw.y-off,hw.z);solidPush(tA,r,l,corr);
    if(corr.lengthSq()>1e-10){rig.position.add(corr);nrm.copy(corr).normalize();const vn=V.dot(nrm);if(vn<0)V.addScaledVector(nrm,-vn);if(nrm.y>.6)ground=true}}
  return ground;
}
function ctrlPos(h,out){rig.updateMatrixWorld(true);h.grip.getWorldPosition(out);if(isMonLocal()){camera.getWorldPosition(cpH);out.sub(cpH).multiplyScalar(MON.ARM).add(cpH)}return out}
function hapt(name,i,ms){try{const ss=renderer.xr.getSession();if(ss)for(const s of ss.inputSources)if(s.handedness===name){const a=s.gamepad&&s.gamepad.hapticActuators&&s.gamepad.hapticActuators[0];if(a&&a.pulse)a.pulse(Math.min(1,i),ms)}}catch(e){}}
function slap(h,sp){
  if(sp<.25)return;const v=Math.min(1,sp/3);hapt(h.name,.15+v*.85,25+v*45);
  if(ac){const t0=ac.currentTime,pan=h.name==='left'?-.35:.35,T=surfSnd(),l0=levelOf(pos.y),sf=surfAt(l0,h.last.x,h.last.z),st=sf==='water'?(sample('stwater')||sample('splash')):surfSample(sf,l0),smp=sample(onWater()?'splash':'slap');
    if(st)playStep(st,(.3+v*.8)*(sf==='carpet'?.55:1),pan,1.05+Math.random()*.2-v*.12,null,sf==='carpet'?900:0);
    if(smp)playSample(smp,(.25+v*.75)*(st?.45:1),pan,.9+Math.random()*.2);
    else if(!st){const s=src(),f=bq('bandpass',Math.min(4000,T.f*.6+v*900),.9);s.connect(f);env(f,.08+v*.5,.0015,.06+v*.05,t0).connect(out(.4,pan));s.start(t0,Math.random()*1.5,.15);
      const k=ac.createOscillator();k.frequency.setValueAtTime(140+v*60,t0);k.frequency.exponentialRampToValueAtTime(60,t0+.07);env(k,.05+v*.25,.002,.08,t0).connect(out(.25,pan));k.start(t0);k.stop(t0+.1)}
    if(onWater()){const w=src(),f2=bq('lowpass',1300,1);w.connect(f2);env(f2,.2+v*.4,.005,.3,t0).connect(out(.5,pan));w.start(t0,Math.random()*1.5,.35)}}
  if(running&&!hidden)hear(sp<.8?2:sp<2?8:16);
}
let bodySpeed=0;
function updateGT(dt){
  if(vrPending){vrPending=false;vrPlace()}
  const l=levelOf(pos.y),hl=Object.values(hands).filter(h=>h.grip);
  {const tv=dzn(xrSt?xrSt.turn:0);if(tv){turnRig(-tv*Math.abs(tv)*TURN_SPEED*dt);vhist.length=0;for(const h of hl)h.inited=false}}
  V.y-=GT.GRAV*dt;rig.position.addScaledVector(V,dt);
  let n=0;tB.set(0,0,0);
  for(const h of hl){ctrlPos(h,tA);if(!h.inited){h.last.copy(tA);h.prev.copy(tA);h.inited=true;h.touch=false}
    const r=handTest(tA,l);
    if(r.touch){if(h.touch){tB.x+=h.last.x-tA.x;tB.y+=h.last.y-tA.y;tB.z+=h.last.z-tA.z}else{tB.x+=r.x-tA.x;tB.y+=r.y-tA.y;tB.z+=r.z-tA.z}n++}}
  if(n){tB.multiplyScalar(1/n);V.set(0,0,0);rig.position.add(tB)}
  const ground=resolveBody(l);
  let anyTouch=false;
  for(const h of hl){ctrlPos(h,tA);const r=handTest(tA,l),sp=h.prev.distanceTo(tA)/Math.max(dt,1e-3);h.prev.copy(tA);
    if(r.touch){if(!h.touch)slap(h,sp);h.last.set(r.x,r.y,r.z);h.touch=true;anyTouch=true}else{h.last.copy(tA);h.touch=false}
    if(h.last.distanceTo(tA)>GT.UNSTICK){h.last.copy(tA);h.touch=false}}
  vhist.push({x:rig.position.x,y:rig.position.y,z:rig.position.z,dt});if(vhist.length>GT.HIST)vhist.shift();
  bodySpeed=0;
  if(vhist.length>1){let T=0;for(let i=1;i<vhist.length;i++)T+=vhist[i].dt;const a=vhist[0],b=vhist[vhist.length-1];
    if(T>0){tA.set((b.x-a.x)/T,(b.y-a.y)/T,(b.z-a.z)/T);bodySpeed=tA.length();
      if(anyTouch&&bodySpeed>GT.LIMIT){const mon=isMonLocal(),cap=GT.MAX_JUMP*(mon?1.75:1);V.copy(tA).multiplyScalar(Math.min(GT.MULT*(mon?1.2:1),cap/bodySpeed))}}}
  if(ground&&!anyTouch){const f=Math.exp(-GT.FRICTION*dt);V.x*=f;V.z*=f}
  camera.getWorldPosition(hw);yaw=headYaw();pos.set(hw.x,hw.y-restH(),hw.z);
  if(hw.y<-4||hw.y>Math.max(...LY)+44){pos.set(SPAWN.x,SPAWN.y,SPAWN.z);vrPlace()}
  const lvl=bodySpeed<.3?0:bodySpeed<1.2?1:bodySpeed<3.5?2:3;curNoise=[0,3.5,11,26][lvl]*(lvl?wetK():1);setNoise(Math.min(3,lvl+(lvl&&onWater()?1:0)));
  findSpot(levelOf(pos.y));vrPrompt=spotPrompt('A');
  drawPlayer(dt);termTouch();monsterGrabVR();
}

/* ---------- skinned limbs: a chain of bones with one smooth skin wrapped around it ---------- */
const _q=new THREE.Quaternion(),_q2=new THREE.Quaternion(),_v=new THREE.Vector3(),_v2=new THREE.Vector3();
// lens: bone lengths; radiusFn(u) gives the skin radius along the whole chain (u = 0..1)
function skinnedTube(lens,radiusFn,mat,radial=18,ringsPerBone=10){
  const total=lens.reduce((a,b)=>a+b,0),starts=[];let acc=0;for(const L of lens){starts.push(acc);acc+=L}
  const bones=[];let parent=null;
  for(let i=0;i<=lens.length;i++){const b=new THREE.Bone();b.position.y=i===0?0:lens[i-1];if(parent)parent.add(b);bones.push(b);parent=b}
  const rings=lens.length*ringsPerBone,pos=[],nor=[],uv=[],si=[],sw=[],idx=[];
  for(let r=0;r<=rings;r++){
    const u=r/rings,y=u*total,rad=radiusFn(u);let bi=0;while(bi<lens.length-1&&y>starts[bi+1])bi++;
    const lu=(y-starts[bi])/lens[bi];let b1=bi,w1=0;
    // vertices near a joint are shared between both bones, so the skin bends smoothly instead of creasing
    if(lu>.7&&bi<lens.length-1){b1=bi+1;w1=(lu-.7)/.6}else if(lu<.3&&bi>0){b1=bi-1;w1=(.3-lu)/.6}
    for(let a=0;a<=radial;a++){const th=a/radial*Math.PI*2,c=Math.cos(th),s=Math.sin(th);
      pos.push(c*rad,y,s*rad);nor.push(c,0,s);uv.push(a/radial,u*2);si.push(bi,b1,0,0);sw.push(1-w1,w1,0,0)}}
  for(let r=0;r<rings;r++)for(let a=0;a<radial;a++){const i=r*(radial+1)+a,j=i+radial+1;idx.push(i,j,i+1,j,j+1,i+1)}
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(nor,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  g.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));g.setIndex(idx);
  const mesh=new THREE.SkinnedMesh(g,mat);mesh.add(bones[0]);mesh.bind(new THREE.Skeleton(bones));mesh.frustumCulled=false;mesh.castShadow=true;
  return{mesh,bones,lens,pq:new THREE.Quaternion()};
}
// put the chain's joints on world points pts[0..n] (the skinned mesh itself stays at the world origin)
function poseChain(C,pts){
  for(let i=0;i<C.lens.length;i++){const b=C.bones[i];_v.subVectors(pts[i+1],pts[i]);const len=_v.length()||1e-4;_v.divideScalar(len);_q.setFromUnitVectors(UPV,_v);
    if(i===0){b.position.copy(pts[0]);b.quaternion.copy(_q)}
    else{_q2.copy(C.pq).invert();b.quaternion.copy(_q2).multiply(_q);_v2.subVectors(pts[i],pts[i-1]).applyQuaternion(_q2);b.position.copy(_v2)}
    C.pq.copy(_q)}
}
function armProfile(u,r1,r2,r3,r4,split,b1,b2){if(u<split){const k=u/split;return(r1+(r2-r1)*k)*(1+(b1-1)*Math.sin(Math.PI*k))}const k=(u-split)/(1-split);return(r3+(r4-r3)*k)*(1+(b2-1)*Math.sin(Math.PI*k))}

/* ---------- apes: the local player's body and every remote player ---------- */
// bright = the survivors' fur: light strands so the colour you pick stays vivid
// the survivors' (bright) fur is kept soft: fewer, fainter, longer strands and gentle patches, so it reads as smooth fur
function furTex(bright){const r=rng(17),[c,g]=mk(512,512);g.fillStyle=bright?'#e9e5df':'#a9a49c';g.fillRect(0,0,512,512);
  for(let i=0;i<120;i++)stain(g,r()*512,r()*512,20+r()*60,r()<.5?(bright?'rgba(170,166,160,':'rgba(70,64,58,'):'rgba(200,195,186,',bright?.12:.25);
  for(let i=0;i<(bright?8000:14000);i++){const x=r()*512,y=r()*512,a=1.5+(r()-.5)*(bright?.3:.5),l=bright?10+r()*18:5+r()*16,d=r();g.strokeStyle=bright?(d<.12?`rgba(110,104,98,${.06+r()*.1})`:d<.7?`rgba(205,200,192,${.12+r()*.18})`:`rgba(255,253,250,${.12+r()*.2})`):d<.45?`rgba(28,24,20,${.25+r()*.4})`:d<.85?`rgba(120,112,102,${.25+r()*.35})`:`rgba(240,236,228,${.2+r()*.3})`;
    g.lineWidth=bright?1.2+r()*1.6:.6+r()*1.1;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+Math.cos(a)*l*.5+(r()-.5)*3,y+Math.sin(a)*l*.5,x+Math.cos(a)*l,y+Math.sin(a)*l);g.stroke()}return c}
function skinTexA(){const r=rng(21),[c,g]=mk(256,256);g.fillStyle='#3b3430';g.fillRect(0,0,256,256);
  speck(g,r,6000,0,0,256,256,v=>v<.5?`rgba(14,11,9,${v*.5})`:`rgba(92,82,74,${(v-.5)*.4})`,1.6);
  g.strokeStyle='rgba(12,10,8,.55)';for(let i=0;i<90;i++){const x=r()*256,y=r()*256,l=8+r()*30;g.lineWidth=.6+r();g.beginPath();g.moveTo(x,y);g.bezierCurveTo(x+l*.3,y+(r()-.5)*5,x+l*.7,y+(r()-.5)*5,x+l,y+(r()-.5)*4);g.stroke()}return c}
const COLORS=[0x7a5236,0xb8352a,0xd9792a,0xd8b738,0x4f9e48,0x2aa2a8,0x3f66c8,0x8256c4,0xd2609c,0xcfcfcf];
const cRGB=c=>{c=Math.max(0,Math.min(999,c|0));return[(c/100|0)%10,(c/10|0)%10,c%10]},colHex=c=>{const[r,g,b]=cRGB(c),k=v=>Math.round(v*255/9);return k(r)<<16|k(g)<<8|k(b)};
const COLOR_NAMES=['brown','red','orange','yellow','green','teal','blue','purple','pink','white'];
const hex6=c=>'#'+c.toString(16).padStart(6,'0');
const furT=tex(furTex(),2,2),furTB=tex(furTex(true),2,2),faceT=tex(skinTexA());
const mFurBase=new THREE.MeshStandardMaterial({map:furTB,bumpMap:furT,bumpScale:.035,roughness:.85});
const mFace=new THREE.MeshStandardMaterial({map:faceT,bumpMap:faceT,bumpScale:.02,roughness:.52,color:0xffffff});
const mPalm=mFace;
const mCute=new THREE.MeshStandardMaterial({map:furTB,bumpMap:furT,bumpScale:.03,color:0x7d7b77,roughness:.92}),mCuteSk=mCute.clone();mCuteSk.skinning=true;
// an eyeball (r .054) with its dark iris cap facing forward (-Z)
const EYEB=new THREE.SphereGeometry(.054,28,20),IRIS=(()=>{const g=new THREE.SphereGeometry(.0545,28,12,0,Math.PI*2,0,.64);g.rotateX(-Math.PI/2);return g})(),mMouthIn=new THREE.MeshBasicMaterial({color:0x050404});
const mCrease=new THREE.MeshStandardMaterial({color:0x2e2c2a,roughness:.9}),mScl=new THREE.MeshStandardMaterial({color:0xf0ede6,roughness:.3}),SMZ=[-.1588,-.1605,-.1618,-.1628,-.1635,-.1638,-.164,-.1638,-.1635,-.1628,-.1618,-.1605,-.1588];
const SURV={eyes:[{p:[-.0595,.0425,-.1189],n:[-.1761,.1231,-.9766],r:[.0266,.0335,.0243]},{p:[.0595,.0425,-.1189],n:[.1769,.1211,-.9768],r:[.0266,.0335,.0243]}],
  mouth:[0,-.0269,-.1436],mouthA:.01618,hs:.5778,sw:.109,sd:.208,wrist:.0805,headTop:.228};
const mEyeB=new THREE.MeshBasicMaterial({color:0x070707}),mMouthCav=new THREE.MeshBasicMaterial({color:0x0a0303,morphTargets:true});
const mEyeG=new THREE.MeshStandardMaterial({color:0x020202,roughness:.12,metalness:0}),mShine=new THREE.MeshBasicMaterial({color:0xffffff});
const mNail=new THREE.MeshStandardMaterial({color:0x3c3632,roughness:.28,metalness:.05});
const mEye=new THREE.MeshStandardMaterial({color:0x2a160a,roughness:.06});
const mEyeW=new THREE.MeshStandardMaterial({color:0x2e2620,roughness:.3});
const mBand=new THREE.MeshStandardMaterial({color:0xc9c6b8,roughness:.8});
const mPupil=new THREE.MeshStandardMaterial({color:0x080505,roughness:.3});
const mClaw=new THREE.MeshStandardMaterial({color:0x1e1a14,roughness:.3,metalness:.1});
const mTooth=new THREE.MeshStandardMaterial({color:0xc8bc96,roughness:.35});
const clawGeo=new THREE.ConeGeometry(1,3.6,8);clawGeo.rotateX(-Math.PI/2);clawGeo.translate(0,0,-1.8);
// organic shapes: spheres with a gentle lumpy surface, so bodies read as flesh and muscle rather than balls
const SPHA=(()=>{const g=new THREE.SphereGeometry(1,40,28),p=g.attributes.position,v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*7.3+.5)*Math.sin(v.y*6.1+1.1)*Math.sin(v.z*6.7+2)*.5+Math.sin(v.x*15+v.y*13+v.z*5)*.2;v.multiplyScalar(1+n*.03);p.setXYZ(i,v.x,v.y,v.z)}
  g.computeVertexNormals();return g})();
function organic(sx,sy,sz,m,x,y,z,p){const s=new THREE.Mesh(SPHA,m);s.scale.set(sx,sy,sz);s.position.set(x,y,z);p.add(s);return s}
// hand tracking offset: tilt the fingers up toward the pointing ray and turn them slightly outward, so the wrist lines up with the real controller
const HAND_TILT=.3,HAND_YAW=.34,HAND_OUT=.018,HAND_SCALE=1;
function limbUnit(r1,r2,b){const pts=[];for(let i=0;i<=16;i++){const u=i/16;pts.push(new THREE.Vector2((r1+(r2-r1)*u)*(1+(b-1)*Math.sin(u*Math.PI)),u))}return new THREE.LatheGeometry(pts,20)}
const UPV=new THREE.Vector3(0,1,0),qT=new THREE.Quaternion(),eT=new THREE.Vector3(),wT=new THREE.Vector3(),sT=new THREE.Vector3(),pT=new THREE.Vector3(),pT2=new THREE.Vector3(),dT=new THREE.Vector3(),bA=new THREE.Vector3(),qY=new THREE.Quaternion(),fv=new THREE.Vector3(),tipV=new THREE.Vector3();
function seg(len,m,r=.019){const g=new THREE.Group(),b=new THREE.Mesh(SPH0,m);b.scale.set(r,r,len/2+.01);b.position.z=-len/2;g.add(b);return g}
/* ---------- sculpted models: made offline with our own SDF sculpting tool (smooth-blended shapes -> marching cubes -> smoothing -> auto skin weights), embedded below as compact arrays ---------- */
// a tiny raw-DEFLATE decoder, so the packed models unpack instantly with no library or async loading
function inflateRaw(src,outLen){
  const out=new Uint8Array(outLen);let ip=0,bb=0,bc=0,op=0;
  const bits=n=>{while(bc<n){bb|=(src[ip++]|0)<<bc;bc+=8}const v=bb&((1<<n)-1);bb>>>=n;bc-=n;return v};
  const build=(lens,n)=>{const cnt=new Uint16Array(16),offs=new Uint16Array(16),sym=new Uint16Array(n);for(let i=0;i<n;i++)cnt[lens[i]]++;cnt[0]=0;
    for(let i=1;i<16;i++)offs[i]=offs[i-1]+cnt[i-1];for(let i=0;i<n;i++)if(lens[i])sym[offs[lens[i]]++]=i;return{cnt,sym}};
  const dec=h=>{let code=0,first=0,idx=0;for(let l=1;l<16;l++){code|=bits(1);const c=h.cnt[l];if(code-c<first)return h.sym[idx+code-first];idx+=c;first+=c;first<<=1;code<<=1}throw new Error('bad code')};
  const LB=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],LE=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],
    DB=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],DE=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],
    ORD=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15];
  let last=0;
  while(!last){last=bits(1);const type=bits(2);
    if(type===0){bb=0;bc=0;const len=src[ip]|src[ip+1]<<8;ip+=4;out.set(src.subarray(ip,ip+len),op);ip+=len;op+=len;continue}
    let lit,dist;
    if(type===1){const l=new Uint8Array(288);l.fill(8,0,144);l.fill(9,144,256);l.fill(7,256,280);l.fill(8,280,288);lit=build(l,288);dist=build(new Uint8Array(30).fill(5),30)}
    else{const hl=bits(5)+257,hd=bits(5)+1,hc=bits(4)+4,cl=new Uint8Array(19);for(let i=0;i<hc;i++)cl[ORD[i]]=bits(3);const ch=build(cl,19),L=new Uint8Array(hl+hd);
      for(let i=0;i<hl+hd;){const s=dec(ch);if(s<16)L[i++]=s;else{let r,v=0;if(s===16){v=L[i-1];r=3+bits(2)}else if(s===17)r=3+bits(3);else r=11+bits(7);while(r--)L[i++]=v}}
      lit=build(L.subarray(0,hl),hl);dist=build(L.subarray(hl),hd)}
    for(;;){const s=dec(lit);if(s<256)out[op++]=s;else if(s===256)break;else{const k=s-257,len=LB[k]+bits(LE[k]),d=dec(dist),ds=DB[d]+bits(DE[d]);for(let i=0;i<len;i++,op++)out[op]=out[op-ds]}}}
  return out;
}

let MODEL_BYTES=null;
function modelData(name){const o=MODELS[name];if(!o)throw new Error('model "'+name+'" is missing: js/models.js on the site is older than js/game.js. Upload js/models.js too.');if(o.D)return o.D;
  if(!MODEL_BYTES){const b=atob(MODEL_Z),z=new Uint8Array(b.length);for(let i=0;i<b.length;i++)z[i]=b.charCodeAt(i);MODEL_BYTES=inflateRaw(z,MODEL_RAW)}
  const n=o.n,np=n*3,ni=o.t*3,B=MODEL_BYTES,a=o.o,pos=new Float32Array(np),idx=new Uint16Array(ni),Q=(1<<MODEL_BITS)-1;
  // positions and indices are stored as running differences, split into low and high byte planes (which compress far better)
  const acc=[0,0,0];for(let k=0;k<np;k++){const d=B[a+k]|B[a+np+k]<<8,c=k%3;acc[c]=(acc[c]+d)&65535;pos[k]=o.lo[c]+acc[c]/Q*o.ext[c]}
  const b0=a+np*2;let ai=0;for(let k=0;k<ni;k++){ai=(ai+(B[b0+k]|B[b0+ni+k]<<8))&65535;idx[k]=ai}
  // texture coordinates: a sphere or cylinder wrap, worked out from the shape
  const uv=new Float32Array(n*2),U=o.uv,backZ=/^[sb]/.test(name);
  for(let k=0;k<n;k++){const x=pos[k*3],y=pos[k*3+1],z=pos[k*3+2];
    if(U[0]==='s'){const dx=x-U[1],dy=y-U[2],dz=z-U[3],r=Math.hypot(dx,dy,dz)||1e-9;uv[k*2]=Math.atan2(dx,backZ?-dz:dz)/(2*Math.PI)+.5;uv[k*2+1]=Math.acos(Math.max(-1,Math.min(1,dy/r)))/Math.PI}
    else{uv[k*2]=Math.atan2(z,x)/(2*Math.PI)+.5;uv[k*2+1]=y/U[1]*3}}
  // skin weights: each point follows the four nearest bone segments, the closest one by far the most
  let si=null,sw=null;
  if(o.segs){si=new Uint16Array(n*4);sw=new Float32Array(n*4);const SG=o.segs,w=new Float64Array(SG.length);
    for(let k=0;k<n;k++){const px=pos[k*3],py=pos[k*3+1],pz=pos[k*3+2];
      SG.forEach(([A,Bp],q)=>{const bx=Bp[0]-A[0],by=Bp[1]-A[1],bz=Bp[2]-A[2],L=bx*bx+by*by+bz*bz||1e-9;let h=((px-A[0])*bx+(py-A[1])*by+(pz-A[2])*bz)/L;h=h<0?0:h>1?1:h;
        w[q]=Math.pow(Math.hypot(px-A[0]-h*bx,py-A[1]-h*by,pz-A[2]-h*bz)+.004,-7)});
      const top=[...w.keys()].sort((p,q)=>w[q]-w[p]).slice(0,4);let sum=0;for(const q of top)sum+=w[q];top.forEach((q,j)=>{si[k*4+j]=SG[q][2];sw[k*4+j]=w[q]/sum})}}
  if(name==='sArm'&&si)reshapeHand(pos,si,sw,o.bones);
  return o.D={pos,idx,uv,si,sw,g:o.g}}
// the survivor's hand: a smaller palm and longer fingers. Every point moves with the bones it is skinned to (blended by weight), and the
// finger and thumb joints move the same way, so the rig and the mesh stay in step.
function reshapeHand(pos,si,sw,B){const J=B.J,W=.93,PS=.8,PX=.95,PZ=.88,FL=1.32,TL=1.16,J0=J.map(j=>j.slice());
  const palm=(x,y,z)=>y>W?[x*PX,W+(y-W)*PS,z*PZ]:[x,y,z];
  const chains=[[3,4,5],[6,7,8],[9,10,11]].map((ch,ci)=>{const b=J0[ch[0]],tp=J0[ch[2]],d=[tp[0]-b[0],tp[1]-b[1],tp[2]-b[2]],L=Math.hypot(...d);
    return{set:ch,b,nb:palm(...b),d:d.map(v=>v/L),k:ci<2?FL:TL}});
  const fing=(C,x,y,z)=>{const r=[x-C.b[0],y-C.b[1],z-C.b[2]],a=r[0]*C.d[0]+r[1]*C.d[1]+r[2]*C.d[2],e=(C.k-1)*Math.max(0,a);
    return[C.nb[0]+r[0]+C.d[0]*e,C.nb[1]+r[1]+C.d[1]*e,C.nb[2]+r[2]*1.0+C.d[2]*e]};
  const T=(bone,x,y,z)=>{if(bone<=1)return[x,y,z];if(bone===2)return palm(x,y,z);for(const C of chains)if(C.set.includes(bone))return fing(C,x,y,z);return[x,y,z]};
  const n=pos.length/3;for(let k=0;k<n;k++){const x=pos[k*3],y=pos[k*3+1],z=pos[k*3+2];let ox=0,oy=0,oz=0;
    for(let j=0;j<4;j++){const w=sw[k*4+j];if(!w)continue;const q=T(si[k*4+j],x,y,z);ox+=q[0]*w;oy+=q[1]*w;oz+=q[2]*w}pos[k*3]=ox;pos[k*3+1]=oy;pos[k*3+2]=oz}
  for(const C of chains)for(const b of C.set){const q=fing(C,...J0[b]);J[b][0]=q[0];J[b][1]=q[1];J[b][2]=q[2]}}
const GEO={};
function makeGeo(pos,idx,uv,g,mirror,si,sw){
  let P=pos,I=idx;if(mirror){P=pos.slice();for(let k=0;k<P.length;k+=3)P[k]*=-1;I=idx.slice();for(let k=0;k<I.length;k+=3){const t=I[k+1];I[k+1]=I[k+2];I[k+2]=t}}
  const G2=new THREE.BufferGeometry();G2.setAttribute('position',new THREE.BufferAttribute(P,3));G2.setIndex(new THREE.BufferAttribute(I,1));G2.setAttribute('uv',new THREE.BufferAttribute(uv,2));
  if(si){G2.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));G2.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4))}
  for(const[st,c,r]of g)G2.addGroup(st,c,r);G2.computeVertexNormals();G2.computeBoundingSphere();return G2}
function modelGeo(name,mirror){const key=name+(mirror?'-m':'');if(GEO[key])return GEO[key];const D=modelData(name);return GEO[key]=makeGeo(D.pos,D.idx,D.uv,D.g,mirror,D.si,D.sw)}
// split a sculpt into two meshes at height yc (the survivor's body can be torn in half)
function splitGeo(name,yc){const key=name+'@'+yc;if(GEO[key])return GEO[key];const g0=modelGeo(name),P=g0.attributes.position.array,I=g0.index.array,out=[[],[]],grp=[[],[]];
  for(const gr of g0.groups){const s0=[out[0].length,out[1].length];for(let k=gr.start;k<gr.start+gr.count;k+=3){const cy=(P[I[k]*3+1]+P[I[k+1]*3+1]+P[I[k+2]*3+1])/3;out[cy<yc?1:0].push(I[k],I[k+1],I[k+2])}
    for(const w of[0,1])if(out[w].length>s0[w])grp[w].push([s0[w],out[w].length-s0[w],gr.materialIndex])}
  const mk2=w=>{const g=new THREE.BufferGeometry();for(const a in g0.attributes)g.setAttribute(a,g0.attributes[a]);g.setIndex(new THREE.BufferAttribute(new Uint16Array(out[w]),1));for(const[a,b,c]of grp[w])g.addGroup(a,b,c);g.computeBoundingSphere();return g};
  return GEO[key]=[mk2(0),mk2(1)]}
// a solid copy of just the hand, cut out of the arm, shown when an arm is torn off
function handGeo(mirror){const key='hand'+(mirror?'-m':'');if(GEO[key])return GEO[key];const D=modelData('sArm'),W=MODELS.sArm.bones.W,HB=[2,3,4,6,7,9,10],n=D.pos.length/3;
  const keep=new Int32Array(n).fill(-1),P=[],UV=[];let c=0;
  for(let k=0;k<n;k++)if(HB.includes(D.si[k*4])&&D.sw[k*4]>.59){keep[k]=c++;P.push(D.pos[k*3],D.pos[k*3+1]-W,D.pos[k*3+2]);UV.push(D.uv[k*2],D.uv[k*2+1])}
  const I=[],g=[];for(const[st,cnt,r]of D.g){const s0=I.length;for(let k=st;k<st+cnt;k+=3){const a=keep[D.idx[k]],b=keep[D.idx[k+1]],e=keep[D.idx[k+2]];if(a>=0&&b>=0&&e>=0)I.push(a,b,e)}if(I.length>s0)g.push([s0,I.length-s0,r])}
  return GEO[key]=makeGeo(new Float32Array(P),new Uint16Array(I),new Float32Array(UV),g,mirror)}
// one continuous skinned arm: shoulder, elbow, wrist, two fingers and a thumb all share a single skin, so the hand can never come loose from the wrist
// bones: 0 shoulder 1 elbow 2 wrist | 3-5 index | 6-8 middle | 9-11 thumb. Rest pose: arm along +Y, palm -X, thumb +Z (left arms are mirrored)
function sculptLimb(name,side,mats){modelData(name);const B=MODELS[name].bones,bones=[],mx=side<0?-1:1;
  B.J.forEach((j,i)=>{const b=new THREE.Bone(),p=B.par[i];if(p<0)b.position.set(j[0]*mx,j[1],j[2]);else{const q=B.J[p];b.position.set((j[0]-q[0])*mx,j[1]-q[1],j[2]-q[2]);bones[p].add(b)}bones.push(b)});
  const mesh=new THREE.SkinnedMesh(modelGeo(name,side<0),mats);mesh.add(bones[0]);mesh.bind(new THREE.Skeleton(bones));mesh.frustumCulled=false;mesh.castShadow=true;
  return{mesh,bones,L1:B.J[1][1],L2:B.J[2][1]-B.J[1][1]}}
const _m4=new THREE.Matrix4(),_bx=new THREE.Vector3(),_by=new THREE.Vector3(),_bz=new THREE.Vector3(),QS=new THREE.Quaternion(),QE=new THREE.Quaternion(),QI=new THREE.Quaternion();
// rotation whose +Y runs a->b, with its +X as close to xHint as possible (so the forearm twists with the wrist instead of pinching)
function frameQ(out,a,b,xHint){_by.subVectors(b,a);const l=_by.length();if(l<1e-6)_by.set(0,1,0);else _by.divideScalar(l);
  _bx.copy(xHint).addScaledVector(_by,-xHint.dot(_by));if(_bx.lengthSq()<1e-6){_bx.set(0,0,1).cross(_by)}_bx.normalize();_bz.crossVectors(_bx,_by);_m4.makeBasis(_bx,_by,_bz);return out.setFromRotationMatrix(_m4)}
// S,E,W = shoulder, elbow, wrist in world space; QW = wrist rotation; sc = overall size. Bones stretch to fit, so the hand lands exactly on its target.
const _hxv=new THREE.Vector3();
function poseLimb(C,S,E,W,QW,sc){const b=C.bones;_hxv.set(1,0,0).applyQuaternion(QW);frameQ(QS,S,E,_hxv);frameQ(QE,E,W,_hxv);
  b[0].position.copy(S);b[0].quaternion.copy(QS);b[0].scale.setScalar(sc);
  b[1].position.set(0,S.distanceTo(E)/sc,0);QI.copy(QS).invert();b[1].quaternion.copy(QI).multiply(QE);
  b[2].position.set(0,E.distanceTo(W)/sc,0);QI.copy(QE).invert();b[2].quaternion.copy(QI).multiply(QW)}
function curlLimb(C,side,ci,cm,th){const B=C.bones;B[3].rotation.z=side*ci;B[4].rotation.z=side*ci*1.3;B[6].rotation.z=side*cm;B[7].rotation.z=side*cm*1.3;
  B[9].rotation.set(-th*.55,0,side*(.12+th*.45));B[10].rotation.z=side*th*.8}
function buildArm(A,side,mon,name,mats){
  const limb=sculptLimb(name||(mon?'mArm':'sArm'),side,mats||(mon?MON_SK:[A.furSk,mCuteSk,mCuteSk,mCuteSk]));A.g.add(limb.mesh);
  const hand=new THREE.Group();A.g.add(hand);let rigid=null;
  // a solid copy of the hand, only shown when the arm is torn off
  if(!mon){rigid=new THREE.Mesh(handGeo(side<0),[A.fur,mCute,mCute,mCute]);rigid.visible=false;hand.add(rigid)}
  if(!mon&&side>0){const band=new THREE.Mesh(new THREE.TorusGeometry(SURV.wrist+.002,.008,8,28),mBand);band.rotation.x=Math.PI/2;band.position.y=-.012;hand.add(band);
    hand.userData.band=[band,box(.015,.02,.03,new THREE.MeshStandardMaterial({color:0x8a1d14,roughness:.6}),SURV.wrist+.016,-.012,0,hand)]}
  return{side,limb,chain:limb,hand,rigid,tip:limb.bones[5],trig:0,grp:0,thumb:0,sp:new THREE.Vector3(),jS:new THREE.Vector3(),jE:new THREE.Vector3(),jW:new THREE.Vector3()};
}
// a copy of a material that can have up to four bullet tunnels cut through it (in the mesh's own space), with raw flesh around each hole
const FACE_T=(()=>{const W=512,[c,g]=mk(W,W),X=x=>(x+.16)/.32*W,Y=y=>(.195-y)/.32*W;
  const ft=furTex(true);g.drawImage(ft,0,0,W,W);
  return tex(c)})();
const mFaceBase=new THREE.MeshStandardMaterial({map:FACE_T,bumpMap:furT,bumpScale:.02,color:0x7d7b77,roughness:.92});
// the face material: the bullet-hole shader, plus the painted face projected flat onto the front of the head
function faceHoleMat(){const m=holeMat(mFaceBase),pre=m.onBeforeCompile;m.onBeforeCompile=(sh,r)=>{pre(sh,r);
  sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','vec4 texelColor=texture2D(map,vec2((vObj.x+.16)/.32,(vObj.y+.125)/.32));texelColor=mapTexelToLinear(texelColor);diffuseColor*=texelColor;')};
  m.customProgramCacheKey=()=>'hush-hole-face';return m}
// procedural wet flesh for the inside of a body (object space): muscle fibres, fat marbling, dark blood pockets
const FLESHGLSL='float fh(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}\n'+
 'float fvn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(fh(i),fh(i+vec3(1,0,0)),f.x),mix(fh(i+vec3(0,1,0)),fh(i+vec3(1,1,0)),f.x),f.y),mix(mix(fh(i+vec3(0,0,1)),fh(i+vec3(1,0,1)),f.x),mix(fh(i+vec3(0,1,1)),fh(i+vec3(1,1,1)),f.x),f.y),f.z);}\n'+
 'vec3 fleshC(vec3 p){float w=fvn(p*38.)*5.;float fib=.5+.5*sin(p.y*230.+w+p.x*40.);float n=fvn(p*95.);vec3 c=mix(vec3(.16,.008,.006),vec3(.46,.035,.025),fib*.65+n*.35);'+
 'float fat=smoothstep(.66,.8,fvn(p*16.+3.7));c=mix(c,vec3(.72,.55,.3),fat*.85);c=mix(c,vec3(.06,0.,0.),smoothstep(.6,.85,fvn(p*8.+9.))*.7);c+=vec3(.25,.2,.18)*smoothstep(.93,.99,fvn(p*60.+1.))*.4;return c;}\n';
function holeMat(base){const m=base.clone();m.side=THREE.DoubleSide;const U={hA:{value:[0,1,2,3].map(()=>new THREE.Vector3())},hB:{value:[0,1,2,3].map(()=>new THREE.Vector3())},hR:{value:[0,0,0,0]}};m.userData.H=U;
  m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,U);
    sh.vertexShader='varying vec3 vObj;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvObj=position;');
    sh.fragmentShader='varying vec3 vObj;uniform vec3 hA[4];uniform vec3 hB[4];uniform float hR[4];\nfloat hseg(vec3 p,vec3 a,vec3 b){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/max(dot(ba,ba),1e-6),0.,1.);return length(pa-ba*h);}\n'+FLESHGLSL+
      sh.fragmentShader.replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\nfloat gore=0.;for(int i=0;i<4;i++){if(hR[i]>0.){float d=hseg(vObj,hA[i],hB[i]);if(d<hR[i])discard;gore=max(gore,1.-smoothstep(hR[i],hR[i]*2.,d));}}')
      .replace('#include <alphamap_fragment>','#include <alphamap_fragment>\nfloat inner=gl_FrontFacing?0.:1.;if(inner>.5||gore>0.){vec3 fc=fleshC(vObj);diffuseColor.rgb=mix(diffuseColor.rgb,fc,max(inner,gore*.95));}')
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(inner>.5||gore>.25)roughnessFactor=.2;')};
  m.customProgramCacheKey=()=>'hush-hole';return m}
// the survivor's real mouth: a morph that drops the lower lip and chin and lifts the upper lip a little (same shape as the
// "Open" shape key in Survivor.blend); voice chat drives it
function mouthMorph(g){if(g.morphAttributes.position)return;const P=g.attributes.position.array,n=P.length/3,I=g.index.array,s=SURV.hs,[,My,Mz]=SURV.mouth,A=SURV.mouthA;
  const ss=(e0,e1,x)=>{const t=Math.max(0,Math.min(1,(x-e0)/(e1-e0)));return t*t*(3-2*t)},pocket=new Uint8Array(n);
  for(const gr of g.groups)if(gr.materialIndex===2)for(let k=gr.start;k<gr.start+gr.count;k++){const v=I[k];if(Math.abs(P[v*3])<.14*s&&Math.abs(P[v*3+1]-My)<.03*s)pocket[v]=1}
  const D=new Float32Array(n*3);
  for(let v=0;v<n;v++){const x=P[v*3],y=P[v*3+1],z=P[v*3+2],lat=1-ss(.45,1.25,Math.abs(x)/(.118*s));if(lat<=0||z>Mz+.09*s)continue;const dz=y-My;
    if(pocket[v]){const w=ss(-.004*s,.004*s,dz);D[v*3+1]=lat*(w*.28*A-(1-w)*A);continue}
    if(z>Mz+.06*s)continue;
    if(dz<0){const d=lat*A*(1-ss(-.005*s,-.17*s,dz));D[v*3+1]=-d;D[v*3+2]=.25*d}else D[v*3+1]=lat*.28*A*(1-ss(0,.045*s,dz))}
  for(let v=0;v<n;v++){D[v*3]+=P[v*3];D[v*3+1]+=P[v*3+1];D[v*3+2]+=P[v*3+2]}
  g.morphAttributes.position=[new THREE.BufferAttribute(D,3)]}
function buildApe(withHead,ci){
  const fur=mFurBase.clone(),furSk=mFurBase.clone();furSk.skinning=true;
  const A={g:new THREE.Group(),fur,furSk,tear:null,bodyYaw:0,head:null,tag:null,tagC:null,key:'',sw:SURV.sw,sd:SURV.sd};scene.add(A.g);
  const torso=new THREE.Group();A.g.add(torso);A.torso=torso;
  // a round, chubby little ape body (sculpted), fur takes the player's colour
  const hfT=holeMat(fur),hsT=holeMat(mCute);A.holeT=[hfT,hsT];A.furX=[hfT];
  {const[up,lo]=splitGeo('sBody',-.04);A.upper=new THREE.Mesh(up,[hfT,hsT,hsT,hsT]);torso.add(A.upper);A.lower=new THREE.Mesh(lo,[hfT,hsT,hsT,hsT]);torso.add(A.lower)}
  if(withHead){const h=new THREE.Group();h.scale.setScalar(1.35);A.g.add(h);A.head=h;
    // big round head, ears, light face and huge glossy eyes
    const hfH=holeMat(fur),hsH=faceHoleMat();hfH.morphTargets=hsH.morphTargets=true;A.holeH=[hfH,hsH];A.furX.push(hfH);const hg=modelGeo('sHead');mouthMorph(hg);A.headMesh=new THREE.Mesh(hg,[hfH,hsH,mMouthCav,hsH]);A.headMesh.morphTargetInfluences=[0];h.add(A.headMesh);
    // round black eyes in carved sockets with a thin white rim; talking makes them grow and pop out
    A.eyes=[];for(const E0 of SURV.eyes){
      const sock=new THREE.Group(),n=new THREE.Vector3(...E0.n).normalize();sock.position.set(...E0.p);sock.quaternion.setFromUnitVectors(_v.set(0,0,-1),n);h.add(sock);
      const ball=new THREE.Group();sock.add(ball);const[rx,ry,rd]=E0.r;
      blob(rx,ry,rd,mScl,0,0,0,ball);blob(rx*.95,ry*.95,rd*.96,mEyeB,0,0,-.0032,ball);
      A.eyes.push({sock,ball,base:sock.position.clone(),n,q:new THREE.Quaternion(),tq:new THREE.Quaternion()})}
    A.mouthO=blob(.04,.004,.012,mMouthIn,0,SURV.mouth[1],SURV.mouth[2],h);A.mouthO.visible=false;A.tk=0;A.gazeT=0;A.gazeP=new THREE.Vector3()
addNeck(A,[0,.26,.0],[0,-.03,.0],.12,.11,furSk);A.td=.47;
    const[c]=mk(256,64);A.tagC=c;A.tag=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(c),transparent:true,depthWrite:false,fog:false}));A.tag.scale.set(.48,.12,1);A.g.add(A.tag)}
  A.arms={right:buildArm(A,1),left:buildArm(A,-1)};
  setApeLook(A,ci,'');A.g.traverse(o=>{if(o.isMesh)o.castShadow=true});return A;
}
// cr = the creator (gold CREATOR nametag), gold = the creator's golden metal fur
function setApeLook(A,ci,name,cr,gold){
  const ms=[A.fur,A.furSk,...(A.furX||[])];
  for(const m of ms){if(!m||!m.color)continue;const g2=!!gold;if(m.userData.r0===undefined){m.userData.r0=m.roughness;m.userData.map0=m.map;m.userData.bump0=m.bumpMap||null;m.userData.nor0=m.normalMap||null}
    if(g2)m.color.setRGB(1,.74,.3);else m.color.setHex(colHex(ci));
    // 24 karat: polished solid metal, no fur strands at all
    if(m.userData.gold!==g2){m.userData.gold=g2;m.metalness=g2?1:0;m.roughness=g2?.14:m.userData.r0;m.map=g2?null:m.userData.map0;m.bumpMap=g2?null:m.userData.bump0;m.normalMap=g2?null:m.userData.nor0;
      m.envMap=g2?COSENV:null;m.envMapIntensity=g2?1.7:1;m.needsUpdate=true}}
  const key=ci+'|'+name+'|'+(cr?1:0)+(gold?1:0);if(!A.tag||key===A.key)return;A.key=key;
  const g=A.tagC.getContext('2d');g.clearRect(0,0,256,64);
  if(cr){g.fillStyle='rgba(24,14,0,.78)';g.fillRect(6,4,244,56);g.strokeStyle='#f2c44a';g.lineWidth=3;g.strokeRect(7.5,5.5,241,53);
    g.font='bold 14px "Courier New", monospace';g.fillStyle='#ffd86a';g.textAlign='center';g.fillText('\u2605 CREATOR \u2605',128,21);
    g.font='26px "Special Elite", monospace';g.fillStyle='#fff1c4';g.fillText(name,128,49,224)}
  else{g.fillStyle='rgba(0,0,0,.6)';g.fillRect(8,10,240,44);g.fillStyle=hex6(colHex(ci));g.fillRect(8,10,12,44);
    g.font='30px "Special Elite", monospace';g.fillStyle='#e8eadf';g.textAlign='center';g.fillText(name,136,42,216)}
  A.tag.material.map.needsUpdate=true;
}
function orient(mesh,a,b){dT.subVectors(b,a);const len=dT.length()||1e-3;mesh.position.copy(a);mesh.quaternion.setFromUnitVectors(UPV,dT.divideScalar(len));mesh.scale.set(1,len,1)}
function ik(S,W,a,b,pole,E){dT.subVectors(W,S);let d=dT.length()||1e-3;dT.divideScalar(d);d=Math.min(Math.max(d,Math.abs(a-b)+.01),a+b-.001);
  const x=(a*a-b*b+d*d)/(2*d),y=Math.sqrt(Math.max(0,a*a-x*x));pT.copy(pole).addScaledVector(dT,-pole.dot(dT)).normalize();E.copy(S).addScaledVector(dT,x).addScaledVector(pT,y)}
// pose one arm: shoulder S to hand H {p,q,trig,grp,thumb}; Rx,Rz = the body's right vector
const QRX=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),-Math.PI/2),_eu=new THREE.Euler(),QW=new THREE.Quaternion();
// Holding a Touch controller in a relaxed fist, the grip's -Z (where the sculpted fingers point) runs up through the fist.
// Pitch every hand forward around the controller's X so fingers point ahead like in Gorilla Tag / GILLA.
// This only turns the drawn hands: the physics still uses the controller positions, so pushing off the ground is unchanged.
// Which way is "forward" is read once from the controller's pointing ray (it points ahead when the controller is held normally).
const HAND_PITCH=72*Math.PI/180,HPQ=new THREE.Quaternion(),_hpA=new THREE.Quaternion(),_hpB=new THREE.Quaternion(),_hpV=new THREE.Vector3();let hpSign=-1,hpKnown=false;
function handPitchQ(){
  if(!hpKnown&&inVR)for(const k of['right','left']){const h=hands[k],c=ctrls.find(x=>x.userData.hand===k);if(!h||!h.grip||!c)continue;
    h.grip.getWorldQuaternion(_hpA);c.getWorldQuaternion(_hpB);_hpV.set(0,0,-1).applyQuaternion(_hpB).applyQuaternion(_hpA.invert());
    if(Math.abs(_hpV.y)>.15){hpSign=_hpV.y<0?-1:1;hpKnown=true;break}}
  return HPQ.setFromAxisAngle(_hpV.set(1,0,0),hpSign*HAND_PITCH)}
function poseArm(A,R,S,H,dt,Rx,Rz){
  // wrist rotation = controller rotation, with the small tilt/yaw offset, turned so the sculpted hand's fingers run along the controller's pointing direction
  _eu.set(HAND_TILT,R.side*HAND_YAW,0);_q.setFromEuler(_eu);QW.copy(H.q);if(H!==synthH&&!H.ai)QW.multiply(handPitchQ());QW.multiply(_q).multiply(QRX);
  const k=A.mon?1.55:1;_v.set(0,1,0).applyQuaternion(QW);_v2.set(1,0,0).applyQuaternion(H.q);
  wT.copy(H.p).addScaledVector(_v,-.055*k).addScaledVector(_v2,R.side*HAND_OUT);
  bA.set(0,0,1).applyQuaternion(H.q);pT2.set(bA.x*1.3+Rx*R.side*.5,bA.y*1.3-.35,bA.z*1.3+Rz*R.side*.5);
  const a=R.limb.L1,b=R.limb.L2;ik(S,wT,a,b,pT2,eT);if(S.distanceTo(wT)>a+b)eT.lerpVectors(S,wT,a/(a+b));
  R.jS.copy(S);R.jE.copy(eT);R.jW.copy(wT);poseLimb(R.limb,S,eT,wT,QW,1);R.hand.position.copy(wT);R.hand.quaternion.copy(QW);
  const sm=Math.min(1,dt*18);R.trig+=((H.trig||0)-R.trig)*sm;R.grp+=((H.grp||0)-R.grp)*sm;R.thumb+=((H.thumb||0)-R.thumb)*sm;
  curlLimb(R.limb,R.side,.12+R.trig*1.15,.12+R.grp*1.2,R.thumb);
}
const synthH={p:new THREE.Vector3(),q:new THREE.Quaternion(),trig:0,grp:0,thumb:0};
// pose an ape: hp = head position, yw = facing, HL/HR = hands {p,q,trig,grp,thumb} or null; synth = make resting hands when a player has none
// GILLA-style face: the louder you talk the wider your mouth opens (black inside) and the bigger your eyes grow and pop out;
// the eyes look at whoever is nearest, and glance about when nobody is
const _gz=new THREE.Vector3(),_gz2=new THREE.Vector3(),_gm=new THREE.Matrix4();
function faceAnim(A,dt){const lv=A.talkLvl||0,k=Math.max(0,Math.min(1,(lv-.012)/.11));A.tk+=(k-A.tk)*Math.min(1,dt*(k>A.tk?22:9));const tk=A.tk;
  A.mouthO.visible=false;if(A.headMesh.morphTargetInfluences)A.headMesh.morphTargetInfluences[0]=Math.min(1,tk*1.25);
  A.gazeT-=dt;if(A.gazeT<=0){A.gazeT=.6+Math.random()*2.2;let best=null,bd=7;A.head.getWorldPosition(_gz);
    const cand=[];camera.getWorldPosition(_gz2);cand.push(_gz2.clone());for(const B of allApes())if(B!==A&&B.head&&B.g.visible)cand.push(B.head.position.clone());
    for(const c of cand){const d=c.distanceTo(_gz);if(d>.3&&d<bd){bd=d;best=c}}
    if(best&&Math.random()<.8)A.gazeP.copy(best);else{A.head.localToWorld(A.gazeP.set((Math.random()-.5)*1.6,(Math.random()-.5)*.8,-2))}}
  for(const E of A.eyes){E.sock.scale.setScalar(1+tk*.16);E.sock.position.copy(E.base).addScaledVector(E.n,tk*.007);
    // turn the eyeball toward the target, at most ~30 degrees
    }}
const _lpv=new THREE.Vector3();
function lookPitch(){if(inVR){camera.getWorldDirection(_lpv);return Math.asin(Math.max(-1,Math.min(1,_lpv.y)))}return pitch}
function poseApe(A,hp,yw,dt,HL,HR,synth){
  let dy=yw-A.bodyYaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));A.bodyYaw+=dy*Math.min(1,dt*4);
  const c=Math.cos(A.bodyYaw),s=Math.sin(A.bodyYaw),Rx=c,Rz=-s,Fx=-s,Fz=-c,sw=A.sw||.22,sd=A.sd||.3,td=A.td||.5;
  // looking down tips the head down and slides the body back under it, so your own body never blocks the view
  const lp=Math.max(-1.25,Math.min(.9,A.pitch||0)),dn=Math.min(1,Math.max(0,-lp)/1.1),bk=.08+.3*dn;
  A.torso.position.set(hp.x-Fx*bk,hp.y-td-.05*dn,hp.z-Fz*bk);A.torso.rotation.set(0,A.bodyYaw,0);
  const cut=A.cut||{};if(A.head&&!cut.head){A.head.position.copy(hp);A.head.rotation.order='YXZ';A.head.rotation.set(lp*.85,yw,0);if(A.tag)A.tag.position.set(hp.x,hp.y+.44,hp.z);if(A.eyes)faceAnim(A,dt)}
  for(const k of['right','left']){if(cut[k])continue;const R=A.arms[k];let H=k==='right'?HR:HL;
    if(!H&&synth){synthH.p.set(hp.x+Rx*R.side*.3+Fx*.14,hp.y-.55,hp.z+Rz*R.side*.3+Fz*.14);synthH.q.setFromAxisAngle(UPV,yw);synthH.trig=synthH.grp=synthH.thumb=0;H=synthH}
    const on=!!H;R.chain.mesh.visible=R.hand.visible=on;R.lastH=H;R.lastOn=on;if(!on)continue;
    sT.set(hp.x+Rx*R.side*sw-Fx*(bk-.05),hp.y-sd-.05*dn,hp.z+Rz*R.side*sw-Fz*(bk-.05));poseArm(A,R,sT,H,dt,Rx,Rz);
  }
  poseNeck(A);
  (A.hp=A.hp||new THREE.Vector3()).copy(hp);A.posed=true;if(A.glb)hglbPose(A);if(A.sglb)sglbPose(A);
}
// a neck: skinned fur from inside the top of the body to inside the bottom of the head, so the head never floats.
// b = point in the torso, t = point in the head (their own spaces), r0/r1 = radius at the body / at the head
function addNeck(A,b,t,r0,r1,mat){A.neck={b:new THREE.Vector3(...b),t:new THREE.Vector3(...t),r0,r1,mat,C:null,max:0}}
const _nk=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()],_nu=new THREE.Vector3();
function poseNeck(A){const N=A.neck;if(!N||!A.head)return;A.torso.updateWorldMatrix(true,false);A.head.updateWorldMatrix(true,false);
  const p0=A.torso.localToWorld(_nk[0].copy(N.b)),p2=A.head.localToWorld(_nk[2].copy(N.t)),d=p0.distanceTo(p2);
  if(!N.C){if(d<1e-3)return;const L=d/2,r0=N.r0,r1=N.r1;N.C=skinnedTube([L,L],u=>(r0+(r1-r0)*u)*(1-.07*Math.sin(Math.PI*u)),N.mat,16,5);N.C.mesh.castShadow=true;A.g.add(N.C.mesh);N.max=d*1.9+.05}
  const off=(A.cut&&A.cut.head)||A.tear||d>N.max||!A.head.visible;N.C.mesh.visible=!off;if(off)return;
  // the middle bends forward a little, like a real neck carrying a heavy head
  _nu.set(0,1,0).transformDirection(A.torso.matrixWorld);_nk[1].lerpVectors(p0,p2,.5).addScaledVector(_nu,d*.08);poseChain(N.C,_nk)}
function hideNeck(A){if(A&&A.neck&&A.neck.C)A.neck.C.mesh.visible=false}
const LA=buildApe(false,0),PM=LA.g;PM.visible=false;const ARMS=LA.arms;

/* ---------- cosmetics: hats and face things, a wardrobe in the lobby, and a real mirror ---------- */
const mGold=M_(0xd8a83a,.3,.9),mBlack=M_(0x141414,.5),mWhite=M_(0xf2f0ea,.8),mPink=M_(0xf2a0b8,.7),mKnit=M_(0x2a6a9a,.95),mBrown=M_(0x6a4426,.85),mLens=M_(0x101418,.1,.5),mGem=M_(0x2a7aff,.1,.3,{emissive:0x0a2266}),
  mHaloC=new THREE.MeshBasicMaterial({color:0xffe27a,toneMapped:false}),mManq=M_(0xd8c8b0,.6),mCapR=M_(0xe83a3a,.6),mCapB=M_(0x2a5ac8,.6),mYel=M_(0xffd23a,.5),mBlushC=M_(0xff8aa0,.8,0,{transparent:true,opacity:.7});
const partyT=(()=>{const[c,g]=mk(64,64);for(let i=0;i<8;i++){g.fillStyle=i%2?'#ffd23a':'#e83a6a';g.fillRect(0,i*8,64,8)}return tex(c)})(),mParty=new THREE.MeshStandardMaterial({map:partyT,roughness:.6});
/* cosmetics, made to fit: the survivor's head, torso and wrists are measured from the real model when the game loads,
   and every item is built to follow those surfaces, with real-looking materials (knit, felt, twill, leather, metal, glass) */
const COSFIT=(()=>{
  // polar fit: for each height, the outward distance of the surface at each angle around an upright axis
  function polar(P,yk,ax,az,zc,NY,NA,y0,y1,keep){const R=new Float32Array(NY*NA).fill(-1);
    for(let i=0;i<P.length;i+=3){if(keep&&!keep(i/3))continue;const y=P[i+yk];if(y<y0||y>y1)continue;const x=P[i+ax],z=P[i+az]-zc,r=Math.hypot(x,z),a=(Math.atan2(x,-z)+Math.PI*2)%(Math.PI*2);
      const iy=Math.min(NY-1,Math.floor((y-y0)/(y1-y0)*NY)),ia=Math.floor(a/(Math.PI*2)*NA)%NA,k=iy*NA+ia;if(r>R[k])R[k]=r}
    for(let pass=0;pass<40;pass++){let miss=0;for(let iy=0;iy<NY;iy++)for(let ia=0;ia<NA;ia++){const k=iy*NA+ia;if(R[k]>=0)continue;miss++;let s=0,n=0;
      for(const[dy,da]of[[0,1],[0,-1],[1,0],[-1,0]]){const y2=iy+dy;if(y2<0||y2>=NY)continue;const v=R[y2*NA+(ia+da+NA)%NA];if(v>=0){s+=v;n++}}if(n)R[k]=s/n}if(!miss)break}
    for(let k=0;k<R.length;k++)if(R[k]<0)R[k]=0;
    // a light smoothing round each ring so items don't copy every little bump
    const S=R.slice();for(let iy=0;iy<NY;iy++)for(let ia=0;ia<NA;ia++){let s=0;for(let d=-2;d<=2;d++)s+=R[iy*NA+(ia+d+NA)%NA];S[iy*NA+ia]=Math.max(R[iy*NA+ia],s/5)}
    const f=(a,y)=>{a=((a%(Math.PI*2))+Math.PI*2)%(Math.PI*2);const fy=Math.max(0,Math.min(NY-1.001,(y-y0)/(y1-y0)*NY-.5)),fa=a/(Math.PI*2)*NA-.5,iy=Math.floor(fy),ia=Math.floor(fa),ty=fy-iy,ta=fa-ia;
      const g=(yy,aa)=>S[Math.min(NY-1,yy)*NA+((aa%NA)+NA)%NA];return (g(iy,ia)*(1-ta)+g(iy,ia+1)*ta)*(1-ty)+(g(iy+1,ia)*(1-ta)+g(iy+1,ia+1)*ta)*ty};
    f.zc=zc;f.y0=y0;f.y1=y1;return f}
  const H=modelData('sHead'),B=modelData('sBody'),A=modelData('sArm'),W=MODELS.sArm.bones.W;
  let hy0=1,hy1=-1;for(let i=1;i<H.pos.length;i+=3){hy0=Math.min(hy0,H.pos[i]);hy1=Math.max(hy1,H.pos[i])}
  let by0=1,by1=-1;for(let i=1;i<B.pos.length;i+=3){by0=Math.min(by0,B.pos[i]);by1=Math.max(by1,B.pos[i])}
  const head=polar(H.pos,1,0,2,.012,64,72,hy0,hy1),body=polar(B.pos,1,0,2,-.075,48,64,by0,by1);
  // wrist: hand space (y along the hand, x the back of the hand)
  const AP=new Float32Array(A.pos.length);for(let i=0;i<A.pos.length;i+=3){AP[i]=A.pos[i];AP[i+1]=A.pos[i+1]-W;AP[i+2]=A.pos[i+2]}
  const wrist=polar(AP,1,2,0,0,24,48,-.16,.06);
  // the face, seen from the front: how far forward the surface comes at each (x,y)
  const FX=-.2,FY=-.14,FS=.004,NX=100,NYf=90,FZ=new Float32Array(NX*NYf).fill(9);
  for(let i=0;i<H.pos.length;i+=3){const x=H.pos[i],y=H.pos[i+1],z=H.pos[i+2];if(z>0)continue;const ix=Math.floor((x-FX)/FS),iy=Math.floor((y-FY)/FS);if(ix<0||iy<0||ix>=NX||iy>=NYf)continue;const k=iy*NX+ix;if(z<FZ[k])FZ[k]=z}
  for(let pass=0;pass<30;pass++)for(let k=0;k<FZ.length;k++){if(FZ[k]<9)continue;const ix=k%NX,iy=(k/NX)|0;let s=0,n=0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const x2=ix+dx,y2=iy+dy;if(x2<0||y2<0||x2>=NX||y2>=NYf)continue;const v=FZ[y2*NX+x2];if(v<9){s+=v;n++}}if(n)FZ[k]=s/n}
  const faceZ=(x,y)=>{const fx=Math.max(0,Math.min(NX-1.001,(x-FX)/FS-.5)),fy=Math.max(0,Math.min(NYf-1.001,(y-FY)/FS-.5)),ix=Math.floor(fx),iy=Math.floor(fy),tx=fx-ix,ty=fy-iy,g=(a,b)=>{const v=FZ[b*NX+a];return v<9?v:0};
    return (g(ix,iy)*(1-tx)+g(ix+1,iy)*tx)*(1-ty)+(g(ix,iy+1)*(1-tx)+g(ix+1,iy+1)*tx)*ty};
  // the hand's size (hand space), for things that cover the whole hand
  const hb=[1,1,1,-1,-1,-1];for(let i=0;i<AP.length;i+=3){if(AP[i+1]<-.005)continue;for(let k=0;k<3;k++){hb[k]=Math.min(hb[k],AP[i+k]);hb[k+3]=Math.max(hb[k+3],AP[i+k])}}
  return{head,body,wrist,faceZ,headTop:hy1,headBot:hy0,bodyTop:by1,bodyBot:by0,hand:hb}})();
// a point on a fitted surface: angle a (0 = straight ahead), height y, pushed out by off
function fitP(F,a,y,off,out){const r=F(a,y)+off;return (out||new THREE.Vector3()).set(Math.sin(a)*r,y,F.zc-Math.cos(a)*r)}
function fitPW(a,y,off,out){const r=COSFIT.wrist(a,y)+off;return (out||new THREE.Vector3()).set(Math.cos(a)*r,y,Math.sin(a)*r)}
// a shell that hugs a fitted surface between two heights (caps, beanies, bands, belts), with a rolled rim at the bottom
function shellGeo(F,y0,y1,off,opt={}){const NA=opt.na||56,NY=opt.ny||14,a0=opt.a0||0,a1=opt.a1||Math.PI*2,full=!opt.a1,P=[],I=[],UV=[],nA=full?NA:NA+1,top=opt.closeTop;
  for(let j=0;j<=NY;j++){const u=j/NY,y=y0+(y1-y0)*u;for(let i=0;i<nA;i++){const a=a0+(a1-a0)*i/NA;let o=off+(opt.bulge?opt.bulge(u,a):0);const p=(opt.fitFn||((a,y,o)=>fitP(F,a,y,o)))(a,y,o);
      if(top){const k=Math.pow(u,14);p.x*=1-k*.999;p.z=F.zc+(p.z-F.zc)*(1-k*.999);p.y+=(opt.dome||0)*Math.pow(u,4)+off*k}P.push(p.x,p.y,p.z);UV.push(i/NA*(opt.ru||6),u*(opt.rv||1))}}
  for(let j=0;j<NY;j++)for(let i=0;i<(full?NA:NA);i++){const a=j*nA+i,b=j*nA+(i+1)%nA,c=a+nA,d=b+nA;I.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);g.computeVertexNormals();return g}
function tubeG(pts,r,closed,seg){const c=new THREE.CatmullRomCurve3(pts,!!closed,'catmullrom',.5);return new THREE.TubeGeometry(c,seg||Math.max(16,pts.length*4),r,10,!!closed)}
function ringPts(F,yf,off,n=48,a0=0,a1=Math.PI*2){const o=[];for(let i=0;i<n;i++){const a=a0+(a1-a0)*i/n;o.push(fitP(F,a,typeof yf==='function'?yf(a):yf,typeof off==='function'?off(a):off))}return o}
// a patch laid over the face (bandage, eye patch, blush): a grid pressed onto the face surface
function facePatch(cx,cy,w,h,off,rot=0,shape){const N=12,P=[],UV=[],I=[];for(let j=0;j<=N;j++)for(let i=0;i<=N;i++){const u=i/N-.5,v=j/N-.5,lx=u*w,ly=v*h,x=cx+lx*Math.cos(rot)-ly*Math.sin(rot),y=cy+lx*Math.sin(rot)+ly*Math.cos(rot);
    let z=COSFIT.faceZ(x,y)-off;if(shape)z-=shape(u,v);P.push(x,y,z);UV.push(i/N,j/N)}
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){const a=j*(N+1)+i,b=a+1,c=a+N+1,d=c+1;I.push(a,c,b,b,c,d)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);g.computeVertexNormals();return g}
const _M=(geo,m,p)=>{const o=new THREE.Mesh(geo,m);p.add(o);o.castShadow=true;return o};
// ---- materials: canvas textures for cloth, knit, leather; a little reflection map for metal and glass
const COSENV=(()=>{const[c,g]=mk(256,128),gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#fff4dc');gr.addColorStop(.45,'#b89870');gr.addColorStop(.55,'#5a4430');gr.addColorStop(1,'#241a12');g.fillStyle=gr;g.fillRect(0,0,256,128);
  for(let i=0;i<6;i++){g.fillStyle='rgba(255,250,235,.95)';g.beginPath();g.ellipse(20+i*44,22,8,5,0,0,7);g.fill()}const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.encoding=THREE.sRGBEncoding;
  try{const pm=new THREE.PMREMGenerator(renderer);const e=pm.fromEquirectangular(t).texture;pm.dispose();return e}catch(e){return t}})();
function cosTex(kind,a='#ffffff',b='#cccccc'){const S=128,[c,g]=mk(S,S);g.fillStyle=a;g.fillRect(0,0,S,S);const rnd=(n,f)=>{for(let i=0;i<n;i++)f(Math.random()*S,Math.random()*S)};
  if(kind==='knit'){for(let x=0;x<S;x+=8)for(let y=0;y<S;y+=8){g.strokeStyle=b;g.lineWidth=2.2;g.beginPath();g.moveTo(x+1,y);g.lineTo(x+4,y+7);g.lineTo(x+7,y);g.stroke()}}
  else if(kind==='rib'){for(let x=0;x<S;x+=6){g.fillStyle=b;g.fillRect(x,0,2,S)}}
  else if(kind==='felt'){rnd(2600,(x,y)=>{g.fillStyle=Math.random()<.5?b:'rgba(255,255,255,.08)';g.fillRect(x,y,1.5,1.5)})}
  else if(kind==='twill'){g.strokeStyle=b;g.lineWidth=1.4;for(let i=-S;i<S;i+=4){g.beginPath();g.moveTo(i,S);g.lineTo(i+S,0);g.stroke()}}
  else if(kind==='leather'){rnd(900,(x,y)=>{g.fillStyle='rgba(0,0,0,.12)';g.beginPath();g.ellipse(x,y,2+Math.random()*3,1.5+Math.random()*2,Math.random()*3,0,7);g.fill()})}
  else if(kind==='terry'){rnd(3000,(x,y)=>{g.fillStyle=Math.random()<.5?b:'rgba(255,255,255,.25)';g.beginPath();g.arc(x,y,1.3,0,7);g.fill()})}
  else if(kind==='stripe'){for(let i=0;i<4;i++){g.fillStyle=i%2?b:a;g.fillRect(0,i*S/4,S,S/4)}}
  else if(kind==='plaid'){g.globalAlpha=.55;for(let i=0;i<S;i+=32){g.fillStyle=b;g.fillRect(i,0,12,S);g.fillRect(0,i,S,12)}g.globalAlpha=.3;g.fillStyle='#ffffff';for(let i=16;i<S;i+=32){g.fillRect(i,0,2,S);g.fillRect(0,i,S,2)}g.globalAlpha=1}
  else if(kind==='tulle'){g.clearRect(0,0,S,S);g.strokeStyle=a;g.lineWidth=1;for(let i=0;i<S;i+=6){g.beginPath();g.moveTo(i,0);g.lineTo(i,S);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(S,i);g.stroke()}}
  return tex(c)}
const CM=(()=>{const st=(o)=>new THREE.MeshStandardMaterial(o),T=cosTex;return{
  felt:st({color:0x070607,map:T('felt','#ffffff','#bdbdbd'),roughness:.95}),feltBrown:st({color:0x4a2a12,map:T('felt','#ffffff','#c8b8a8'),roughness:.95}),feltPurp:st({color:0x2c1250,map:T('felt','#ffffff','#c8c0d8'),roughness:.95}),
  feltGreen:st({color:0x24401a,map:T('felt','#ffffff','#cfd8c8'),roughness:.95}),feltBlack:st({color:0x050505,map:T('felt','#ffffff','#9a9a9a'),roughness:.95}),
  knit:st({color:0x14406e,map:T('knit','#ffffff','#9cb8d0'),roughness:1}),knitRed:st({color:0x8a1416,map:T('knit','#ffffff','#e8b0b0'),roughness:1}),
  rib:st({color:0x14406e,map:T('rib','#ffffff','#a8c0d4'),roughness:1}),twill:st({color:0x0f2f78,map:T('twill','#ffffff','#b8c8e4'),roughness:.9}),twillRed:st({color:0x8a1010,map:T('twill','#ffffff','#ecbcbc'),roughness:.9}),
  leather:st({color:0x3a1a08,map:T('leather','#ffffff'),roughness:.6,envMap:COSENV,envMapIntensity:.4}),leatherBlack:st({color:0x070605,map:T('leather','#ffffff'),roughness:.5,envMap:COSENV,envMapIntensity:.5}),
  terry:st({color:0x9a1210,map:T('terry','#ffffff','#f0c0c0'),roughness:1}),terryW:st({color:0xf2efe8,map:T('terry','#ffffff','#d8d4cc'),roughness:1}),
  gold:st({color:0xe8b84a,metalness:1,roughness:.22,envMap:COSENV}),silver:st({color:0xd8dce2,metalness:1,roughness:.2,envMap:COSENV}),steel:st({color:0x9aa2aa,metalness:.9,roughness:.32,envMap:COSENV}),
  ivory:st({color:0xeee2c4,roughness:.45,envMap:COSENV,envMapIntensity:.3}),white:st({color:0xf4f2ec,map:T('felt','#ffffff','#e4e2dc'),roughness:.9}),cotton:st({color:0xf6f4f0,map:T('twill','#ffffff','#e2e0da'),roughness:.95}),
  satinPink:st({color:0xe8457e,roughness:.35,envMap:COSENV,envMapIntensity:.5}),satinRed:st({color:0x7a0610,roughness:.35,envMap:COSENV,envMapIntensity:.5}),satinBlue:st({color:0x0a1a5a,roughness:.35,envMap:COSENV,envMapIntensity:.5}),
  lens:st({color:0x010203,roughness:.05,metalness:.2,envMap:COSENV,envMapIntensity:1.2,transparent:true,opacity:.86}),clear:st({color:0xdde8ff,roughness:.02,envMap:COSENV,envMapIntensity:1.2,transparent:true,opacity:.22}),
  pinkLens:st({color:0xb00a50,roughness:.05,envMap:COSENV,transparent:true,opacity:.8}),frame:st({color:0x040302,roughness:.35,envMap:COSENV,envMapIntensity:.5}),
  vinylR:st({color:0xa00606,roughness:.25,envMap:COSENV,envMapIntensity:.7}),vinylW:st({color:0xf6f6f2,roughness:.25,envMap:COSENV,envMapIntensity:.7}),noseRed:st({color:0x8c0303,roughness:.18,envMap:COSENV,envMapIntensity:.8}),
  rubber:st({color:0x040404,roughness:.7}),plaster:st({color:0xe2c4a0,roughness:.8}),hair:st({color:0x1e0e06,roughness:.85}),cape:st({color:0x6a060c,map:T('twill','#ffffff','#d8a8a8'),roughness:.7,side:THREE.DoubleSide}),
  capeIn:st({color:0x06060c,roughness:.6,side:THREE.DoubleSide}),canvas:st({color:0x9a6a1a,map:T('twill','#ffffff','#d8c8a0'),roughness:.9}),tulle:st({color:0xff9ad0,map:T('tulle','#ffffff'),transparent:true,opacity:.9,side:THREE.DoubleSide,roughness:.8,alphaTest:.05}),
  tulleS:st({color:0xff9ad0,transparent:true,opacity:.45,side:THREE.DoubleSide,roughness:.8,depthWrite:false}),plaid:st({color:0x8a1214,map:T('plaid','#ffffff','#2a3a6a'),roughness:1}),
  glowC:new THREE.MeshBasicMaterial({color:0x4af2ff,toneMapped:false}),glowP:new THREE.MeshBasicMaterial({color:0xff4fd8,toneMapped:false}),halo:new THREE.MeshBasicMaterial({color:0xffe27a,toneMapped:false}),
  blush:new THREE.MeshBasicMaterial({map:(()=>{const[c,g]=mk(64,64),r=g.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'rgba(255,110,140,.75)');r.addColorStop(1,'rgba(255,110,140,0)');g.fillStyle=r;g.fillRect(0,0,64,64);return tex(c)})(),transparent:true,depthWrite:false}),
  gem:st({color:0x2a6aff,roughness:.05,metalness:.1,envMap:COSENV,envMapIntensity:1.5,emissive:0x0a1844}),gemR:st({color:0xe0203a,roughness:.05,envMap:COSENV,envMapIntensity:1.5,emissive:0x300408}),
  bead:[0xff5a8a,0xffd23a,0x4ac0ff,0x7ae05a,0xb07aff].map(c=>st({color:c,roughness:.25,envMap:COSENV,envMapIntensity:.6})),
  petal:[0xff6a9a,0xffffff,0xffb03a,0xd88aff,0xff4a4a].map(c=>st({color:c,roughness:.7,side:THREE.DoubleSide})),leaf:st({color:0x3d8a3a,roughness:.7,side:THREE.DoubleSide}),centre:st({color:0xffc42a,roughness:.6})}})();
// small parts
function flower(p,pos,size,mi){const g=new THREE.Group();g.position.copy(pos);p.add(g);const pm=CM.petal[mi%CM.petal.length];
  for(let i=0;i<5;i++){const a=i/5*6.283,s=blob(size*.55,size*.32,size*.12,pm,Math.cos(a)*size*.55,Math.sin(a)*size*.55,0,g);s.rotation.z=a}blob(size*.32,size*.32,size*.22,CM.centre,0,0,-size*.08,g);return g}
function faceOut(g,n){g.lookAt(g.position.clone().add(n))}
const studG=new THREE.ConeGeometry(.007,.016,8),gemG=new THREE.OctahedronGeometry(.012,0);
// ---- hats (head space: the top of the head is at COSFIT.headTop, ears at the sides near y 0)
const HT=()=>COSFIT.headTop,HF=COSFIT.head;
const HATS=[['NONE',null],
 ['TOP HAT',g=>{const y=HT()-.06;_M(shellGeo(HF,y-.012,y+.016,.006,{ny:2}),CM.felt,g);const ry=y+.016;
   const br=new THREE.Shape();br.absellipse(0,0,.235,.21,0,Math.PI*2);const hole=new THREE.Path();for(let i=0;i<=40;i++){const a=i/40*6.283,p=fitP(HF,a,ry,.004);i?hole.lineTo(p.x,-(p.z)):hole.moveTo(p.x,-(p.z))}br.holes.push(hole);
   const bg=new THREE.ExtrudeGeometry(br,{depth:.008,bevelEnabled:true,bevelSize:.003,bevelThickness:.003,curveSegments:40});bg.rotateX(-Math.PI/2);const P=bg.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i);P.setY(i,P.getY(i)+.03*(x/.235)**2)}bg.computeVertexNormals();
   const b=_M(bg,CM.felt,g);b.position.set(0,ry,0);const c=_M(new THREE.CylinderGeometry(.125,.118,.2,40,1),CM.felt,g);c.position.set(0,ry+.105,HF.zc);c.scale.z=.9;
   const tp=_M(new THREE.CylinderGeometry(.125,.125,.006,40),CM.felt,g);tp.position.set(0,ry+.207,HF.zc);tp.scale.z=.9;const rb=_M(new THREE.CylinderGeometry(.1265,.12,.035,40,1,true),CM.satinRed,g);rb.position.set(0,ry+.03,HF.zc);rb.scale.z=.9;g.rotation.z=.06}],
 ['PARTY HAT',g=>{const y=HT()-.035,lp=[];for(let i=0;i<=12;i++){const u=i/12;lp.push(new THREE.Vector2(Math.max(.002,.085*(1-u)),u*.26))}const cg=new THREE.LatheGeometry(lp,40),c=_M(cg,new THREE.MeshStandardMaterial({map:partyT,roughness:.55}),g);c.position.set(0,y,HF.zc);c.rotation.z=.12;
   const pp=new THREE.Mesh(new THREE.IcosahedronGeometry(.03,2),CM.white);pp.position.set(-.031,y+.265,HF.zc);g.add(pp);
   const pts=[];for(let i=0;i<=10;i++){const yy=y+.01-(y+.01-(COSFIT.headBot+.03))*i/10;pts.push(fitP(HF,-1.35,yy,.004))}for(let i=0;i<=8;i++){const a=-1.35+2.7*i/8,p=fitP(HF,a,COSFIT.headBot+.02,.004);p.z=Math.min(-.04,p.z);pts.push(p)}
   for(let i=10;i>=0;i--){const yy=y+.01-(y+.01-(COSFIT.headBot+.03))*i/10;pts.push(fitP(HF,1.35,yy,.004))}_M(tubeG(pts,.0015,false,90),CM.white,g)}],
 ['CROWN',g=>{const y0=HT()-.08;const band=_M(shellGeo(HF,y0,y0+.045,.009,{ny:3}),CM.gold,g);band.material=CM.gold;
   for(let i=0;i<8;i++){const a=i/8*6.283,p=fitP(HF,a,y0+.045,.011),k=_M(new THREE.ConeGeometry(.016,.05,12),CM.gold,g);k.position.copy(p).add(new THREE.Vector3(0,.022,0));
     const b=_M(new THREE.SphereGeometry(.006,10,8),CM.gold,g);b.position.copy(p).add(new THREE.Vector3(0,.05,0));const gm=_M(gemG,i%2?CM.gemR:CM.gem,g);gm.position.copy(fitP(HF,a+.39,y0+.02,.019));gm.scale.setScalar(.9)}
   for(const y of[y0+.003,y0+.042]){const pts=ringPts(HF,y,.0125,48);_M(tubeG(pts,.003,true,96),CM.gold,g)}}],
 ['BEANIE',g=>{const y0=.075;_M(shellGeo(HF,y0+.04,HT(),.011,{closeTop:true,dome:.012,topPow:2.5,ny:22,ru:10,rv:3}),CM.knit,g);_M(shellGeo(HF,y0,y0+.05,.02,{ny:4,ru:12}),CM.rib,g);
   const pp=new THREE.Mesh(new THREE.IcosahedronGeometry(.045,2),CM.knit);const P=pp.geometry.attributes.position;for(let i=0;i<P.count;i++){const k=1+(Math.random()-.5)*.25;P.setXYZ(i,P.getX(i)*k,P.getY(i)*k,P.getZ(i)*k)}pp.geometry.computeVertexNormals();pp.position.set(0,HT()+.045,HF.zc);g.add(pp)}],
 ['BASEBALL CAP',g=>{const y0=.1;_M(shellGeo(HF,y0,HT(),.008,{closeTop:true,dome:.008,ny:20,ru:8}),CM.twill,g);
   for(let k=0;k<6;k++){const a=k/6*6.283+.5236,pts=[];for(let j=0;j<=10;j++){const y=y0+(HT()-y0)*j/10,p=fitP(HF,a,y,.0105);const kk=Math.pow(j/10,2.6);p.x*=1-kk;p.z=HF.zc+(p.z-HF.zc)*(1-kk);pts.push(p)}_M(tubeG(pts,.0016,false,30),CM.satinBlue,g)}
   blob(.016,.009,.016,CM.twill,0,HT()+.012,HF.zc,g);_M(shellGeo(HF,y0-.006,y0+.008,.011,{ny:1}),CM.satinBlue,g);
   const bs=new THREE.Shape(),ya=y0+.004;for(let i=0;i<=24;i++){const a=-1+2*i/24,p=fitP(HF,a,ya,.006);i?bs.lineTo(p.x,p.z):bs.moveTo(p.x,p.z)}for(let i=24;i>=0;i--){const a=-1+2*i/24,p=fitP(HF,a,ya,.006+.11*Math.cos(a*1.45));bs.lineTo(p.x,p.z)}
   const bg=new THREE.ExtrudeGeometry(bs,{depth:.006,bevelEnabled:true,bevelSize:.002,bevelThickness:.002,curveSegments:24});bg.rotateX(Math.PI/2);const P=bg.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i);P.setY(i,P.getY(i)-.022*Math.max(0,-z-.13)/.1-.012*(x/.12)**2)}bg.computeVertexNormals();const b=_M(bg,CM.twill,g);b.position.y=ya+.004}],
 ['BUCKET HAT',g=>{const y0=.1;_M(shellGeo(HF,y0,HT(),.014,{closeTop:true,dome:.02,topPow:5,ny:18,bulge:u=>.012*u,ru:8}),CM.feltGreen,g);
   _M(shellGeo(HF,y0-.055,y0+.002,0,{ny:6,fitFn:(a,y,o)=>{const u=(y0+.002-y)/.057;return fitP(HF,a,y0,.014+u*.075)}}),CM.feltGreen,g).material.side=THREE.DoubleSide;
   _M(shellGeo(HF,y0,y0+.02,.016,{ny:2}),CM.leather,g)}],
 ['COWBOY HAT',g=>{const y0=.105;_M(shellGeo(HF,y0,HT()+.03,.018,{closeTop:true,dome:-.012,topPow:6,ny:18,bulge:u=>.01*Math.sin(u*Math.PI)}),CM.feltBrown,g);
   _M(shellGeo(HF,y0,y0+.022,.021,{ny:2}),CM.leather,g);
   const bg=shellGeo(HF,0,1,0,{ny:10,na:64,fitFn:(a,u,o)=>{const p=fitP(HF,a,y0,.02+u*.15*(1+.25*Math.abs(Math.sin(a))));p.y=y0-.004+.065*u*u*Math.abs(Math.sin(a))**1.5-.01*u*Math.cos(a)**2;return p}});
   _M(bg,CM.feltBrown,g).material.side=THREE.DoubleSide}],
 ['HEADPHONES',g=>{const pts=[];for(let i=0;i<=24;i++){const a=-Math.PI/2+Math.PI*i/24,c=Math.cos(a),p=new THREE.Vector3();const y=Math.max(.0,HT()*c-.02),r=HF(Math.PI/2*Math.sign(a)||0,y)*Math.abs(Math.sin(a));
     p.set(Math.sin(a)*(r+.02+.005),y+.022*c,HF.zc+.005);pts.push(p)}_M(tubeG(pts,.011,false,60),CM.rubber,g);
   for(const sd of[-1,1]){const p=fitP(HF,sd*Math.PI/2,.0,.012);const cup=new THREE.Group();cup.position.copy(p);cup.rotation.z=sd*Math.PI/2;g.add(cup);
     _M(new THREE.CylinderGeometry(.062,.066,.04,32),CM.rubber,cup).position.y=-.02*sd*0+.02;const pad=_M(new THREE.TorusGeometry(.05,.016,10,28),CM.leatherBlack,cup);pad.rotation.x=Math.PI/2;
     const cap=_M(new THREE.CylinderGeometry(.045,.05,.008,32),CM.satinRed,cup);cap.position.y=.043}}],
 ['HALO',g=>{const h=new THREE.Mesh(new THREE.TorusGeometry(.12,.011,12,48),CM.halo);h.rotation.x=Math.PI/2;h.position.set(0,HT()+.1,HF.zc);h.userData.bob=HT()+.1;g.add(h)}],
 ['CHEF HAT',g=>{const y0=.1;_M(shellGeo(HF,y0,y0+.075,.01,{ny:6,ru:8}),CM.cotton,g);
   const lp=[];for(let i=0;i<=24;i++){const u=i/24,a=u*Math.PI;lp.push(new THREE.Vector2(.13+.06*Math.sin(a)-.13*u**6,.0+.16*u+.03*Math.sin(a*1.2)))}const lg=new THREE.LatheGeometry(lp,40);
   const P=lg.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),z=P.getZ(i),a=Math.atan2(z,x),k=1+.06*Math.sin(a*7)*Math.min(1,P.getY(i)/.05);P.setX(i,x*k);P.setZ(i,z*k*.92)}lg.computeVertexNormals();
   const m=_M(lg,CM.cotton,g);m.position.set(0,y0+.07,HF.zc)}],
 ['PROPELLER CAP',g=>{const y0=.1;for(let k=0;k<4;k++)_M(shellGeo(HF,y0,HT(),.008,{closeTop:true,ny:18,na:14,a0:k*Math.PI/2,a1:(k+1)*Math.PI/2}),k%2?CM.twillRed:CM.twill,g);
   const bs=new THREE.Shape(),ya=y0+.004;for(let i=0;i<=20;i++){const a=-.95+1.9*i/20,p=fitP(HF,a,ya,.006);i?bs.lineTo(p.x,p.z):bs.moveTo(p.x,p.z)}for(let i=20;i>=0;i--){const a=-.95+1.9*i/20,p=fitP(HF,a,ya,.006+.09*Math.cos(a*1.5));bs.lineTo(p.x,p.z)}
   const bg=new THREE.ExtrudeGeometry(bs,{depth:.006,bevelEnabled:false});bg.rotateX(Math.PI/2);_M(bg,CM.satinBlue,g).position.y=ya+.004;
   cyl(.005,.005,.05,CM.silver,0,HT()+.03,HF.zc,g,10);const p=new THREE.Group();p.position.set(0,HT()+.056,HF.zc);p.userData.spin=14;g.add(p);
   for(const sd of[-1,1]){const bl=blob(.075,.004,.02,CM.satinPink,sd*.075,0,0,p);bl.rotation.x=sd*.35}blob(.012,.012,.012,CM.gold,0,0,0,p)}],
 ['WIZARD HAT',g=>{const y0=.105;_M(shellGeo(HF,y0,y0+.03,.012,{ny:3}),CM.feltPurp,g);
   const bg=shellGeo(HF,0,1,0,{ny:8,na:64,fitFn:(a,u,o)=>{const p=fitP(HF,a,y0,.012+u*.11);p.y=y0-.005-.012*u*u+.008*Math.sin(a*5)*u;return p}});_M(bg,CM.feltPurp,g).material.side=THREE.DoubleSide;
   const pts=[];for(let i=0;i<=16;i++){const u=i/16;pts.push(new THREE.Vector2(Math.max(.002,.13*(1-u)**1.1),u*.36))}const cg=new THREE.LatheGeometry(pts,40);const P=cg.attributes.position;
   for(let i=0;i<P.count;i++){const y=P.getY(i),u=y/.36;P.setX(i,P.getX(i)+.07*u*u*u);P.setZ(i,P.getZ(i)*.9)}cg.computeVertexNormals();const c=_M(cg,CM.feltPurp,g);c.position.set(0,y0+.025,HF.zc);
   for(let i=0;i<7;i++){const s=new THREE.Shape();for(let k=0;k<10;k++){const a=k/10*6.283,r=k%2?.006:.015;k?s.lineTo(Math.sin(a)*r,Math.cos(a)*r):s.moveTo(0,r)}const sm=_M(new THREE.ShapeGeometry(s),CM.gold,g);
     const u=.12+i*.1,a=i*1.9,r=.13*(1-u)+.003;sm.position.set(Math.sin(a)*r+.07*u*u*u,y0+.025+u*.36,HF.zc-Math.cos(a)*r*.9);sm.lookAt(sm.position.x*2,sm.position.y,sm.position.z*2-HF.zc)}}],
 ['PIRATE HAT',g=>{const y0=.105;_M(shellGeo(HF,y0,HT()+.04,.014,{closeTop:true,dome:.01,ny:14}),CM.feltBlack,g);
   for(let k=0;k<3;k++){const a0=k*2.094-1.047,bg=shellGeo(HF,0,1,0,{ny:6,na:20,a0,a1:a0+2.094,fitFn:(a,u,o)=>{const m=Math.sin((a-a0)/2.094*Math.PI);const p=fitP(HF,a,y0+.01,.014+.025*u);p.y=y0+.01+u*(.05+.05*m);return p}});
     _M(bg,CM.feltBlack,g).material.side=THREE.DoubleSide;const tp=[];for(let i=0;i<=20;i++){const a=a0+2.094*i/20,m=Math.sin(i/20*Math.PI),p=fitP(HF,a,y0+.01,.04);p.y=y0+.06+.05*m;tp.push(p)}_M(tubeG(tp,.004,false,40),CM.gold,g)}
   const sk=new THREE.Group(),fp=fitP(HF,0,y0+.07,.05);sk.position.copy(fp);g.add(sk);blob(.022,.02,.006,CM.white,0,.004,0,sk);blob(.016,.01,.006,CM.white,0,-.014,0,sk);for(const sd of[-1,1]){blob(.006,.006,.003,CM.feltBlack,sd*.008,.006,-.005,sk);box(.05,.006,.004,CM.white,0,-.028,0,sk).rotation.z=sd*.7}}],
 ['VIKING HELMET',g=>{const y0=.075;_M(shellGeo(HF,y0,HT(),.013,{closeTop:true,dome:.012,ny:20}),CM.steel,g);_M(shellGeo(HF,y0-.004,y0+.03,.019,{ny:3}),CM.leather,g);
   for(let k=0;k<16;k++){const p=fitP(HF,k/16*6.283,y0+.013,.022);_M(new THREE.SphereGeometry(.005,8,6),CM.silver,g).position.copy(p)}
   const nose=fitP(HF,0,y0-.02,.017);box(.016,.06,.008,CM.steel,nose.x,nose.y+.01,nose.z,g);
   for(const sd of[-1,1]){const base=fitP(HF,sd*1.45,y0+.07,.01),pts=[];for(let i=0;i<=12;i++){const u=i/12;pts.push(new THREE.Vector3(base.x+sd*(.02+.11*u),base.y+.13*u*u+.02*u,base.z-.05*u*u))}
     const c=new THREE.CatmullRomCurve3(pts),tg=new THREE.TubeGeometry(c,24,1,12,false),P=tg.attributes.position;for(let i=0;i<P.count;i++){}
     const hg=new THREE.TubeGeometry(c,24,.028,12,false);const hp=hg.attributes.position;for(let i=0;i<hp.count;i++){const j=Math.floor(i/13)/24,cp=c.getPointAt(Math.min(1,j)),k=1-.85*j;hp.setXYZ(i,cp.x+(hp.getX(i)-cp.x)*k,cp.y+(hp.getY(i)-cp.y)*k,cp.z+(hp.getZ(i)-cp.z)*k)}hg.computeVertexNormals();_M(hg,CM.ivory,g)}}],
 ['FLOWER CROWN',g=>{const pts=ringPts(HF,a=>.135+.012*Math.cos(a),.008,40);_M(tubeG(pts,.006,true,120),CM.leaf,g);
   for(let i=0;i<14;i++){const a=i/14*6.283,p=fitP(HF,a,.137+.012*Math.cos(a),.018),f=flower(g,p,.024+(i%3)*.004,i);faceOut(f,new THREE.Vector3(p.x,.6,p.z-HF.zc).normalize())
     const lf=blob(.016,.006,.008,CM.leaf,0,0,0,g);lf.position.copy(fitP(HF,a+.22,.13+.012*Math.cos(a),.012))}}],
 ['BUNNY EARS',g=>{const pts=[];for(let i=0;i<=24;i++){const a=-Math.PI/2+Math.PI*i/24,c=Math.cos(a),y=Math.max(.02,HT()*c-.012),r=HF(Math.PI/2*Math.sign(a),y)*Math.abs(Math.sin(a));pts.push(new THREE.Vector3(Math.sin(a)*(r+.008),y+.01*c,HF.zc+.02))}
   _M(tubeG(pts,.007,false,50),CM.satinPink,g);for(const sd of[-1,1]){const e=new THREE.Group();e.position.set(sd*.06,HT()-.005,HF.zc+.02);e.rotation.z=-sd*.18;g.add(e);
     const lp=[];for(let i=0;i<=16;i++){const u=i/16;lp.push(new THREE.Vector2(.034*Math.sin(Math.PI*Math.min(1,u*1.05))**.7+.004,u*.2))}const eg=new THREE.LatheGeometry(lp,24);eg.scale(1,1,.38);_M(eg,CM.white,e);
     const ig=new THREE.LatheGeometry(lp.map(v=>new THREE.Vector2(v.x*.6,v.y*.9+.012)),20);ig.scale(1,1,.2);_M(ig,CM.satinPink,e).position.z=-.006}}],
 ['BIG BOW',g=>{const p=fitP(HF,.72,.12,.01),b=new THREE.Group();b.position.copy(p);faceOut(b,new THREE.Vector3(p.x,.25,p.z-HF.zc).normalize());g.add(b);
   for(const sd of[-1,1]){const lp=[];for(let i=0;i<=14;i++){const u=i/14;lp.push(new THREE.Vector2(.035*Math.sin(Math.PI*u)**.8+.002,u*.075))}const lg=new THREE.LatheGeometry(lp,20);lg.scale(1,1,.45);const m=_M(lg,CM.satinPink,b);m.rotation.z=sd*1.85;m.position.x=sd*.006}
   blob(.018,.02,.014,CM.satinPink,0,0,.003,b);for(const sd of[-1,1]){const t=blob(.012,.04,.004,CM.satinPink,sd*.018,-.04,.004,b);t.rotation.z=sd*.35}}]];
// ---- face things (head space: eyes at SURV.eyes, the face surface comes from COSFIT.faceZ)
const EYE=SURV.eyes[1].p,EX=EYE[0],EY=EYE[1],EZF=EYE[2]-SURV.eyes[1].r[2];const lensZ=x=>Math.min(COSFIT.faceZ(x,EY),EZF)-.02;
function templePts(sd,y,off){const o=[];for(let i=0;i<=10;i++){const a=sd*(.62+1.0*i/10);o.push(fitP(HF,a,y+.006*i/10,off))}return o}
function specs(g,lensM,shape){for(const sd of[-1,1]){const cx=sd*EX,z=lensZ(cx),fr=new THREE.Group();fr.position.set(cx,EY,z);g.add(fr);
    if(shape==='heart'){const s=new THREE.Shape();s.moveTo(0,-.035);s.bezierCurveTo(.05,-.005,.045,.04,0,.02);s.bezierCurveTo(-.045,.04,-.05,-.005,0,-.035);
      _M(new THREE.ExtrudeGeometry(s,{depth:.004,bevelEnabled:true,bevelSize:.003,bevelThickness:.002}),lensM,fr).position.z=-.002}
    else{const rx=.043,ry=.039;const ring=_M(new THREE.TorusGeometry(1,.12,10,40),CM.frame,fr);ring.scale.set(rx,ry,.05);const le=_M(new THREE.CircleGeometry(1,40),lensM,fr);le.scale.set(rx*.96,ry*.96,1);le.rotation.y=Math.PI}
    _M(tubeG([new THREE.Vector3(sd*(EX+.044),EY+.008,z+.002),...templePts(sd,EY+.008,.006)],.0035,false,30),CM.frame,g)}
  const bz=Math.min(COSFIT.faceZ(0,EY+.01)-.012,lensZ(0)+.012);_M(tubeG([new THREE.Vector3(-EX+.04,EY+.01,lensZ(-EX)),new THREE.Vector3(0,EY+.016,bz),new THREE.Vector3(EX-.04,EY+.01,lensZ(EX))],.0035,false,16),CM.frame,g)}
const FACES=[['NONE',null],
 ['GLASSES',g=>specs(g,CM.clear)],
 ['SUNGLASSES',g=>specs(g,CM.lens)],
 ['HEART SHADES',g=>specs(g,CM.pinkLens,'heart')],
 ['MONOCLE',g=>{const z=lensZ(EX),fr=new THREE.Group();fr.position.set(EX,EY,z);g.add(fr);const r=_M(new THREE.TorusGeometry(.042,.0045,10,40),CM.gold,fr);const le=_M(new THREE.CircleGeometry(.04,40),CM.clear,fr);le.rotation.y=Math.PI;
   const pts=[];for(let i=0;i<=14;i++){const u=i/14;pts.push(new THREE.Vector3(EX+.035+.05*u,EY-.03-.12*u+.04*u*u,COSFIT.faceZ(EX+.035+.05*u,EY-.03-.12*u)-.012))}for(let i=0;i<pts.length-1;i++){const l=_M(new THREE.TorusGeometry(.0045,.0012,6,10),CM.gold,g);l.position.copy(pts[i]);l.rotation.set(i%2*1.57,0,.6)}}],
 ['EYE PATCH',g=>{const pg=facePatch(-EX,EY+.002,.085,.078,.0,0,(u,v)=>.0);{const P=pg.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),q=((x+EX)/.0425)**2+((y-EY)/.039)**2;P.setZ(i,Math.min(P.getZ(i),EZF-.004+.02*q)-.003)}pg.computeVertexNormals()}_M(pg,CM.feltBlack,g);
   const pts=[];for(let i=0;i<=40;i++){const a=-Math.PI*.62+Math.PI*2*i/40,y=EY+.05+.075*Math.sin(a+Math.PI*.62+.0)*.5+.04*Math.sin(a*.5+.3);pts.push(fitP(HF,a,Math.min(HT()-.04,Math.max(EY,y)),.007))}_M(tubeG(pts,.003,true,90),CM.feltBlack,g)}],
 ['MUSTACHE',g=>{const my=SURV.mouth[1]+.013;for(const sd of[-1,1]){const pts=[];for(let i=0;i<=10;i++){const u=i/10,x=sd*(.004+.05*u),y=my+.004*Math.sin(u*Math.PI)-.006*u*u+.008*u**6;pts.push(new THREE.Vector3(x,y,COSFIT.faceZ(x,y)-.006))}
     const c=new THREE.CatmullRomCurve3(pts),mg=new THREE.TubeGeometry(c,24,.009,10,false),P=mg.attributes.position;for(let i=0;i<P.count;i++){const j=Math.floor(i/11)/24,cp=c.getPointAt(Math.min(1,j)),k=(1-j*.75)*(.6+.4*Math.sin(Math.min(1,j*6)*1.57));P.setXYZ(i,cp.x+(P.getX(i)-cp.x)*k,cp.y+(P.getY(i)-cp.y)*k,cp.z+(P.getZ(i)-cp.z)*k)}mg.computeVertexNormals();_M(mg,CM.hair,g)}}],
 ['CLOWN NOSE',g=>{const n=_M(new THREE.SphereGeometry(.024,24,16),CM.noseRed,g);n.position.set(0,-.002,COSFIT.faceZ(0,-.002)-.014)}],
 ['BANDAGE',g=>{_M(facePatch(-.085,-.01,.06,.02,.004,.6,(u,v)=>.0015),CM.plaster,g);_M(facePatch(-.085,-.01,.024,.019,.0055,.6),CM.white,g)}],
 ['BOW TIE',g=>{const y=COSFIT.headBot+.035,z=COSFIT.faceZ(0,y)-.02,b=new THREE.Group();b.position.set(0,y,Math.min(z,-.09));g.add(b);
   for(const sd of[-1,1]){const lp=[];for(let i=0;i<=14;i++){const u=i/14;lp.push(new THREE.Vector2(.024*Math.sin(Math.PI*u)**.7+.003,u*.05))}const lg=new THREE.LatheGeometry(lp,18);lg.scale(1,1,.45);const m=_M(lg,CM.satinRed,b);m.rotation.z=sd*1.65}blob(.012,.014,.01,CM.satinRed,0,0,-.004,b)}],
 ['BLUSH',g=>{for(const sd of[-1,1])_M(facePatch(sd*.088,-.008,.05,.032,.003),CM.blush,g)}]];
// ---- body things (torso space)
const BF=COSFIT.body,BT=()=>COSFIT.bodyTop;
function bodyStrap(x,yTop,yFront,yBack,off){const pts=[];const fz=y=>fitP(BF,Math.asin(Math.max(-1,Math.min(1,x/BF(0,y)))),y,off).z;
  for(let i=0;i<=8;i++){const y=yFront+(yTop-yFront)*i/8;pts.push(new THREE.Vector3(x,y,fz(y)))}
  pts.push(new THREE.Vector3(x,yTop+.03,BF.zc));for(let i=8;i>=0;i--){const y=yBack+(yTop-yBack)*i/8;const p=fitP(BF,Math.PI-Math.asin(Math.max(-1,Math.min(1,x/BF(Math.PI,y)))),y,off);pts.push(p)}return pts}
const BODIES=[['NONE',null],
 ['SCARF',g=>{const y=BT()-.05;_M(shellGeo(BF,y-.03,y+.035,.02,{ny:6,ru:10,bulge:u=>.022*Math.sin(u*Math.PI)}),CM.plaid,g);
   const tl=new THREE.Group();g.add(tl);const pts=[];for(let i=0;i<=10;i++){const yy=y-.02-.2*i/10,x=-.07+.01*i/10;pts.push(fitP(BF,Math.asin(x/BF(0,yy)),yy,.022))}
   const geo=new THREE.BufferGeometry(),P=[],I=[],UV=[];pts.forEach((p,i)=>{for(const s of[-1,1]){P.push(p.x+s*.035,p.y,p.z-.003);UV.push(s>0?1:0,i/10*2)}});for(let i=0;i<10;i++){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}
   geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));geo.setIndex(I);geo.computeVertexNormals();const m=_M(geo,CM.plaid,g);m.material=CM.plaid.clone();m.material.side=THREE.DoubleSide;
   for(let k=0;k<5;k++)_M(new THREE.CylinderGeometry(.002,.002,.03,4),CM.plaid,g).position.set(pts[10].x-.028+k*.014,pts[10].y-.014,pts[10].z-.003)}],
 ['BACKPACK',g=>{const yc=.1,bz=fitP(BF,Math.PI,yc,0).z;const s=new THREE.Shape(),w=.14,h=.16,r=.05;s.moveTo(-w+r,-h);s.lineTo(w-r,-h);s.quadraticCurveTo(w,-h,w,-h+r);s.lineTo(w,h-r);s.quadraticCurveTo(w,h,w-r,h);s.lineTo(-w+r,h);s.quadraticCurveTo(-w,h,-w,h-r);s.lineTo(-w,-h+r);s.quadraticCurveTo(-w,-h,-w+r,-h);
   const pg=new THREE.ExtrudeGeometry(s,{depth:.09,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:4,curveSegments:10}),pk=_M(pg,CM.canvas,g);pk.position.set(0,yc,bz+.008);
   const fp=new THREE.ExtrudeGeometry((()=>{const q=new THREE.Shape();q.absellipse(0,0,.09,.06,0,Math.PI*2);return q})(),{depth:.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:3});_M(fp,CM.leather,g).position.set(0,yc-.05,bz+.14);
   for(const sd of[-1,1]){_M(tubeG(bodyStrap(sd*.1,BT()-.005,.03,yc+.1,.008),.009,false,60),CM.leather,g);_M(new THREE.TorusGeometry(.012,.003,6,12),CM.silver,g).position.copy(fitP(BF,Math.asin(sd*.1/BF(0,.1)),.1,.015))}
   const zp=_M(tubeG([new THREE.Vector3(-.12,yc+.17,bz+.06),new THREE.Vector3(0,yc+.19,bz+.07),new THREE.Vector3(.12,yc+.17,bz+.06)],.003,false,20),CM.silver,g)}],
 ['CAPE',g=>{const yt=BT()-.04,NX=14,NY=16,P=[],I=[],UV=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const u=i/NX,v=j/NY,a=Math.PI+(u-.5)*2.2*(1-.15*v),y=yt-v*.6,r=BF(a,Math.max(COSFIT.bodyBot+.02,Math.min(yt,y)))+.012+v*.05+.012*Math.sin(u*Math.PI*6)*v;
     P.push(Math.sin(a)*r*(1+v*.25),y-yt,BF.zc-Math.cos(a)*r);UV.push(u*2,v*2)}for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;I.push(a,c,b,b,c,d)}
   const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));geo.setIndex(I);geo.computeVertexNormals();
   const p=new THREE.Group();p.position.y=yt;p.userData.cape=1;g.add(p);_M(geo,CM.cape,p);_M(shellGeo(BF,yt-.01,yt+.02,.016,{ny:2}),CM.cape,g);
   for(const sd of[-1,1]){const c=_M(new THREE.CylinderGeometry(.016,.016,.006,20),CM.gold,g);c.position.copy(fitP(BF,sd*.35,yt,.02));c.rotation.x=Math.PI/2}}],
 ['GOLD CHAIN',g=>{const yb=BT()-.035,pts=ringPts(BF,a=>yb-.12*Math.pow(Math.cos(a/2),6),.008,90);for(let i=0;i<pts.length;i++){const l=_M(new THREE.TorusGeometry(.0065,.0019,6,12),CM.gold,g);l.position.copy(pts[i]);
     const nx=pts[(i+1)%pts.length];l.lookAt(nx);l.rotateY(Math.PI/2);if(i%2)l.rotateX(Math.PI/2)}
   const fp=fitP(BF,0,yb-.15,.012),md=new THREE.Group();md.position.copy(fp);md.rotation.x=.2;g.add(md);_M(new THREE.CylinderGeometry(.03,.03,.007,32),CM.gold,md).rotation.x=Math.PI/2;
   const gm=_M(gemG,CM.gem,md);gm.position.z=-.008;gm.scale.set(1.3,1.3,.6)}],
 ['FLOWER LEI',g=>{const yb=BT()-.035,n=22;for(let i=0;i<n;i++){const a=i/n*6.283,y=yb-.1*Math.pow(Math.cos(a/2),6),p=fitP(BF,a,y,.02),f=flower(g,p,.03,i);f.lookAt(p.clone().add(new THREE.Vector3(Math.sin(a),.35,-Math.cos(a))))}}],
 ['NECK TIE',g=>{const y0=BT()-.05,P=[],I=[],N=14;for(let j=0;j<=N;j++){const v=j/N,y=y0-.03-v*.22,w=.018+.02*v-.03*Math.max(0,v-.85)/.15*1.2;for(const s of[-1,1]){const x=s*Math.max(.002,w);P.push(x,y,COSFIT.body(Math.asin(x/BF(0,y)),y)*-1*Math.cos(Math.asin(x/BF(0,y)))+BF.zc-.008)}}
   for(let j=0;j<N;j++){const a=j*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setIndex(I);geo.computeVertexNormals();
   const m=_M(geo,CM.satinBlue,g);m.material=CM.satinBlue.clone();m.material.side=THREE.DoubleSide;const k=_M(new THREE.SphereGeometry(.022,16,10),CM.satinBlue,g);k.scale.set(1,.8,.6);k.position.copy(fitP(BF,0,y0-.02,.01));
   _M(shellGeo(BF,y0-.012,y0+.0,.008,{ny:1}),CM.white,g)}],
 ['SASH',g=>{const P=[],I=[],N=72;for(let i=0;i<=N;i++){const a=i/N*6.283,y=.08+.2*Math.sin(a+.6);for(const s of[-1,1]){const p=fitP(BF,a,Math.min(BT()-.01,Math.max(COSFIT.bodyBot+.04,y+s*.028)),.01);P.push(p.x,p.y,p.z)}}
   for(let i=0;i<N;i++){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setIndex(I);geo.computeVertexNormals();
   const m=_M(geo,CM.satinRed,g);m.material=CM.satinRed.clone();m.material.side=THREE.DoubleSide;const fp=fitP(BF,-.6,.08+.2*Math.sin(-.6+.6),.02),r=new THREE.Group();r.position.copy(fp);g.add(r);
   const st=new THREE.Shape();for(let k=0;k<10;k++){const a=k/10*6.283,rr=k%2?.012:.026;k?st.lineTo(Math.sin(a)*rr,Math.cos(a)*rr):st.moveTo(0,rr)}_M(new THREE.ExtrudeGeometry(st,{depth:.004,bevelEnabled:true,bevelSize:.002,bevelThickness:.002}),CM.gold,r);r.lookAt(fp.clone().add(new THREE.Vector3(Math.sin(-.6),0,-Math.cos(-.6))))}],
 ['BELT',g=>{const y=-.075;_M(shellGeo(BF,y-.025,y+.025,.012,{ny:3,ru:14}),CM.leather,g);const f=fitP(BF,0,y,.018),bk=new THREE.Group();bk.position.copy(f);g.add(bk);
   const s=new THREE.Shape();s.moveTo(-.035,-.03);s.lineTo(.035,-.03);s.lineTo(.035,.03);s.lineTo(-.035,.03);s.lineTo(-.035,-.03);const h=new THREE.Path();h.moveTo(-.025,-.02);h.lineTo(.025,-.02);h.lineTo(.025,.02);h.lineTo(-.025,.02);h.lineTo(-.025,-.02);s.holes.push(h);
   const bg=new THREE.ExtrudeGeometry(s,{depth:.006,bevelEnabled:true,bevelSize:.002,bevelThickness:.002});_M(bg,CM.gold,bk).position.z=-.004;box(.004,.042,.004,CM.gold,0,0,-.006,bk);
   for(let k=1;k<5;k++)_M(new THREE.CylinderGeometry(.003,.003,.003,8),CM.gold,g).position.copy(fitP(BF,-.25-k*.18,y,.013))}],
 ['TUTU',g=>{const y=-.1;for(let k=0;k<3;k++){const geo=shellGeo(BF,0,1,0,{ny:5,na:72,ru:12,fitFn:(a,u,o)=>{const p=fitP(BF,a,y,.008+u*(.11+k*.02)*(1+.12*Math.sin(a*12+k)));p.y=y+.02-k*.02-u*(.04+.015*Math.sin(a*9+k*2));return p}});_M(geo,k===1?CM.tulle:CM.tulleS,g)}
   _M(shellGeo(BF,y,y+.03,.01,{ny:2}),CM.satinPink,g)}],
 ['POOL FLOATIE',g=>{const y=-.02,N=8;for(let k=0;k<N;k++){const a0=k/N*6.283,a1=(k+1)/N*6.283,geo=shellGeo(BF,0,1,0,{ny:12,na:10,a0,a1,fitFn:(a,u,o)=>{const t=u*6.283,rr=.055;const p=fitP(BF,a,y,.03+rr+rr*Math.cos(t));p.y=y+rr*Math.sin(t);return p}});
     _M(geo,k%2?CM.vinylW:CM.vinylR,g)}const v=_M(new THREE.CylinderGeometry(.007,.007,.02,10),CM.vinylW,g);v.position.copy(fitP(BF,.4,y+.05,.08))}],
 ['MEDAL',g=>{const y0=BT()-.04;for(const sd of[-1,1]){const P=[],I=[],N=10;for(let j=0;j<=N;j++){const v=j/N,x=sd*(.07-.055*v),y=y0-.17*v;for(const s of[-1,1]){const xx=x+s*.014;P.push(xx,y,fitP(BF,Math.asin(xx/BF(0,y)),y,.008).z)}}
     for(let j=0;j<N;j++){const a=j*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setIndex(I);geo.computeVertexNormals();
     const m=_M(geo,sd>0?CM.satinBlue:CM.satinRed,g);m.material=m.material.clone();m.material.side=THREE.DoubleSide}
   const f=fitP(BF,0,y0-.2,.014),md=new THREE.Group();md.position.copy(f);md.rotation.x=.15;g.add(md);const dg=new THREE.CylinderGeometry(.034,.034,.007,40);dg.rotateX(Math.PI/2);_M(dg,CM.gold,md);
   const st=new THREE.Shape();for(let k=0;k<10;k++){const a=k/10*6.283,rr=k%2?.009:.022;k?st.lineTo(Math.sin(a)*rr,Math.cos(a)*rr):st.moveTo(0,rr)}const sm=_M(new THREE.ExtrudeGeometry(st,{depth:.003,bevelEnabled:false}),CM.gold,md);sm.position.z=-.007}]];
// ---- arm things (hand space, both wrists unless noted)
const WF=(a,y)=>COSFIT.wrist(a,y);
function wristShell(y0,y1,off,opt){return shellGeo(null,y0,y1,off,Object.assign({fitFn:(a,y,o)=>fitPW(a,y,o)},opt||{}))}
const ARMSC=[['NONE',null],
 ['SWEATBANDS',g=>{_M(wristShell(-.075,-.02,.009,{ny:6,ru:10,bulge:u=>.006*Math.sin(u*Math.PI)}),CM.terry,g);for(const y of[-.06,-.035])_M(wristShell(y-.004,y+.004,.0155,{ny:1}),CM.terryW,g)}],
 ['WATCH',(g,side)=>{if(side>0)return;_M(wristShell(-.058,-.032,.005,{ny:3,ru:12}),CM.leatherBlack,g);const p=fitPW(0,-.045,.006),w=new THREE.Group();w.position.copy(p);w.rotation.z=-Math.PI/2;g.add(w);
   const cs=_M(new THREE.CylinderGeometry(.03,.031,.012,40),CM.silver,w);cs.position.y=.006;const [c2,g2]=mk(128,128);g2.fillStyle='#f4f0e4';g2.beginPath();g2.arc(64,64,62,0,7);g2.fill();g2.strokeStyle='#222';g2.lineWidth=3;
   for(let i=0;i<12;i++){const a=i/12*6.283;g2.beginPath();g2.moveTo(64+Math.sin(a)*50,64-Math.cos(a)*50);g2.lineTo(64+Math.sin(a)*58,64-Math.cos(a)*58);g2.stroke()}g2.lineWidth=5;g2.beginPath();g2.moveTo(64,64);g2.lineTo(64,28);g2.stroke();g2.lineWidth=3;g2.beginPath();g2.moveTo(64,64);g2.lineTo(92,70);g2.stroke();
   const dial=_M(new THREE.CircleGeometry(.026,40),new THREE.MeshStandardMaterial({map:tex(c2),roughness:.4}),w);dial.rotation.x=-Math.PI/2;dial.position.y=.0125;const gl=_M(new THREE.CircleGeometry(.027,40),CM.clear,w);gl.rotation.x=-Math.PI/2;gl.position.y=.0135;
   const cr=_M(new THREE.CylinderGeometry(.004,.004,.008,10),CM.silver,w);cr.rotation.z=Math.PI/2;cr.position.set(0,.006,.033);cr.rotation.set(Math.PI/2,0,0)}],
 ['BEAD BRACELETS',g=>{for(let r=0;r<2;r++){const y=-.03-r*.026,n=22;for(let i=0;i<n;i++){const b=_M(new THREE.SphereGeometry(.0085,12,8),CM.bead[(i+r*2)%5],g);b.position.copy(fitPW(i/n*6.283,y,.0085))}}}],
 ['GOLD BANGLES',g=>{for(let i=0;i<3;i++){const y=-.022-i*.02,pts=[];for(let k=0;k<40;k++)pts.push(fitPW(k/40*6.283,y,.01+i*.003));_M(tubeG(pts,.0045,true,80),CM.gold,g)}}],
 ['SPIKED CUFFS',g=>{_M(wristShell(-.085,-.02,.006,{ny:4,ru:10}),CM.leatherBlack,g);for(const y of[-.068,-.037])for(let i=0;i<12;i++){const a=i/12*6.283+(y<-.05?.26:0),p=fitPW(a,y,.007),s=_M(studG,CM.steel,g);s.position.copy(p);s.lookAt(p.clone().add(new THREE.Vector3(Math.cos(a),0,Math.sin(a))));s.rotateX(Math.PI/2)}}],
 ['GLOW BANDS',g=>{for(const[y,m]of[[-.025,CM.glowC],[-.052,CM.glowP]]){const pts=[];for(let k=0;k<40;k++)pts.push(fitPW(k/40*6.283,y,.007));_M(tubeG(pts,.005,true,80),m,g)}}],
 ['FLOWER BRACELETS',g=>{const y=-.04,pts=[];for(let k=0;k<40;k++)pts.push(fitPW(k/40*6.283,y,.006));_M(tubeG(pts,.003,true,80),CM.leaf,g);
   for(let i=0;i<7;i++){const a=i/7*6.283,p=fitPW(a,y,.01),f=flower(g,p,.018,i);f.lookAt(p.clone().add(new THREE.Vector3(Math.cos(a),0,Math.sin(a))))}}],
 ['BOXING GLOVES',g=>{const h=COSFIT.hand,cx=(h[0]+h[3])/2-.012,cz=(h[2]+h[5])/2,rx=(h[3]-h[0])/2+.04,rz=(h[5]-h[2])/2+.03,len=h[4]+.05,lp=[];
   for(let i=0;i<=24;i++){const u=i/24;lp.push(new THREE.Vector2(.004+Math.sin(Math.PI*u)**.7*(1-.1*u)*(u<.25?.82+.72*u:1),-.02+u*(len+.02)))}
   const gg=new THREE.LatheGeometry(lp,40);gg.scale(rx,1,rz);const gl=_M(gg,CM.vinylR,g);gl.position.set(cx,0,cz);
   const th=_M(new THREE.SphereGeometry(1,24,16),CM.vinylR,g);th.scale.set(rx*.42,len*.32,rz*.42);th.position.set(cx-rx*.25,len*.38,cz+rz*.82);
   _M(wristShell(-.085,0,.014,{ny:4,bulge:u=>.012*Math.sin(u*Math.PI)}),CM.vinylW,g);for(let i=0;i<5;i++)box(.004,.004,.045,CM.vinylW,COSFIT.wrist(0,-.07+i*.014)+.018,-.07+i*.014,0,g)}]];
// ---- creator-only cosmetics (shown on the creator's stands, worn by whoever unlocked them)
const PHY=o=>new THREE.MeshPhysicalMaterial(o);
CM.gold24=PHY({metalness:1,roughness:.1,envMap:COSENV,envMapIntensity:1.8,clearcoat:.7,clearcoatRoughness:.04});CM.gold24.color.setRGB(1,.74,.3);
CM.goldSat=PHY({metalness:1,roughness:.32,envMap:COSENV,envMapIntensity:1.4});CM.goldSat.color.setRGB(.92,.64,.24);
CM.crGem=PHY({color:0xfff6d0,emissive:0xffb020,emissiveIntensity:.9,roughness:0,metalness:.1,clearcoat:1,envMap:COSENV,envMapIntensity:2,flatShading:true});
CM.ruby=PHY({color:0xd0102a,emissive:0x3a0008,roughness:0,metalness:.15,clearcoat:1,clearcoatRoughness:0,envMap:COSENV,envMapIntensity:2.4,flatShading:true});
CM.sapph=PHY({color:0x1a40d8,emissive:0x040a30,roughness:0,metalness:.15,clearcoat:1,clearcoatRoughness:0,envMap:COSENV,envMapIntensity:2.4,flatShading:true});
CM.emer=PHY({color:0x10a050,emissive:0x02200c,roughness:0,metalness:.15,clearcoat:1,clearcoatRoughness:0,envMap:COSENV,envMapIntensity:2.4,flatShading:true});
CM.pearl=PHY({color:0xf6f0e6,roughness:.18,metalness:0,clearcoat:1,clearcoatRoughness:.08,envMap:COSENV,envMapIntensity:1.1});
// velvet: deep colour with a soft sheen at grazing angles; the cape carries a woven gold pattern
const velvetT=(base,pat)=>{const[c,g]=mk(512,512),r=rng(pat?91:93);g.fillStyle=base;g.fillRect(0,0,512,512);
  for(let i=0;i<9000;i++){const v=r();g.fillStyle=v<.5?'rgba(0,0,0,'+(.05+r()*.08)+')':'rgba(255,255,255,'+(.02+r()*.04)+')';g.fillRect(r()*512,r()*512,1+r()*2,1+r()*2)}
  if(pat){g.strokeStyle='rgba(232,176,64,.9)';g.fillStyle='rgba(232,176,64,.9)';g.lineWidth=2;
    for(let y=0;y<4;y++)for(let x=0;x<4;x++){const cx=64+x*128+(y%2)*64,cy=64+y*128;g.beginPath();for(let k=0;k<10;k++){const a=k/10*6.283-1.571,rr=k%2?7:17;g.lineTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr)}g.closePath();g.fill();
      g.beginPath();g.arc(cx,cy,28,0,6.283);g.stroke();for(let k=0;k<4;k++){const a=k*1.571+.785;g.beginPath();g.arc(cx+Math.cos(a)*40,cy+Math.sin(a)*40,3,0,6.283);g.fill()}}}
  const t=tex(c,1,1);return t};
const erm=(()=>{const[c,g]=mk(256,256),r=rng(57);g.fillStyle='#f4f1ea';g.fillRect(0,0,256,256);for(let i=0;i<3000;i++){g.strokeStyle='rgba(200,194,184,'+(.2+r()*.3)+')';g.lineWidth=1;const x=r()*256,y=r()*256;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*3,y+4+r()*6);g.stroke()}
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){const cx=32+x*64+(y%2)*32+(r()-.5)*8,cy=32+y*64+(r()-.5)*8;g.fillStyle='#0c0a08';g.beginPath();g.ellipse(cx,cy,4,9,0,0,6.283);g.fill();g.beginPath();g.moveTo(cx-6,cy+6);g.lineTo(cx,cy+15);g.lineTo(cx+6,cy+6);g.fill()}return tex(c,2,1)})();
CM.crVel=PHY({map:velvetT('#7a1020'),roughness:.9,sheen:new THREE.Color(.9,.3,.35)});CM.crVel.color.setRGB(.26,.03,.05);
CM.crCape=PHY({map:velvetT('#3a0e5a',true),roughness:.85,side:THREE.DoubleSide,sheen:new THREE.Color(.55,.3,.85)});CM.crCape.color.setRGB(.2,.08,.3);
CM.ermine=new THREE.MeshStandardMaterial({map:erm,roughness:.95});
HATS.push(['CREATOR CROWN',g=>{const y0=HT()-.085,hb=.066,G1=CM.gold24,G2=CM.goldSat;
  // the band: polished gold, a satin centre strip, pearls along the bottom edge
  _M(shellGeo(HF,y0,y0+hb,.011,{ny:4}),G1,g);_M(shellGeo(HF,y0+hb*.3,y0+hb*.7,.0135,{ny:2}),G2,g);
  for(const y of[y0+.004,y0+hb-.004])_M(tubeG(ringPts(HF,y,.014,64),.004,true,128),G1,g);
  for(let i=0;i<30;i++){const pr=_M(new THREE.SphereGeometry(.0058,12,10),CM.pearl,g);pr.position.copy(fitP(HF,i/30*6.283,y0-.002,.016))}
  const GEMS=[CM.ruby,CM.sapph,CM.emer,CM.sapph],cut=new THREE.IcosahedronGeometry(.017,0),cutS=new THREE.OctahedronGeometry(.011,0);
  // eight points: four tall crosses-and-orbs between four fleur points, a cut gem set into the band under each
  for(let i=0;i<8;i++){const a=i/8*6.283,tall=i%2===0,pp=fitP(HF,a,y0+hb,.012),h=tall?.085:.06;
    const sp=new THREE.LatheGeometry([0,.4,.75,1].map((u,j)=>new THREE.Vector2([.017,.012,.007,.001][j],u*h)),6);const k=_M(sp,G1,g);k.position.copy(pp).add(new THREE.Vector3(0,-.004,0));k.rotation.y=a;
    if(tall){const pe=_M(new THREE.SphereGeometry(.009,14,10),CM.pearl,g);pe.position.copy(pp).add(new THREE.Vector3(0,h+.004,0))}
    else for(const sd of[-1,1]){const lf=_M(new THREE.SphereGeometry(.012,12,8),G1,g);lf.scale.set(.6,1.2,.45);lf.position.copy(pp).add(new THREE.Vector3(Math.cos(a)*sd*.014,h*.55,-Math.sin(a)*sd*.014));lf.rotation.z=sd*.6}
    const gm=_M(i%2?cutS:cut,i%2?CM.crGem:GEMS[(i/2)|0],g);gm.position.copy(fitP(HF,a,y0+hb*.5,.024));gm.lookAt(gm.position.clone().add(gm.position.clone().sub(new THREE.Vector3(0,gm.position.y,HF.zc))));gm.scale.set(1,1.15,.55)}
  // four arches meeting over a red velvet cap, an orb and a cross on top
  let rx=0,rz=0;for(let i=0;i<24;i++){const pp=fitP(HF,i/24*6.283,y0+hb,0);rx=Math.max(rx,Math.abs(pp.x));rz=Math.max(rz,Math.abs(pp.z-HF.zc))}
  const cap=_M(new THREE.SphereGeometry(1,32,16,0,6.283,0,Math.PI/2),CM.crVel,g);cap.scale.set(rx*.97,.1,rz*.97);cap.position.set(0,y0+hb-.014,HF.zc);
  const top=new THREE.Vector3(0,y0+hb+.1,HF.zc);
  for(let i=0;i<4;i++){const a=i/4*6.283+.39,b=fitP(HF,a,y0+hb,.012),pts=[];for(let k=0;k<=16;k++){const u=k/16,e=Math.sin(u*Math.PI/2);pts.push(new THREE.Vector3(b.x*(1-u)+top.x*u,b.y+(top.y-b.y)*Math.sin(u*Math.PI/2)**.6+.02*Math.sin(u*Math.PI),(b.z-HF.zc)*(1-u)*(1-e*.15)+HF.zc))}
    _M(tubeG(pts,.0045,false,40),G1,g);for(let k=3;k<16;k+=3){const pe=_M(new THREE.SphereGeometry(.0042,10,8),CM.pearl,g);pe.position.copy(pts[k]).add(new THREE.Vector3(0,.004,0))}}
  const orb=_M(new THREE.SphereGeometry(.019,24,16),G1,g);orb.position.copy(top).add(new THREE.Vector3(0,.016,0));
  {const rp=[];for(let k=0;k<32;k++){const a=k/32*6.283;rp.push(new THREE.Vector3(Math.sin(a)*.0195,0,Math.cos(a)*.0195).add(orb.position))}_M(tubeG(rp,.0025,true,48),G2,g)}
  box(.0075,.036,.0075,G1,0,orb.position.y+.035,HF.zc,g);box(.025,.0075,.0075,G1,0,orb.position.y+.041,HF.zc,g);
  const fg=_M(new THREE.OctahedronGeometry(.022,0),CM.ruby,g);fg.position.copy(fitP(HF,0,y0+hb*.5,.03));fg.scale.set(1,1.35,.55)},'creator']);
BODIES.push(['CREATOR CAPE',g=>{const yt=BT()-.04,NX=20,NY=22,P=[],I=[],UV=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){const u=i/NX,v=j/NY,a=Math.PI+(u-.5)*1.85*(1-.12*v),y=yt-v*.5,r=BF(a,Math.max(COSFIT.bodyBot+.06,Math.min(yt,y)))+.016+v*.05+.014*Math.sin(u*Math.PI*8)*v**1.2;
     P.push(Math.sin(a)*r*(1+v*.3),y-yt,BF.zc-Math.cos(a)*r);UV.push(u*1.6,v*1.8)}for(let j=0;j<NY;j++)for(let i=0;i<NX;i++){const a=j*(NX+1)+i,b=a+1,c=a+NX+1,d=c+1;I.push(a,c,b,b,c,d)}
   const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute(P,3));geo.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));geo.setIndex(I);geo.computeVertexNormals();
   const p=new THREE.Group();p.position.y=yt;p.userData.cape=1;g.add(p);_M(geo,CM.crCape,p);
   const at=(i,j)=>{const k=(j*(NX+1)+i)*3;return new THREE.Vector3(P[k],P[k+1],P[k+2])},edge=[];
   for(let j=0;j<=NY;j++)edge.push(at(0,j));for(let i=1;i<=NX;i++)edge.push(at(i,NY));for(let j=NY-1;j>=0;j--)edge.push(at(NX,j));
   _M(tubeG(edge,.0075,false,220),CM.gold24,p);
   // ermine fur: a thick white collar with black tails, and a strip down each front edge
   _M(shellGeo(BF,yt-.045,yt+.03,.04,{ny:4}),CM.ermine,g);
   // a gold chain across the chest between two jewelled clasps
   const cl=[];for(const sd of[-1,1]){const pp=fitP(BF,sd*.85,yt-.01,.04),c0=_M(new THREE.CylinderGeometry(.032,.032,.012,24),CM.gold24,g);c0.position.copy(pp);c0.lookAt(pp.clone().add(pp.clone().sub(new THREE.Vector3(0,pp.y,BF.zc))));c0.rotateX(Math.PI/2);
     const gm=_M(new THREE.IcosahedronGeometry(.016,0),CM.ruby,g);gm.position.copy(fitP(BF,sd*.85,yt-.01,.05));cl.push(pp)}
   const ch=[];for(let k=0;k<=14;k++){const u=k/14,q=cl[0].clone().lerp(cl[1],u);q.y-=.05*Math.sin(u*Math.PI);q.z-=.012*Math.sin(u*Math.PI);ch.push(q)}
   for(let k=0;k<ch.length;k++){const lk=_M(new THREE.TorusGeometry(.007,.0022,6,10),CM.gold24,g);lk.position.copy(ch[k]);lk.rotation.y=k%2?Math.PI/2:0}},'creator']);
const COSL={hat:HATS,face:FACES,body:BODIES,arm:ARMSC};
const isCrCos=(L,i)=>!!(L[i]&&L[i][2]==='creator');

const cosOf=(v,L)=>{v=Math.floor(+v);return v>=0&&v<L.length?v:0};
myHat=cosOf(myHat,HATS);myFace=cosOf(myFace,FACES);myBody=cosOf(myBody,BODIES);myArm=cosOf(myArm,ARMSC);if(!myCreator){if(isCrCos(HATS,myHat))myHat=0;if(isCrCos(BODIES,myBody))myBody=0}
function wearCos(A,h,f,b=0,ar=0){const key=h+'|'+f+'|'+b+'|'+ar;if(A.cosKey===key)return;A.cosKey=key;A.spin=[];
  for(const o of A.cosAll||[])o.parent&&o.parent.remove(o);A.cosAll=[];
  const add=(host,it,arg,dy)=>{if(!host||!it||!it[1])return;const sub=new THREE.Group();sub.position.y=dy||0;it[1](sub,arg);host.add(sub);A.cosAll.push(sub);
    sub.traverse(o=>{if(o.userData.spin||o.userData.bob||o.userData.cape)A.spin.push(o);if(o.isMesh)o.castShadow=true})};
  if(A.head){add(A.head,HATS[h]);add(A.head,FACES[f])}
  if(A.head)add(A.torso,BODIES[b]);
  if(A.arms&&!A.mon)for(const k of['right','left']){const R=A.arms[k];if(!R||!R.hand)continue;add(R.hand,ARMSC[ar],R.side);if(R.hand.userData.band)for(const o of R.hand.userData.band)o.visible=!ar}}
function spinCos(A,dt){if(A.spin)for(const o of A.spin){if(o.userData.spin)o.rotation.y+=dt*o.userData.spin;if(o.userData.bob)o.position.y=o.userData.bob+Math.sin(t*2)*.015;if(o.userData.cape)o.rotation.x=.12+Math.sin(t*2.3+o.id)*.06}}
// the wardrobe: hats along one wall, face things along the other; touch one (or look at it and press E) to wear it
const COS={list:[],aim:null,cd:0,vis:true};
// vertex clustering: a quick low-detail copy of a mesh (plain colour, no texture needed)
const LOWG={};function lowGeo(name,cell,src){if(LOWG[name])return LOWG[name];const g=src||modelGeo(name),P=g.attributes.position,I=g.index?g.index.array:null,n=I?I.length:P.count;
  const key=new Map(),sum=[],idx=new Int32Array(P.count);for(let i=0;i<P.count;i++){const k=Math.round(P.getX(i)/cell)+','+Math.round(P.getY(i)/cell)+','+Math.round(P.getZ(i)/cell);
    let c=key.get(k);if(c===undefined){c=sum.length;key.set(k,c);sum.push([0,0,0,0])}const S2=sum[c];S2[0]+=P.getX(i);S2[1]+=P.getY(i);S2[2]+=P.getZ(i);S2[3]++;idx[i]=c}
  const pos=new Float32Array(sum.length*3);sum.forEach((v,i)=>{pos[i*3]=v[0]/v[3];pos[i*3+1]=v[1]/v[3];pos[i*3+2]=v[2]/v[3]});
  const out=[],seen=new Set();for(let t=0;t<n;t+=3){const a=idx[I?I[t]:t],b=idx[I?I[t+1]:t+1],c=idx[I?I[t+2]:t+2];if(a===b||b===c||a===c)continue;const k=[a,b,c].sort((x,y)=>x-y).join(',');if(seen.has(k))continue;seen.add(k);out.push(a,b,c)}
  const ng=new THREE.BufferGeometry();ng.setAttribute('position',new THREE.BufferAttribute(pos,3));ng.setIndex(out);ng.computeVertexNormals();ng.computeBoundingSphere();return LOWG[name]=ng}
{const l=LOBBY_L,y0=LY[l];
 const lab=txt=>{const[c,g]=mk(256,64);g.fillStyle='rgba(20,14,10,.78)';g.fillRect(0,8,256,48);g.fillStyle='#f2e2c0';g.font='26px "Courier New", monospace';g.textAlign='center';g.fillText(txt,128,42,240);
   const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(c),transparent:true,depthWrite:false}));sp.scale.set(.7,.175,1);return sp};
 const row=(L,type,z,face)=>{const pub=L.map((it,i)=>[it,i]).filter(([it])=>!it[2]),n=pub.length,x0=71.8,x1=85.2;pub.forEach(([it,i],j)=>{const x=x0+(x1-x0)*j/(n-1),g=new THREE.Group();g.position.set(x,y0,z);G[l].add(g);
   const top=type==='body'?.62:type==='arm'?.74:1;cyl(.2,.24,top,mWoodD,0,top/2,0,g,16);cyl(.25,.25,.04,mBrass,0,top+.02,0,g,16);const d=new THREE.Group();d.rotation.y=face;g.add(d);
   const sb=new THREE.Group();
   if(type==='hat'||type==='face'){d.position.y=1.2;const hm=new THREE.Mesh(lowGeo('sHead',.012),mManq);hm.scale.setScalar(.78);d.add(hm);cyl(.05,.07,.12,mManq,0,-.11,0,d,12);sb.scale.setScalar(.78)}
   else if(type==='body'){d.position.y=.82;sb.scale.setScalar(.72);const bm=new THREE.Mesh(lowGeo('sBody',.014),mManq);bm.scale.setScalar(.72);d.add(bm)}
   else{d.position.y=.98;sb.scale.setScalar(1.15);const am=new THREE.Mesh(lowGeo('hand',.006,handGeo(false)),mManq);am.scale.setScalar(1.15);d.add(am);cyl(.07,.07,.2,mManq,0,-.16,0,d,16)}
   if(it[1]){it[1](sb,-1);d.add(sb)}
   const lb=lab(it[0]);lb.position.y=type==='body'?1.45:type==='arm'?1.42:1.72;g.add(lb);colliders.push({l,h:top+.05,x0:x-.27,x1:x+.27,z0:z-.27,z1:z+.27});
   COS.list.push({type,i,g,d,face,p:new THREE.Vector3(x,y0+d.position.y+.02,z)})})};
 row(HATS,'hat',15.9,Math.PI);row(BODIES,'body',18.6,0);row(FACES,'face',32.1,0);row(ARMSC,'arm',29.4,Math.PI);
 // aisle signs
 for(const[txt,z,ry]of[['HATS',13.15,0],['BODY',16.55,Math.PI],['FACES',34.85,Math.PI],['ARMS',31.45,0]]){const[c,g2]=mk(256,64);g2.fillStyle='#2a1a10';g2.fillRect(0,0,256,64);g2.strokeStyle='#d8a83a';g2.lineWidth=4;g2.strokeRect(4,4,248,56);
   g2.fillStyle='#f2d890';g2.font='bold 38px "Courier New", monospace';g2.textAlign='center';g2.fillText(txt,128,46);const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.4,.35),new THREE.MeshBasicMaterial({map:tex(c)}));
   sg.position.set(63.9,y0+2.3,z+(ry?-.01:.01));sg.rotation.y=ry;G[l].add(sg)}}
/* ---------- the golden poop (creator joke item) ----------
   VR: reach behind you to your rear, squeeze the trigger and a 24 karat golden poop appears in that hand; swing and let go to throw.
   Flat screen: G throws one. Whoever it hits (another player, the creature, a dummy or the solo creature) blows apart with a boom.
   It's only for fun: nobody is killed, the pieces pull back together after a few seconds. */
function poopMesh(){const g=new THREE.Group(),m=CM.gold24;
  [[.038,.02,0],[.029,.017,.026],[.02,.014,.048],[.012,.01,.066]].forEach(([R,r,y],i)=>{const t=new THREE.Mesh(new THREE.TorusGeometry(R,r,14,28),m);t.rotation.x=Math.PI/2;t.position.y=y+.02;t.rotation.z=i*.7;g.add(t)});
  const tip=new THREE.Mesh(new THREE.ConeGeometry(.012,.03,14),m);tip.position.y=.1;tip.rotation.z=.35;g.add(tip);
  const base=new THREE.Mesh(new THREE.SphereGeometry(.044,20,12),m);base.scale.y=.45;base.position.y=.012;g.add(base);
  g.traverse(o=>{if(o.isMesh)o.castShadow=true});return g}
const POOP={held:{left:null,right:null},hist:{left:[],right:[]},prevT:{left:0,right:0},list:[],booms:[],gibs:[],light:null,cd:0},MBOOM={t:0};
{const[c,g]=mk(128,128),gr=g.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,'rgba(255,250,220,1)');gr.addColorStop(.3,'rgba(255,200,90,.8)');gr.addColorStop(1,'rgba(255,140,40,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(c),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));sp.visible=false;scene.add(sp);POOP.light={position:sp.position,sp,intensity:0}}
const _pp1=new THREE.Vector3(),_pp2=new THREE.Vector3(),_pp3=new THREE.Vector3();
function poopSeg(p,a,b){_pp1.subVectors(b,a);const l2=_pp1.lengthSq()||1e-6;const u=Math.max(0,Math.min(1,_pp2.subVectors(p,a).dot(_pp1)/l2));return _pp3.copy(a).addScaledVector(_pp1,u).distanceTo(p)}
function poopThrow(p,v,own){const o=poopMesh();o.scale.setScalar(1.15);o.position.copy(p);scene.add(o);POOP.list.push({o,v:v.clone(),t:0,own,landed:-1,spin:new THREE.Vector3((Math.random()-.5)*12,(Math.random()-.5)*12,(Math.random()-.5)*12)});
  if(own&&mpOn())mpSend({t:'poop',p:[+p.x.toFixed(3),+p.y.toFixed(3),+p.z.toFixed(3)],v:[+v.x.toFixed(3),+v.y.toFixed(3),+v.z.toFixed(3)]});
  if(ac){const t0=ac.currentTime,o2=ac.createOscillator();o2.type='triangle';o2.frequency.setValueAtTime(900,t0);o2.frequency.exponentialRampToValueAtTime(300,t0+.25);env(o2,.12,.01,.25,t0).connect(out(.3));o2.start(t0);o2.stop(t0+.3)}}
function boomSound(p){if(!ac)return;const t0=ac.currentTime,n=ac.sampleRate*1.6|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);
  for(let i=0;i<n;i++){const k=i/n;d[i]=(Math.random()*2-1)*Math.pow(1-k,2.2)}
  const src=ac.createBufferSource();src.buffer=b;const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(2400,t0);lp.frequency.exponentialRampToValueAtTime(180,t0+1.4);
  const g=ac.createGain();g.gain.setValueAtTime(1.6,t0);g.gain.exponentialRampToValueAtTime(.001,t0+1.6);src.connect(lp);lp.connect(g);g.connect(out(.7));src.start(t0);
  const th=ac.createOscillator();th.type='sine';th.frequency.setValueAtTime(110,t0);th.frequency.exponentialRampToValueAtTime(28,t0+.7);env(th,1.4,.005,1.1,t0).connect(out(.4));th.start(t0);th.stop(t0+1.3);
  try{sfx('splat',1,0,null,.7)}catch(e){}}
// the blast itself: light, sound, blood and meat everywhere
function poopFx(p){boomSound(p);POOP.light.position.copy(p);POOP.light.intensity=14;rumble(.8,.8,350);
  const n0=PIECES.length;gibs(null,p.x,p.y,p.z,30,8);for(let i=n0;i<PIECES.length;i++)POOP.gibs.push({pc:PIECES[i],t:14});
  bleed(p.x,p.y,p.z,320,6.5);wallSplatAround(p);const fl=groundAt(levelOf(p.y),p.x,p.z);for(let i=0;i<14;i++)splat(p.x+(Math.random()-.5)*3.2,fl,p.z+(Math.random()-.5)*3.2,.25+Math.random()*.55);bloodPool(p.x,fl,p.z,2.4);
  const me=camera.getWorldPosition(_pp1);if(me.distanceTo(p)<2.2){screenSplat();splatT=2.5}}
// an ape (another player or a dummy) bursts: every piece flies out from the blast and pulls back together after 5 seconds
function poopBlowApe(A,p,reform=true){if(!A||A.tear)return;const fix=p.clone();tearApart(A,()=>fix);const T=A.tear;if(!T)return;T.gi=-1;
  for(const q of T.P){q.v.subVectors(q.o.position,fix);q.v.y=Math.max(.2,q.v.y);q.v.normalize().multiplyScalar(5+Math.random()*4);q.v.y+=2.5+Math.random()*2.5;q.spin.multiplyScalar(2.5)}
  if(reform)POOP.booms.push({A,t:5})}
function poopBoom(id,p){poopFx(p);
  if(id==='mon'){MBOOM.t=6;M.state='wander';M.target=null;M.heard=99;showFloor('You blew the creature to pieces! It pulls itself back together...');return}
  if(id&&id.startsWith('npc')){const N=NPCS.get(id);if(N){poopBlowApe(N.ape,p,false);N.ape.corpse=true}return}
  if(id===MP.id){showFloor('BOOM! You got hit by the golden poop.');screenSplat();splatT=3;rumble(1,1,500);return}
  if(game==='play'&&!soloAI&&id===monsterId){MBOOM.t=4.5;return}
  const P=MP.players.get(id);if(P)poopBlowApe(P.ape,p)}
// in a multiplayer round the golden poop kills: a survivor it hits is out (in pieces, watching as a ghost);
// the creature it hits is blown apart, out of action for 6 seconds, and pulls itself together somewhere else
function poopKill(v,p){poopFx(p);
  if(v===monsterId){MBOOM.t=6;if(v===MP.id){showFloor('BOOM! The golden poop blew you to pieces. Re-forming...');screenSplat();splatT=3;rumble(1,1,700);grabCD=Math.max(grabCD,6);
      setTimeout(()=>{if(game==='play'&&myRole==='monster'){const sp=randomSpawn();teleport(sp,sp.yaw)}},6000)}return}
  if(game!=='play'||deadSet.has(v))return;deadSet.add(v);
  if(v===MP.id){hidden=null;myRole='ghost';eliminatedT=2.8;scream();rumble(1,1,900);screenSplat();splatT=3;if(inVR)poopBlowApe(LA,p,false);showFloor('BOOM! You got blown up by the golden poop.')}
  else{const P=MP.players.get(v);if(P&&P.init)poopBlowApe(P.ape,p,false)}
  if(MP.host)hostCheck()}
// what a flying poop can hit: [id, a, b, radius] as a capsule from a to b
function poopTargets(){const T=[];
  for(const P of MP.players.values()){if(!P.init)continue;const isMon=game==='play'&&!soloAI&&P.id===monsterId;
    if(isMon){if(MBOOM.t<=0)T.push([P.id,new THREE.Vector3(P.hp.x,P.hp.y-1.05,P.hp.z),new THREE.Vector3(P.hp.x,P.hp.y+.3,P.hp.z),.6]);continue}
    const A=P.ape;if(!A.g.visible||A.tear||A.corpse)continue;T.push([P.id,new THREE.Vector3(P.hp.x,P.hp.y+.12,P.hp.z),new THREE.Vector3(P.hp.x,P.hp.y-.72,P.hp.z),.32])}
  for(const[id,N]of NPCS){const A=N.ape;if(!A.g.visible||A.tear||A.corpse)continue;const tp=A.torso.getWorldPosition(new THREE.Vector3()),hp=A.head?A.head.getWorldPosition(new THREE.Vector3()):tp.clone().add(new THREE.Vector3(0,.5,0));T.push([id,tp.add(new THREE.Vector3(0,-.25,0)),hp.add(new THREE.Vector3(0,.12,0)),.32])}
  if(game==='play'&&soloAI&&M.g.visible&&MBOOM.t<=0)T.push(['mon',new THREE.Vector3(M.x,M.y+.2,M.z),new THREE.Vector3(M.x,M.y+2.5,M.z),.6]);
  return T}
function poopKey(){if(!myCreator||!myPoop||isMonLocal()||myRole==='ghost'||POOP.cd>0)return;POOP.cd=.35;camera.getWorldPosition(_pp1);camera.getWorldDirection(_pp2);
  poopThrow(_pp1.clone().addScaledVector(_pp2,.45).add(new THREE.Vector3(0,-.12,0)),_pp2.clone().multiplyScalar(11).add(new THREE.Vector3(0,2.2,0)),true)}
function poopFrame(dt){POOP.cd-=dt;
  // VR: grab one from behind, hold it, throw it
  const can=myCreator&&myPoop&&inVR&&!isMonLocal()&&myRole!=='ghost';
  for(const k of['left','right']){const h=hands[k],held=POOP.held[k];
    if(!h||!h.grip){if(held){scene.remove(held);POOP.held[k]=null}continue}
    const H=POOP.hist[k];H.push({p:h.last.clone(),dt});if(H.length>6)H.shift();
    const tr=h.trigIn||0,was=POOP.prevT[k];POOP.prevT[k]=tr;
    if(!held&&can&&tr>.6&&was<=.6){LA.torso.getWorldPosition(_pp1);const by=LA.bodyYaw||yaw;_pp1.x+=Math.sin(by)*.2;_pp1.z+=Math.cos(by)*.2;_pp1.y-=.18;
      if(h.last.distanceTo(_pp1)<.3){const o=poopMesh();o.scale.setScalar(1.15);scene.add(o);POOP.held[k]=o;hapt(k,.8,80);
        if(ac){const t0=ac.currentTime,o2=ac.createOscillator();o2.frequency.setValueAtTime(420,t0);o2.frequency.exponentialRampToValueAtTime(1400,t0+.18);env(o2,.18,.005,.2,t0).connect(out(.3));o2.start(t0);o2.stop(t0+.25)}}}
    if(held){held.position.copy(h.last);if(h.grip)h.grip.getWorldQuaternion(held.quaternion);
      if(tr<.3||!can){scene.remove(held);POOP.held[k]=null;let tt=0;const v=new THREE.Vector3();if(H.length>2){for(let i=1;i<H.length;i++)tt+=H[i].dt;v.subVectors(H[H.length-1].p,H[0].p).divideScalar(Math.max(tt,1e-3))}
        if(can)poopThrow(h.last.clone(),v.multiplyScalar(1.35),true)}}}
  // flying poops
  const tg=POOP.list.length?poopTargets():[];
  for(let i=POOP.list.length-1;i>=0;i--){const q=POOP.list[i],o=q.o;q.t+=dt;
    if(q.landed<0){const p0=o.position.clone();q.v.y-=9.8*dt;o.position.addScaledVector(q.v,dt);o.rotation.x+=q.spin.x*dt;o.rotation.z+=q.spin.z*dt;
      const lv=levelOf(o.position.y+.3),fl=groundAt(lv,o.position.x,o.position.z)+.02;
      if(isWall(lv,Math.floor(o.position.x/S),Math.floor(o.position.z/S))){o.position.addScaledVector(q.v,-dt*1.5);q.v.x*=-.4;q.v.z*=-.4}
      if(o.position.y<fl){o.position.y=fl;if(q.v.y<-2.5){q.v.y*=-.35;q.v.x*=.6;q.v.z*=.6}else{q.landed=0;o.rotation.set(0,o.rotation.y,0)}}
      if(q.own&&q.t>.04){let hit=null;const sp=new THREE.Vector3();for(let k=1;k<=4&&!hit;k++){sp.lerpVectors(p0,o.position,k/4);for(const[id,a,b,r]of tg)if(poopSeg(sp,a,b)<r+.07){hit=id;o.position.copy(sp);break}}
        if(hit){const p=o.position.clone(),pa=[+p.x.toFixed(3),+p.y.toFixed(3),+p.z.toFixed(3)];scene.remove(o);POOP.list.splice(i,1);
          const local=hit==='mon'||hit.startsWith('npc');
          if(!local&&game==='play'&&!soloAI){mpSend({t:'pkill',victim:hit,p:pa});poopKill(hit,p)}
          else{poopBoom(hit,p);if(mpOn()&&!local)mpSend({t:'pboom',id:hit,p:pa})}continue}}}
    else{q.landed+=dt;o.rotation.y+=dt*1.5}
    if(q.t>7||q.landed>3){scene.remove(o);POOP.list.splice(i,1)}}
  // put blown-up apes back together, clear old meat
  for(let i=POOP.booms.length-1;i>=0;i--){const b=POOP.booms[i];b.t-=dt;if(b.t<=0){if(b.A.tear)untear(b.A);POOP.booms.splice(i,1)}}
  for(let i=POOP.gibs.length-1;i>=0;i--){const g=POOP.gibs[i];g.t-=dt;if(g.t<=0){scene.remove(g.pc.o);const j=PIECES.indexOf(g.pc);if(j>=0)PIECES.splice(j,1);POOP.gibs.splice(i,1)}}
  {const L=POOP.light;if(L.intensity>0){L.intensity=Math.max(0,L.intensity-dt*30);const k=L.intensity/14;L.sp.visible=k>0;L.sp.scale.setScalar(1.5+(1-k)*3.5);L.sp.material.opacity=k}else L.sp.visible=false}
  // the creature is in pieces for a few seconds
  if(MBOOM.t>0){MBOOM.t-=dt;M.g.visible=false;RM.g.visible=false;for(const k in RBK)RBK[k].g.visible=false;skinMonster()}}
// the creator's corner of the wardrobe: three gold stands facing the mirror, only there for the creator
let crBuilt=false;
function buildCreatorStands(){if(crBuilt||!myCreator)return;crBuilt=true;const l=LOBBY_L,y0=LY[l];
  const sign=(txt,w,h,col)=>{const[c,g]=mk(256,64);g.fillStyle='rgba(24,14,0,.85)';g.fillRect(0,4,256,56);g.strokeStyle='#f2c44a';g.lineWidth=3;g.strokeRect(2,6,252,52);
    g.fillStyle=col||'#ffd86a';g.font='bold 26px "Courier New", monospace';g.textAlign='center';g.fillText(txt,128,42,240);const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(c),transparent:true,depthWrite:false}));sp.scale.set(w,h,1);return sp};
  const top=sign('\u2605 CREATOR \u2605',1.3,.33);top.position.set(87.5,y0+3.35,24);G[l].add(top);
  const items=[['gold',1,19,'GOLDEN FUR'],['hat',HATS.findIndex(it=>it[2]==='creator'),20.5,'CREATOR CROWN'],['body',BODIES.findIndex(it=>it[2]==='creator'),27.5,'CREATOR CAPE'],['poop',1,29,'GOLDEN POOP']];
  for(const[type,i,z,label]of items){const x=86.6,face=Math.PI/2,g=new THREE.Group();g.position.set(x,y0,z);G[l].add(g);
    const tp=type==='body'?.62:1;cyl(.2,.24,tp,mWoodD,0,tp/2,0,g,16);cyl(.25,.25,.04,mBrass,0,tp+.02,0,g,16);cyl(.255,.255,.012,CM.gold,0,tp*.82,0,g,16);
    const d=new THREE.Group();d.rotation.y=face;g.add(d);const sb=new THREE.Group();
    if(type==='hat'){d.position.y=1.2;const hm=new THREE.Mesh(lowGeo('sHead',.012),mManq);hm.scale.setScalar(.78);d.add(hm);cyl(.05,.07,.12,mManq,0,-.11,0,d,12);sb.scale.setScalar(.78);HATS[i][1](sb,-1);d.add(sb)}
    else if(type==='body'){d.position.y=.82;const bm=new THREE.Mesh(lowGeo('sBody',.014),mManq);bm.scale.setScalar(.72);d.add(bm);sb.scale.setScalar(.72);BODIES[i][1](sb,-1);d.add(sb)}
    else if(type==='poop'){d.position.y=1.12;const pm=poopMesh();pm.scale.setScalar(1.6);d.add(pm)}
    else{d.position.y=1.2;const hm=new THREE.Mesh(modelGeo('sHead'),CM.gold24);hm.scale.setScalar(.78);d.add(hm);cyl(.05,.07,.12,CM.gold24,0,-.11,0,d,12)}
    const lb=sign(label,.7,.175,'#fff1c4');lb.position.y=type==='body'?1.45:1.72;g.add(lb);colliders.push({l,h:tp+.05,x0:x-.27,x1:x+.27,z0:z-.27,z1:z+.27});
    COS.list.push({type,i,g,d,face,p:new THREE.Vector3(x,y0+d.position.y+.02,z)})}}
function unlockCreator(){myCreator=true;try{localStorage.setItem('hush-creator',CREATOR_H)}catch(e){}buildCreatorStands();try{labCreator()}catch(e){}
  if(myRole!=='monster')setApeLook(LA,myColor,'',true,myGold);profileChanged();
  mpStatus('Creator unlocked on this device. Your creator stands are in the wardrobe, either side of the mirror.');showFloor('Welcome back, creator.')}
function equipCos(e){if(e.type==='poop'){if(!myCreator)return;myPoop=!myPoop;try{localStorage.setItem('hush-poop',myPoop?'1':'0')}catch(x){}
    showFloor(myPoop?(inVR?'Golden poop ready: reach behind you and squeeze the trigger, then throw.':'Golden poop ready: press G to throw one.'):'Golden poop put away.');return}
  if(e.type==='gold'){if(!myCreator)return;myGold=!myGold;try{localStorage.setItem('hush-gold',myGold?'1':'0')}catch(x){}showFloor(myGold?'Your fur turns to gold.':'Your fur goes back to normal.');
    if(myRole!=='monster')setApeLook(LA,myColor,'',myCreator,myGold);profileChanged();return}
  if(((e.type==='hat'&&isCrCos(HATS,e.i))||(e.type==='body'&&isCrCos(BODIES,e.i)))&&!myCreator)return;
  if(e.type==='hat')myHat=e.i;else if(e.type==='face')myFace=e.i;else if(e.type==='body')myBody=e.i;else myArm=e.i;try{localStorage.setItem('hush-cos',[myHat,myFace,myBody,myArm].join(','))}catch(x){}
  const L=COSL[e.type];showFloor(e.i?'You put on the '+L[e.i][0].toLowerCase()+'.':'You took it off.');if(ac){const t0=ac.currentTime,o=ac.createOscillator();o.frequency.setValueAtTime(660,t0);o.frequency.exponentialRampToValueAtTime(990,t0+.08);env(o,.12,.005,.15,t0).connect(out(.3));o.start(t0);o.stop(t0+.2)}profileChanged()}
function cosFrame(dt){COS.cd-=dt;if(levelOf(pos.y)!==LOBBY_L||pos.x<69.5||pos.y>LY[LOBBY_L]+1.2){COS.aim=null;if(COS.vis){COS.vis=false;for(const e of COS.list)e.d.visible=false}return}
  COS.vis=true;for(const e of COS.list)e.d.visible=Math.hypot(e.p.x-pos.x,e.p.z-pos.z)<6.5;
  for(const e of COS.list){e.d.rotation.y=e.face+Math.sin(t*.7+e.i)*.6;const on=({hat:myHat,face:myFace,body:myBody,arm:myArm,gold:myGold?1:0,poop:myPoop?1:0})[e.type]===e.i;e.g.children[1].material=on?mGold:mBrass}
  if(inVR){COS.aim=null;for(const k of['left','right']){const h=hands[k];if(!h||!h.grip||COS.cd>0)continue;for(const e of COS.list)if(h.last.distanceTo(e.p)<.22){equipCos(e);COS.cd=1;hapt(k,.6,60);break}}return}
  camera.getWorldPosition(_mv1);camera.getWorldDirection(_mv2);let best=null,bd=.955;
  for(const e of COS.list){_mv3.subVectors(e.p,_mv1);const d=_mv3.length();if(d>3.4)continue;const c=_mv3.dot(_mv2)/d;if(c>bd){bd=c;best=e}}COS.aim=best}
const _mv1=new THREE.Vector3(),_mv2=new THREE.Vector3(),_mv3=new THREE.Vector3();
if(myCreator)buildCreatorStands();
// the mirror: the scene is drawn a second time from a camera reflected through the glass (with the far side clipped away)
const MIR={x:87.78,z:24,w:3.4,h:2.2,rt:new THREE.WebGLRenderTarget(QUALITY.high?1024:720,QUALITY.high?1024:720,{encoding:THREE.sRGBEncoding}),cam:new THREE.PerspectiveCamera(),tm:new THREE.Matrix4()};
{const y0=LY[LOBBY_L],mm=new THREE.ShaderMaterial({uniforms:{tDiffuse:{value:MIR.rt.texture},textureMatrix:{value:MIR.tm}},
   vertexShader:'uniform mat4 textureMatrix;varying vec4 vUv;void main(){vUv=textureMatrix*vec4(position,1.0);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
   fragmentShader:'uniform sampler2D tDiffuse;varying vec4 vUv;void main(){vec3 c=texture2DProj(tDiffuse,vUv).rgb;gl_FragColor=vec4(c*0.95+vec3(0.012,0.016,0.02),1.0);}'});
 MIR.mat=mm;MIR.mesh=new THREE.Mesh(new THREE.PlaneGeometry(MIR.w,MIR.h),mm);MIR.list=[{mesh:MIR.mesh,l:LOBBY_L,g:null,sb:false}];MIR.mesh.position.set(MIR.x,y0+.3+MIR.h/2,MIR.z);MIR.mesh.rotation.y=-Math.PI/2;G[LOBBY_L].add(MIR.mesh);
 box(.06,MIR.h+.18,MIR.w+.18,mGold,MIR.x+.05,y0+.3+MIR.h/2,MIR.z,G[LOBBY_L]);box(.5,.05,MIR.w,mWoodD,MIR.x-.2,y0+.27,MIR.z,G[LOBBY_L]);
 // a dressing-room mirror: warm bulbs all round the frame, a sign over it and a rug in front
 const mBulb=new THREE.MeshBasicMaterial({color:0xffe6b0,toneMapped:false}),yc=y0+.3+MIR.h/2,L=G[LOBBY_L];
 for(let i=0;i<9;i++){const zz=MIR.z-MIR.w/2+MIR.w*i/8;for(const yy of[yc+MIR.h/2+.13,yc-MIR.h/2-.15]){blob(.045,.045,.045,mBulb,MIR.x-.02,yy,zz,L);cyl(.025,.025,.04,mBrass,MIR.x+.0,yy,zz,L,8).rotation.z=Math.PI/2}}
 for(let i=1;i<6;i++){const yy=yc-MIR.h/2+MIR.h*i/6;for(const zz of[MIR.z-MIR.w/2-.15,MIR.z+MIR.w/2+.15]){blob(.045,.045,.045,mBulb,MIR.x-.02,yy,zz,L);cyl(.025,.025,.04,mBrass,MIR.x,yy,zz,L,8).rotation.z=Math.PI/2}}
 if(QUALITY.high){const vl=new THREE.PointLight(0xffd9a0,.9,6,2);vl.position.set(MIR.x-1.2,yc+.6,MIR.z);L.add(vl)}
 {const[c,g]=mk(512,96);g.fillStyle='#2a1a10';g.fillRect(0,0,512,96);g.strokeStyle='#d8a83a';g.lineWidth=6;g.strokeRect(6,6,500,84);g.fillStyle='#ffe6b0';g.font='bold 52px "Courier New", monospace';g.textAlign='center';g.fillText('LOOKING GOOD',256,66);
  const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.25,.22),new THREE.MeshBasicMaterial({map:tex(c),toneMapped:false}));sg.position.set(MIR.x-.04,yc+MIR.h/2+.37,MIR.z);sg.rotation.y=-Math.PI/2;L.add(sg)}
 {const[c,g]=mk(256,256);g.fillStyle='#5a1a22';g.fillRect(0,0,256,256);g.strokeStyle='#d8a83a';g.lineWidth=10;g.strokeRect(14,14,228,228);g.lineWidth=3;g.strokeRect(34,34,188,188);
  for(let i=0;i<4;i++){g.fillStyle='#d8a83a';g.beginPath();g.arc(128,128,18+i*22,0,7);g.globalAlpha=.25;g.fill()}g.globalAlpha=1;
  const rug=new THREE.Mesh(new THREE.PlaneGeometry(2.6,3.4),new THREE.MeshStandardMaterial({map:tex(c),roughness:.95}));rug.rotation.x=-Math.PI/2;rug.position.set(MIR.x-1.8,y0+.012,MIR.z);rug.receiveShadow=true;L.add(rug)}}
const MIRA=buildApe(true,0);MIRA.g.visible=false;MIRA.tag.visible=false;
{const tm=MIRA.tag.material.map;tm.wrapS=THREE.RepeatWrapping;tm.repeat.set(-1,1);tm.offset.set(1,0);tm.needsUpdate=true}
// a mirror for the sandbox: on a wall, or standing on legs out in the open; only there while you're in the sandbox
function addMirror(l,x,z,ry,w,h,stand){const g=new THREE.Group(),y0=floorY(l,x,z),yb=stand?.25:.3;g.position.set(x,y0,z);g.rotation.y=ry;G[l].add(g);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),MIR.mat);m.position.set(0,yb+h/2,0);g.add(m);
  box(w+.16,h+.16,.05,mGold,0,yb+h/2,-.03,g);box(w+.3,.06,.12,mGold,0,yb+h+.1,-.02,g);
  if(stand){for(const sd of[-1,1]){cyl(.035,.04,yb+h*.6,mWoodD,sd*(w/2-.1),(yb+h*.6)/2,-.12,g,10);box(.08,.04,.6,mWoodD,sd*(w/2-.1),.02,-.12,g)}colliders.push({l,h:yb+h,x0:x-w/2,x1:x+w/2,z0:z-.3,z1:z+.3})}
  g.visible=false;MIR.list.push({mesh:m,l,g,sb:true});return g}
const _mr={rp:new THREE.Vector3(),cp:new THREE.Vector3(),n:new THREE.Vector3(),view:new THREE.Vector3(),la:new THREE.Vector3(),tg:new THREE.Vector3(),hp:new THREE.Vector3(),rot:new THREE.Matrix4(),pl:new THREE.Plane(),clip:new THREE.Vector4(),q:new THREE.Vector4()};
function mirrorFrame(dt){
  for(const E of MIR.list)if(E.g)E.g.visible=game==='sandbox';
  const lv=levelOf(pos.y);let E=null,bd=14;for(const e of MIR.list){if(e.l!==lv||(e.sb&&game!=='sandbox'))continue;e.mesh.getWorldPosition(_mr.rp);const d=Math.hypot(_mr.rp.x-pos.x,_mr.rp.z-pos.z);if(d<bd){bd=d;E=e}}
  if(!E||(E===MIR.list[0]&&(pos.x<69.5||pos.y>LY[LOBBY_L]+1.2)))return;const MM=E.mesh;
  MIR.fr=(MIR.fr||0)+1;if(!QUALITY.high&&(MIR.fr&1))return;   // on Quest the reflection updates every other frame
  const R=_mr;if(inVR)camera.getWorldPosition(R.hp);else R.hp.set(pos.x,pos.y+restH(),pos.z);
  MIRA.talkLvl=VC.lvl;wearCos(MIRA,myHat,myFace,myBody,myArm);spinCos(MIRA,dt);MIRA.pitch=lookPitch();poseApe(MIRA,R.hp,yaw,dt,inVR?localHand('left'):null,inVR?localHand('right'):null,true);
  const xc=renderer.xr.isPresenting?renderer.xr.getCamera(camera):null,cam=xc&&xc.cameras&&xc.cameras[0]?xc.cameras[0]:camera;
  MM.updateMatrixWorld();R.rp.setFromMatrixPosition(MM.matrixWorld);R.cp.setFromMatrixPosition(cam.matrixWorld);R.rot.extractRotation(MM.matrixWorld);R.n.set(0,0,1).applyMatrix4(R.rot);
  R.view.subVectors(R.rp,R.cp);if(R.view.dot(R.n)>0)return;R.view.reflect(R.n).negate().add(R.rp);
  R.rot.extractRotation(cam.matrixWorld);R.la.set(0,0,-1).applyMatrix4(R.rot).add(R.cp);R.tg.subVectors(R.rp,R.la).reflect(R.n).negate().add(R.rp);
  const V2=MIR.cam;V2.position.copy(R.view);V2.up.set(0,1,0).applyMatrix4(R.rot).reflect(R.n);V2.lookAt(R.tg);V2.far=cam.far||40;V2.updateMatrixWorld();V2.projectionMatrix.copy(cam.projectionMatrix);
  MIR.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);MIR.tm.multiply(V2.projectionMatrix);MIR.tm.multiply(V2.matrixWorldInverse);MIR.tm.multiply(MM.matrixWorld);
  R.pl.setFromNormalAndCoplanarPoint(R.n,R.rp);R.pl.applyMatrix4(V2.matrixWorldInverse);R.clip.set(R.pl.normal.x,R.pl.normal.y,R.pl.normal.z,R.pl.constant);
  const e=V2.projectionMatrix.elements;R.q.x=(Math.sign(R.clip.x)+e[8])/e[0];R.q.y=(Math.sign(R.clip.y)+e[9])/e[5];R.q.z=-1;R.q.w=(1+e[10])/e[14];
  R.clip.multiplyScalar(2/R.clip.dot(R.q));e[2]=R.clip.x;e[6]=R.clip.y;e[10]=R.clip.z+1;e[14]=R.clip.w;
  // swap your own first-person body for a full stand-in (with a head and your hat), and hide the overlays stuck to your face
  const hid=[];for(const o of camera.children)if(o.visible&&!o.isLight){hid.push(o);o.visible=false}
  const la=LA.g.visible,ma=MA.g.visible;LA.g.visible=MA.g.visible=MM.visible=false;for(const k in MAK)MAK[k].g.visible=false;MIRA.g.visible=true;MIRA.tag.visible=!!myName;setApeLook(MIRA,myColor,myName,myCreator,myGold);
  const xrOn=renderer.xr.enabled,su=renderer.shadowMap.autoUpdate,cur=renderer.getRenderTarget();renderer.xr.enabled=false;renderer.shadowMap.autoUpdate=false;
  renderer.setRenderTarget(MIR.rt);renderer.clear();renderer.render(scene,V2);renderer.setRenderTarget(cur);renderer.xr.enabled=xrOn;renderer.shadowMap.autoUpdate=su;
  for(const o of hid)o.visible=true;LA.g.visible=la;MA.g.visible=ma;MM.visible=true;MIRA.g.visible=false;MIRA.tag.visible=false}
const HQ={left:new THREE.Quaternion(),right:new THREE.Quaternion()};
function localHand(k){const h=hands[k];if(!h||!h.grip)return null;h.grip.getWorldQuaternion(HQ[k]);return{p:h.last,q:HQ[k],trig:h.trigIn,grp:h.gripIn,thumb:h.thumbIn}}
function drawPlayer(dt){
  if(typeof MA!=='undefined'&&isMonLocal()){LA.g.visible=false;const B=monBody();for(const b of[MA,...Object.values(MAK)])b.g.visible=b===B&&inVR;camera.getWorldPosition(hw);poseApe(B,hw,yaw,dt,localHand('left'),localHand('right'),false);return}
  if(typeof MA!=='undefined')for(const b of[MA,...Object.values(MAK)])b.g.visible=false;
  if(LA.tear){updateTear(LA,dt);return}wearCos(LA,0,0,0,myArm);camera.getWorldPosition(hw);LA.pitch=lookPitch();poseApe(LA,hw,yaw,dt,localHand('left'),localHand('right'),false)}

/* ---------- gore: torn pieces, bone, flesh strings, blood spray, splats ---------- */
// realistic gore textures, painted once: muscle fibre with fat marbling, gut with veins, mottled liver, spongy lung, stained bone
const GORET=(()=>{const R=rng(77),W=256,mkT=(f,rx=1,ry=1)=>{const[c,g]=mk(W,W);f(g,c);return{c,t:tex(c,rx,ry)}},sp=(g,n,f)=>{for(let i=0;i<n;i++)f(R()*W,R()*W,R())};
  const muscle=mkT(g=>{g.fillStyle='#4a0605';g.fillRect(0,0,W,W);
    for(let i=0;i<900;i++){const y=R()*W,x=R()*W,l=20+R()*60,w=1+R()*2.2,a=-.25+R()*.5,v=R();g.strokeStyle=v<.5?`rgba(${120+v*80|0},${12+v*20|0},${10+v*14|0},.55)`:`rgba(${30+v*20|0},0,0,.5)`;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+l/2,y+Math.sin(a)*l*.3+(R()-.5)*6,x+l,y+Math.sin(a)*l*.5);g.stroke()}
    sp(g,26,(x,y,v)=>{const rr=4+v*16,G=g.createRadialGradient(x,y,0,x,y,rr);G.addColorStop(0,'rgba(232,206,150,.85)');G.addColorStop(.6,'rgba(214,170,110,.5)');G.addColorStop(1,'rgba(214,170,110,0)');g.fillStyle=G;g.beginPath();g.ellipse(x,y,rr*1.8,rr,0,0,7);g.fill()});
    sp(g,60,(x,y,v)=>{g.strokeStyle='rgba(235,225,215,.25)';g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+20+v*40,y+(v-.5)*6);g.stroke()});
    sp(g,30,(x,y,v)=>{g.fillStyle=`rgba(20,0,0,${.3+v*.4})`;g.beginPath();g.ellipse(x,y,3+v*10,2+v*5,v*3,0,7);g.fill()})});
  const gut=mkT(g=>{g.fillStyle='#b4625a';g.fillRect(0,0,W,W);for(let y=0;y<W;y+=9){g.strokeStyle=`rgba(120,40,40,${.25+R()*.3})`;g.lineWidth=2+R()*3;g.beginPath();for(let x=0;x<=W;x+=8)g.lineTo(x,y+Math.sin(x*.08+y)*3);g.stroke()}
    const vein=(x,y,a,w,d)=>{if(d>4||w<.3)return;const l=16+R()*28,x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;g.strokeStyle=`rgba(${90+R()*30|0},${50+R()*20|0},${110+R()*30|0},.55)`;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(x2,y2);g.stroke();vein(x2,y2,a+(R()-.5)*1.2,w*.7,d+1);if(R()<.5)vein(x2,y2,a+(R()-.5)*2,w*.5,d+1)};
    for(let i=0;i<10;i++)vein(R()*W,R()*W,R()*6.28,2.6,0);sp(g,70,(x,y,v)=>{g.fillStyle=`rgba(255,235,225,${.15+v*.2})`;g.beginPath();g.ellipse(x,y,2+v*5,1+v*2,v*3,0,7);g.fill()})});
  const liver=mkT(g=>{g.fillStyle='#3a0606';g.fillRect(0,0,W,W);sp(g,500,(x,y,v)=>{g.fillStyle=v<.5?`rgba(90,14,12,${.3+v*.4})`:`rgba(14,0,0,${.2+v*.3})`;g.beginPath();g.arc(x,y,2+v*9,0,7);g.fill()});
    sp(g,40,(x,y,v)=>{g.fillStyle='rgba(255,200,190,.12)';g.beginPath();g.ellipse(x,y,6+v*10,2,v*3,0,7);g.fill()})});
  const lung=mkT(g=>{g.fillStyle='#c47a76';g.fillRect(0,0,W,W);sp(g,2200,(x,y,v)=>{g.fillStyle=v<.7?`rgba(150,70,70,${.25+v*.3})`:`rgba(60,20,30,${.3+v*.3})`;g.beginPath();g.arc(x,y,.8+v*3,0,7);g.fill()});
    sp(g,18,(x,y,v)=>{g.fillStyle=`rgba(70,20,30,${.2+v*.25})`;g.beginPath();g.ellipse(x,y,8+v*20,5+v*10,v*3,0,7);g.fill()})});
  const bone=mkT(g=>{g.fillStyle='#e4d8be';g.fillRect(0,0,W,W);sp(g,1800,(x,y,v)=>{g.fillStyle=`rgba(${150+v*60|0},${130+v*50|0},${100+v*40|0},${.2+v*.3})`;g.fillRect(x,y,1+v*2,1+v*2)});
    sp(g,14,(x,y,v)=>{const rr=6+v*26,G=g.createRadialGradient(x,y,0,x,y,rr);G.addColorStop(0,'rgba(120,8,6,.75)');G.addColorStop(1,'rgba(120,8,6,0)');g.fillStyle=G;g.beginPath();g.arc(x,y,rr,0,7);g.fill()})});
  const strand=mkT(g=>{g.fillStyle='#8a0a08';g.fillRect(0,0,W,W);for(let i=0;i<120;i++){g.strokeStyle=`rgba(${R()<.5?200:40},${10+R()*20|0},10,.35)`;g.lineWidth=1+R()*3;const x=R()*W;g.beginPath();g.moveTo(x,0);g.lineTo(x+(R()-.5)*20,W);g.stroke()}});
  // a body cut in half: skin, a layer of yellow fat, red muscle, then the guts and spine in the middle
  const cross=mkT(g=>{const C=W/2;g.fillStyle='#2a0404';g.fillRect(0,0,W,W);
    const ring=(r0,r1,col)=>{g.fillStyle=col;g.beginPath();g.arc(C,C,r1,0,7);g.arc(C,C,r0,0,7,true);g.fill()};
    ring(118,128,'#3a0a08');ring(104,118,'#d8b070');for(let i=0;i<220;i++){const a=R()*6.28,r=106+R()*12;g.fillStyle='rgba(240,210,140,.6)';g.beginPath();g.arc(C+Math.cos(a)*r,C+Math.sin(a)*r,1.5+R()*2.5,0,7);g.fill()}
    for(let i=0;i<700;i++){const a=R()*6.28,r0=56+R()*44,l=6+R()*14;g.strokeStyle=R()<.5?'rgba(150,20,16,.6)':'rgba(40,0,0,.5)';g.lineWidth=1+R()*1.6;g.beginPath();g.moveTo(C+Math.cos(a)*r0,C+Math.sin(a)*r0);g.lineTo(C+Math.cos(a)*(r0+l),C+Math.sin(a)*(r0+l));g.stroke()}
    g.drawImage(gut.c,C-60,C-58,120,104);g.globalCompositeOperation='destination-over';g.globalCompositeOperation='source-over';
    for(let i=0;i<9;i++){const a=R()*6.28,r=R()*40;g.strokeStyle='rgba(120,40,40,.8)';g.lineWidth=5;g.beginPath();g.arc(C+Math.cos(a)*r,C-6+Math.sin(a)*r*.8,8+R()*12,0,6.28*R()+2);g.stroke()}
    g.fillStyle='#e8dcc2';g.beginPath();g.ellipse(C,C+78,16,13,0,0,7);g.fill();g.fillStyle='#c84a3a';g.beginPath();g.ellipse(C,C+78,6,5,0,0,7);g.fill();
    g.fillStyle='#e8dcc2';for(const sd of[-1,1]){g.beginPath();g.ellipse(C+sd*24,C+72,11,6,sd*.5,0,7);g.fill()}
    const G=g.createRadialGradient(C,C,10,C,C,128);G.addColorStop(0,'rgba(0,0,0,0)');G.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=G;g.fillRect(0,0,W,W)});
  return{muscle,gut,liver,lung,bone,strand,cross}})();
const gm=(o,T,rep)=>{T.t.repeat.set(rep||1,rep||1);return new THREE.MeshStandardMaterial(Object.assign({map:T.t,bumpMap:T.t,bumpScale:.004},o))};
const mGore=gm({color:0xd8b0b0,roughness:.16,metalness:.1,emissive:0x140000},{t:tex(GORET.muscle.c)},1);
const mRaw=gm({color:0xffffff,roughness:.24,metalness:.06,emissive:0x0a0000},GORET.muscle,1.4);
const mBone=gm({color:0xffffff,roughness:.42},GORET.bone,1);
const strandGeo=new THREE.CylinderGeometry(1,1,1,8,1,true);strandGeo.translate(0,.5,0);
const mGut=gm({color:0xffffff,roughness:.18,metalness:.08,emissive:0x100202},GORET.gut,1);
const mLiver=gm({color:0xffffff,roughness:.12,metalness:.1},GORET.liver,1);
const mLung=gm({color:0xffffff,roughness:.38},GORET.lung,1);
// a strand of blood or gut is drawn as a sagging chain of segments, thinnest in the middle as it stretches (the 'cheese pull')
const STRSEG=6,_sqv=[...Array(STRSEG+1)].map(()=>new THREE.Vector3());
const mStr=gm({color:0xffffff,roughness:.1,metalness:.15,emissive:0x1a0101},GORET.strand,1);
function newStrand(gut){const ms=[];for(let i=0;i<STRSEG;i++){const m=new THREE.Mesh(strandGeo,gut?mGut:mStr);scene.add(m);ms.push(m)}return ms}
function killStrand(s){for(const m of s.ms)scene.remove(m)}
function drawStrand(s,len,dt){const sag=len*(s.gut?.42:.3),r=s.gut?Math.max(.011,.034*s.thick*Math.pow(.15/Math.max(.15,len),.35)):Math.max(.006,.024*s.thick*Math.pow(.1/Math.max(.1,len),.33));
  for(let i=0;i<=STRSEG;i++){const u=i/STRSEG;_sqv[i].lerpVectors(s.pa,s.pb,u);_sqv[i].y-=sag*4*u*(1-u)}
  for(let i=0;i<STRSEG;i++)strandSeg(s.ms[i],_sqv[i],_sqv[i+1],r*(1-(s.gut?.2:.45)*Math.sin(Math.PI*(i+.5)/STRSEG)));
  if(dt&&Math.random()<dt*(s.gut?2:3.5)){const q=_sqv[1+(Math.random()*(STRSEG-1)|0)];bleed(q.x,q.y,q.z,1,.25)}}
// a spine hanging out of a torn-off head
function spine(par,y){const g=new THREE.Group();g.position.set(0,y,0);par.add(g);const n=9;
  for(let i=0;i<n;i++){const u=i/(n-1),yy=-.02-i*.05,xx=Math.sin(u*2.4)*.03,zz=.012*Math.sin(u*5),w=.032-.008*u;
    blob(w,.019,w*.9,mBone,xx,yy,zz,g);blob(w*1.3,.008,.01,mBone,xx,yy,zz+.022,g);blob(.008,.008,w*.8,mBone,xx,yy+.004,zz+.03,g);
    if(i<n-1)blob(w*.8,.008,w*.8,mRaw,xx,yy-.026,zz,g);if(i%3===1)blob(.02,.03,.018,mGore,xx+.025,yy-.01,zz-.01,g)}
  const cord=cyl(.011,.006,.44,mRaw,0,-.22,-.018,g,8);cord.rotation.z=.06;blob(.04,.05,.035,mGore,0,-.02,0,g);return g}
// organs that slop out of an opened body; each trails a gut strand back to where it came from
function spillOrgans(A,par,lx,ly,lz,n){par.updateMatrixWorld(true);const w=par.localToWorld(new THREE.Vector3(lx,ly,lz)),ad=A.adorn2||(A.adorn2=[]);
  for(let i=0;i<n;i++){const o=new THREE.Group();o.position.copy(w);scene.add(o);const k=i%4;
    if(k===0){blob(.075,.032,.055,mLiver,0,0,0,o);blob(.04,.025,.035,mLiver,.05,.005,.01,o)}
    else if(k===1){for(let j=0;j<3;j++){const t2=new THREE.Mesh(new THREE.TorusGeometry(.045,.017,6,14),mGut);t2.position.set((j-1)*.03,j*.02,0);t2.rotation.set(j*.9,j*1.3,0);o.add(t2)}}
    else if(k===2){blob(.04,.052,.04,mRaw,0,0,0,o);cyl(.012,.016,.05,mGore,.012,.05,0,o,8)}
    else{blob(.05,.07,.035,mLung,0,0,0,o)}
    PIECES.push({o,A,v:new THREE.Vector3((Math.random()-.5)*2.2,.4+Math.random()*1.4,(Math.random()-.5)*2.2),spin:new THREE.Vector3((Math.random()-.5)*6,0,(Math.random()-.5)*6),fk:null,t:0,prev:o.position.clone(),off:new THREE.Vector3()});
    const a=anchor(par,lx,ly,lz),b=anchor(o,0,0,0);ad.push(a);addStrands(A,a,b,i%2,1,.02)}}
const BN=1600,bPos=new Float32Array(BN*3).fill(-999),bVel=new Float32Array(BN*3),bLife=new Float32Array(BN);let bNext=0;
const bGeo=new THREE.BufferGeometry();bGeo.setAttribute('position',new THREE.BufferAttribute(bPos,3));
function dropTex(){const[c,g]=mk(32,32),G=g.createRadialGradient(16,16,0,16,16,15);G.addColorStop(0,'rgba(255,255,255,1)');G.addColorStop(.6,'rgba(255,255,255,.9)');G.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=G;g.beginPath();g.arc(16,16,15,0,7);g.fill();return c}
const bPts=new THREE.Points(bGeo,new THREE.PointsMaterial({color:0x7a0505,size:.032,map:tex(dropTex()),alphaTest:.35,transparent:true,opacity:.95,depthWrite:false}));bPts.frustumCulled=false;scene.add(bPts);
function bleed(x,y,z,n,spd){for(let i=0;i<n;i++){const k=bNext++%BN,j=k*3;bPos[j]=x;bPos[j+1]=y;bPos[j+2]=z;
  const a=Math.random()*6.283,u=Math.random()*2-1,q=Math.sqrt(1-u*u),m=spd*(.25+Math.random()*.75);bVel[j]=q*Math.cos(a)*m;bVel[j+1]=Math.abs(u)*m*.7+m*.35;bVel[j+2]=q*Math.sin(a)*m;bLife[k]=1.2+Math.random()*1.3}}
const SPN=280,splatMat=new THREE.MeshStandardMaterial({map:tex(smearTex()),color:0xb01212,transparent:true,depthWrite:false,roughness:.06,metalness:.12,polygonOffset:true,polygonOffsetFactor:-3});
const splatGeo=new THREE.PlaneGeometry(1,1);splatGeo.rotateX(-Math.PI/2);
const splats=new THREE.InstancedMesh(splatGeo,splatMat,SPN);splats.frustumCulled=false;splats.receiveShadow=true;scene.add(splats);let spNext=0;
function clearSplats(){dmy.position.set(0,-999,0);dmy.rotation.set(0,0,0);dmy.scale.set(.0001,.0001,.0001);dmy.updateMatrix();for(let i=0;i<SPN;i++)splats.setMatrixAt(i,dmy.matrix);splats.instanceMatrix.needsUpdate=true;dmy.scale.set(1,1,1)}
clearSplats();
function splat(x,y,z,s){dmy.position.set(x,y+.017+(spNext%50)*.0002,z);dmy.rotation.set(0,Math.random()*6.28,0);dmy.scale.set(s,1,s*(.6+Math.random()*.9));dmy.updateMatrix();
  splats.setMatrixAt(spNext++%SPN,dmy.matrix);splats.instanceMatrix.needsUpdate=true;dmy.scale.set(1,1,1);dmy.rotation.set(0,0,0)}
const WSN=32,wallSplats=[];for(let i=0;i<WSN;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),splatMat);m.visible=false;scene.add(m);wallSplats.push(m)}let wsNext=0;
function wallSplatAround(p){const l=levelOf(p.y-.6);
  for(let i=0;i<16;i++){const a=i/16*6.283+Math.random()*.4,dx=Math.cos(a),dz=Math.sin(a);
    for(let d=.2;d<2.8;d+=.1){const x=p.x+dx*d,z=p.z+dz*d,cx=Math.floor(x/S),cz=Math.floor(z/S);if(!isWall(l,cx,cz))continue;
      const pcx=Math.floor((p.x+dx*(d-.1))/S),pcz=Math.floor((p.z+dz*(d-.1))/S);let nx=0,nz=0,fx=x,fz=z;
      if(pcx!==cx){nx=pcx<cx?-1:1;fx=(pcx<cx?cx:cx+1)*S+nx*.016}else{nz=pcz<cz?-1:1;fz=(pcz<cz?cz:cz+1)*S+nz*.016}
      const m=wallSplats[wsNext++%WSN],sc=.4+Math.random()*.9;m.visible=true;m.position.set(fx,LY[l]+.15+Math.random()*1.5,fz);m.rotation.set(0,Math.atan2(nx,nz),Math.random()*6.28);m.scale.set(sc,sc*(1+Math.random()),1);break}}}
// blood thrown in one direction (a jet from a stump)
function bleedDir(x,y,z,dx,dy,dz,n,spd){for(let i=0;i<n;i++){const k=bNext++%BN,j=k*3;bPos[j]=x;bPos[j+1]=y;bPos[j+2]=z;const m=spd*(.6+Math.random()*.5);
  bVel[j]=dx*m+(Math.random()-.5)*.7;bVel[j+1]=dy*m+(Math.random()-.5)*.5;bVel[j+2]=dz*m+(Math.random()-.5)*.7;bLife[k]=1.4+Math.random()}}
// arteries: a torn stump keeps pumping blood in beats, weaker and weaker, for a few seconds
const SPURTS=[];const _sw=new THREE.Vector3(),_sd=new THREE.Vector3();
function spurt(A,o,dir,life=4.5){SPURTS.push({A,o,dir:dir?new THREE.Vector3(...dir):null,t:0,life,ph:Math.random()*6})}
function updateSpurts(dt){for(let i=SPURTS.length-1;i>=0;i--){const S2=SPURTS[i];S2.t+=dt;if(S2.t>S2.life||!S2.o.parent){SPURTS.splice(i,1);continue}
  const beat=Math.pow(Math.max(0,Math.sin(S2.t*8.5+S2.ph)),3)*(1-S2.t/S2.life);if(beat<.05)continue;S2.o.getWorldPosition(_sw);
  if(S2.dir)_sd.copy(S2.dir).transformDirection(S2.o.parent.matrixWorld);else _sd.set((Math.random()-.5)*.6,1,(Math.random()-.5)*.6).normalize();
  bleedDir(_sw.x,_sw.y,_sw.z,_sd.x,_sd.y,_sd.z,Math.ceil(beat*4),1.8+beat*3.2)}}
// chunks of meat and splinters of bone thrown out of a kill
const gibM=[mRaw,mGore,mBone],boneShard=new THREE.BoxGeometry(.018,.07,.018);
function gibs(A,x,y,z,n,spd=3.2){for(let i=0;i<n;i++){const o=new THREE.Group(),k=i%3,m=new THREE.Mesh(k===2?boneShard:rockLo,gibM[k]);const sc=k===2?1+Math.random():.03+Math.random()*.045;m.scale.setScalar(sc);if(k!==2)m.scale.y*=.7;o.add(m);o.position.set(x,y,z);scene.add(o);
  const a=Math.random()*6.28,u=Math.random();PIECES.push({o,A,v:new THREE.Vector3(Math.cos(a)*spd*u,1.2+Math.random()*spd*.8,Math.sin(a)*spd*u),spin:new THREE.Vector3((Math.random()-.5)*14,0,(Math.random()-.5)*14),fk:null,t:0,prev:o.position.clone(),off:new THREE.Vector3(),gib:true})}}
function updateBlood(dt){updatePools(dt);updateSpurts(dt);
  for(let k=0;k<BN;k++){if(bLife[k]<=0)continue;const j=k*3;bLife[k]-=dt;bVel[j+1]-=9.8*dt;bPos[j]+=bVel[j]*dt;bPos[j+1]+=bVel[j+1]*dt;bPos[j+2]+=bVel[j+2]*dt;
    const g=groundAt(levelOf(bPos[j+1]+.3),bPos[j],bPos[j+2]);
    if(bPos[j+1]<g){if(Math.random()<.45)splat(bPos[j],g,bPos[j+2],.05+Math.random()*.14);bLife[k]=0}
    if(bLife[k]<=0)bPos[j+1]=-999}
  bGeo.attributes.position.needsUpdate=true;
}
function poolTex(){const r=rng(11),[c,g]=mk(128,128);for(let i=0;i<14;i++){const x=64+(r()-.5)*40,y=64+(r()-.5)*40,rr=18+r()*26,G=g.createRadialGradient(x,y,0,x,y,rr);G.addColorStop(0,'rgba(70,2,2,1)');G.addColorStop(.75,'rgba(60,2,2,.95)');G.addColorStop(1,'rgba(50,2,2,0)');g.fillStyle=G;g.beginPath();g.arc(x,y,rr,0,7);g.fill()}return c}
// blood pools: spread slowly out from under a body
const poolMat=new THREE.MeshStandardMaterial({map:tex(poolTex()),color:0x8a0808,transparent:true,depthWrite:false,roughness:.03,metalness:.25,polygonOffset:true,polygonOffsetFactor:-4});
const POOLN=16,pools=[];let poolNext=0;for(let i=0;i<POOLN;i++){const m=new THREE.Mesh(splatGeo,poolMat);m.visible=false;m.userData={t:0,max:1};scene.add(m);pools.push(m)}
function bloodPool(x,y,z,max){const m=pools[poolNext++%POOLN];m.visible=true;m.position.set(x,y+.02+(poolNext%10)*.0004,z);m.rotation.y=Math.random()*6.28;m.userData.t=0;m.userData.max=max;m.scale.setScalar(.01)}
function updatePools(dt){for(const m of pools){if(!m.visible)continue;const u=m.userData;u.t+=dt;const k=u.max*(1-Math.exp(-u.t*.55));m.scale.set(k,1,k*.85)}}
function clearGore(){SPURTS.length=0;bLife.fill(0);bPos.fill(-999);bGeo.attributes.position.needsUpdate=true;clearSplats();for(const m of wallSplats)m.visible=false;for(const m of pools)m.visible=false}
// a raw torn end: wet flesh with bone poking out, pointing along (dx,dy,dz) in the piece's own space
function goreEnd(parent,x,y,z,dx,dy,dz,r){const g=new THREE.Group();g.position.set(x,y,z);g.quaternion.setFromUnitVectors(UPV,_v.set(dx,dy,dz).normalize());parent.add(g);
  blob(r,r*.5,r,mRaw,0,0,0,g);cyl(r*.3,r*.36,r*1.7,mBone,0,r*.75,0,g,8);blob(r*.4,r*.3,r*.4,mBone,0,r*1.6,0,g);blob(r*.6,r*.25,r*.5,mGore,r*.3,r*.1,0,g);return g}
const mCross=new THREE.MeshStandardMaterial({map:GORET.cross.t,bumpMap:GORET.cross.t,bumpScale:.004,roughness:.22,metalness:.06,side:THREE.DoubleSide});
function crossCap(par,y,dir){const N=48,P=[0,y,COSFIT.body.zc],UV=[.5,.5],I=[];for(let i=0;i<=N;i++){const a=i/N*6.283,p=fitP(COSFIT.body,a,y,-.004);P.push(p.x,y,p.z);const r=1;UV.push(.5+Math.sin(a)*.5*r,.5-Math.cos(a)*.5*r)}
  for(let i=1;i<=N;i++)dir>0?I.push(0,i,i+1):I.push(0,i+1,i);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(UV,2));g.setIndex(I);g.computeVertexNormals();
  const m=new THREE.Mesh(g,mCross);m.position.y=dir*.003;par.add(m);return m}
function limbLen(r1,r2,b,len){const pts=[];for(let i=0;i<=16;i++){const u=i/16;pts.push(new THREE.Vector2((r1+(r2-r1)*u)*(1+(b-1)*Math.sin(u*Math.PI)),u*len))}return new THREE.LatheGeometry(pts,20)}
function orientNS(m,a,b){m.position.copy(a);_v.subVectors(b,a).normalize();m.quaternion.setFromUnitVectors(UPV,_v)}
function apeGrabPoints(A){const L=[A.torso.position];if(A.head)L.push(A.head.position);for(const k of['right','left']){const R=A.arms[k];L.push(R.jE,R.jW,R.hand.position)}return L}
function tearApart(A,follow){
  if(A.tear)return;hideNeck(A);A.g.visible=true;const gp=follow().clone(),adorn=[],extra=[],P=[];
  const add=(o,ends)=>{P.push({o,ends,v:new THREE.Vector3(),spin:new THREE.Vector3((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6)});return P.length-1};
  const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
  const iT=add(A.torso,{neck:V3(0,.3,0),R:V3(.24,.16,0),L:V3(-.24,.16,0),gut:V3(0,-.05,-.2)});
  adorn.push(goreEnd(A.torso,0,.3,0,0,1,0,.09),goreEnd(A.torso,.24,.16,0,1,.3,0,.075),goreEnd(A.torso,-.24,.16,0,-1,.3,0,.075),blob(.15,.2,.07,mRaw,0,-.02,-.19,A.torso));
  for(let i=0;i<4;i++){const rb=new THREE.Mesh(new THREE.TorusGeometry(.15-i*.012,.011,6,16,Math.PI),mBone);rb.position.set(0,.12-i*.065,-.17);rb.rotation.set(0,0,Math.PI);A.torso.add(rb);adorn.push(rb)}
  let iH=-1;if(A.head){iH=add(A.head,{neck:V3(0,-.15,0),sp:V3(0,-.55,0)});adorn.push(goreEnd(A.head,0,-.14,0,0,-1,0,.075),spine(A.head,-.15))}
  const links=[];if(iH>=0)links.push([iT,'neck',iH,'neck']);
  for(const k of['right','left']){const R=A.arms[k];R.chain.mesh.visible=false;
    const lu=Math.max(.15,R.jS.distanceTo(R.jE)),lf=Math.max(.15,R.jE.distanceTo(R.jW));
    const up=new THREE.Mesh(limbLen(.08,.06,1.18,lu),A.fur),fo=new THREE.Mesh(limbLen(.062,.05,1.22,lf),A.fur);orientNS(up,R.jS,R.jE);orientNS(fo,R.jE,R.jW);scene.add(up,fo);extra.push(up,fo);
    adorn.push(goreEnd(up,0,0,0,0,-1,0,.07),goreEnd(up,0,lu,0,0,1,0,.056),goreEnd(fo,0,0,0,0,-1,0,.056),goreEnd(fo,0,lf,0,0,1,0,.046),goreEnd(R.hand,0,-.005,0,0,-1,0,.042));if(R.rigid)R.rigid.visible=true;
    const iu=add(up,{a:V3(0,0,0),b:V3(0,lu,0)}),ifo=add(fo,{a:V3(0,0,0),b:V3(0,lf,0)}),ih=add(R.hand,{w:V3(0,-.01,0)});
    links.push([iT,R.side>0?'R':'L',iu,'a'],[iu,'b',ifo,'a'],[ifo,'b',ih,'w'])}
  let gi=0,bd=1e9;P.forEach((p,i)=>{const d=p.o.position.distanceTo(gp);if(d<bd){bd=d;gi=i}});
  P.forEach((p,i)=>{if(i===gi)return;p.v.subVectors(p.o.position,gp);p.v.y=0;p.v.normalize().multiplyScalar(1.7+Math.random()*1.5);p.v.x+=(Math.random()-.5);p.v.y=1+Math.random()*1.3;p.v.z+=(Math.random()-.5)});
  const strands=[];
  if(iH>=0)links.push([iT,'neck',iH,'sp']);
  for(const[a,ea,b,eb]of links)for(let n=0;n<5;n++){const gut=n>=4||(ea==='gut');
    strands.push({a,ea,b,eb,ms:newStrand(gut),gut,alive:true,brk:gut?1.4+Math.random()*1.4:.5+Math.random()*1.4,thick:.6+Math.random()*.8,off:new THREE.Vector3((Math.random()-.5)*.06,(Math.random()-.5)*.06,(Math.random()-.5)*.06),mid:new THREE.Vector3(),pa:new THREE.Vector3(),pb:new THREE.Vector3()})}
  const fl=groundAt(levelOf(gp.y-GT.REST),gp.x,gp.z);
  A.tear={t:0,P,gi,follow,strands,adorn,extra,floor:fl};
  bleed(gp.x,gp.y,gp.z,180,3.4);wallSplatAround(gp);for(let i=0;i<9;i++)splat(gp.x+(Math.random()-.5)*1.8,fl,gp.z+(Math.random()-.5)*1.8,.25+Math.random()*.45);bloodPool(gp.x,fl,gp.z,2.1);gibs(A,gp.x,gp.y,gp.z,14,4);
  {const neck=new THREE.Object3D();neck.position.set(0,.3,0);A.torso.add(neck);adorn.push(neck);spurt(A,neck,[0,1,0],5);for(const sd of[-1,1]){const sh=new THREE.Object3D();sh.position.set(sd*.24,.16,0);A.torso.add(sh);adorn.push(sh);spurt(A,sh,[sd,.3,0],5)}}
  {const n0=P.length;for(let i=0;i<4;i++){const o=new THREE.Group();o.position.copy(A.torso.position);scene.add(o);extra.push(o);const k=i%4;
    if(k===0)blob(.075,.032,.055,mLiver,0,0,0,o);else if(k===1){const t2=new THREE.Mesh(new THREE.TorusGeometry(.045,.017,6,14),mGut);o.add(t2);const t3=t2.clone();t3.position.y=.03;t3.rotation.x=1;o.add(t3)}else if(k===2)blob(.04,.052,.04,mRaw,0,0,0,o);else blob(.05,.07,.035,mLung,0,0,0,o);
    const io=add(o,{c:V3(0,0,0)});P[io].v.set((Math.random()-.5)*2.4,.8+Math.random()*1.2,(Math.random()-.5)*2.4);
    for(let n=0;n<2;n++)strands.push({a:iT,ea:'gut',b:io,eb:'c',ms:newStrand(true),gut:true,alive:true,brk:1.3+Math.random()*1.5,thick:.6+Math.random()*.6,off:new THREE.Vector3((Math.random()-.5)*.04,(Math.random()-.5)*.04,(Math.random()-.5)*.04),mid:new THREE.Vector3(),pa:new THREE.Vector3(),pb:new THREE.Vector3()})}}
  goreSound(gp);
}
const _e1=new THREE.Vector3();
function endW(p,key,out){return p.o.localToWorld(out.copy(p.ends[key]))}
function strandSeg(m,a,b,r){dT.subVectors(b,a);const len=dT.length()||1e-3;m.position.copy(a);m.quaternion.setFromUnitVectors(UPV,dT.divideScalar(len));m.scale.set(r,len,r)}
function updateTear(A,dt){
  const T=A.tear;T.t+=dt;if(T.t>6)return;const f=T.follow();
  T.P.forEach((p,i)=>{const o=p.o;if(i===T.gi&&T.t<2.6){o.position.lerp(f,Math.min(1,dt*14));return}
    p.v.y-=4*dt;p.v.multiplyScalar(Math.exp(-dt));o.position.addScaledVector(p.v,dt);
    if(o.position.y<T.floor+.06){if(p.v.y<-1.4){bleed(o.position.x,T.floor+.06,o.position.z,10,1.3);splat(o.position.x,T.floor,o.position.z,.2+Math.random()*.2)}o.position.y=T.floor+.06;p.v.y*=-.2;p.v.x*=.5;p.v.z*=.5}
    o.rotateX(p.spin.x*dt*.35);o.rotateZ(p.spin.z*dt*.35);
    if(T.t<2.2&&Math.random()<.6)for(const k in p.ends){endW(p,k,_e1);bleed(_e1.x,_e1.y,_e1.z,1,.7)}});
  for(const s of T.strands){if(!s.alive)continue;endW(T.P[s.a],s.ea,s.pa).add(s.off);endW(T.P[s.b],s.eb,s.pb).add(s.off);const len=s.pa.distanceTo(s.pb);
    if(len>s.brk||T.t>(s.gut?4:2.8)){s.alive=false;for(const m of s.ms)m.visible=false;s.mid.addVectors(s.pa,s.pb).multiplyScalar(.5);bleed(s.mid.x,s.mid.y,s.mid.z,16,1.5);snapSound(s.mid);continue}
    drawStrand(s,len,dt)}
}
function untear(A){repairApe(A);const T=A.tear;if(!T)return;for(const s of T.strands)killStrand(s);for(const a of T.adorn)if(a.parent)a.parent.remove(a);for(const e of T.extra)scene.remove(e);A.tear=null;
  A.torso.rotation.set(0,0,0);if(A.head)A.head.rotation.set(0,0,0);for(const k in A.arms){A.arms[k].chain.mesh.visible=true;if(A.arms[k].rigid)A.arms[k].rigid.visible=false}}
/* ---------- the creature's hands: pick a survivor up, then tear pieces off them ---------- */
// VR: grab a survivor with one hand and hold on; grab an arm, the head or their legs with the other hand and pull hard.
// Flat screen: E picks them up, then each E tears off another piece; Q drops them. The first piece torn off kills them.
const HOLD={v:null,hk:'right',pull:null,gw:{left:false,right:false}},PIECES=[],STRS=[],CUT_ORDER=['right','left','head','legs'];
const _mh=new THREE.Vector3(),_mh2=new THREE.Vector3(),_mh3=new THREE.Vector3(),_hp=new THREE.Vector3(),_cv=new THREE.Vector3(),_pp=[0,1,2,3].map(()=>new THREE.Vector3());
const heldH={left:{p:new THREE.Vector3(),q:new THREE.Quaternion(),trig:0,grp:0,thumb:0},right:{p:new THREE.Vector3(),q:new THREE.Quaternion(),trig:0,grp:0,thumb:0}};
const NPCS=new Map();
function holdApe(id){if(id===MP.id)return null;const P=MP.players.get(id)||NPCS.get(id);return P?P.ape:null}
// where the creature's hand k is right now, on this machine
function monHand(k,out){
  if(myRole==='monster'&&inMatch()){if(inVR&&hands[k]&&hands[k].grip)return out.copy(hands[k].last);
    camera.getWorldPosition(out);camera.getWorldDirection(_mh2);_mh2.y=Math.max(-.3,Math.min(.3,_mh2.y));out.addScaledVector(_mh2,.8);out.y-=.25;if(k!==HOLD.hk){out.x-=_mh2.z*.38;out.z+=_mh2.x*.38}return out}
  const P=MP.players.get(monsterId);if(!P)return out.set(0,-999,0);
  if(P.hand[k]&&P.hand[k].has)return out.copy(P.hand[k].p);
  out.copy(P.hp);out.x-=Math.sin(P.yaw)*.8;out.z-=Math.cos(P.yaw)*.8;out.y-=.35;if(k!==HOLD.hk){out.x+=Math.cos(P.yaw)*.38;out.z-=Math.sin(P.yaw)*.38}return out}
function partPoints(A){const L=[],c=A.cut||{};if(A.head&&!c.head)L.push(['head',_pp[0].copy(A.head.position)]);
  for(const[k,i]of[['right',1],['left',2]])if(!c[k]){const R=A.arms[k];L.push([k,_pp[i].copy(R.jE).lerp(R.jW,.5)])}
  if(!c.legs)L.push(['legs',A.torso.localToWorld(_pp[3].set(0,-.18,0))]);return L}
// a held survivor dangles from the creature's hand, kicking, and faces it
function poseHeld(A,dt){monHand(HOLD.hk,_mh);_hp.copy(_mh);_hp.y+=.34;_hp.x+=Math.sin(t*6.3)*.03;
  const P=MP.players.get(monsterId);if(myRole==='monster')camera.getWorldPosition(_mh2);else if(P)_mh2.copy(P.hp);else _mh2.set(_hp.x,_hp.y,_hp.z+1);
  const yw=Math.atan2(-(_mh2.x-_hp.x),-(_mh2.z-_hp.z)),c=Math.cos(yw),sn=Math.sin(yw),pull=HOLD.pull&&HOLD.pull.part;if(pull)monHand(HOLD.hk==='left'?'right':'left',_mh3);
  for(const[k,sd]of[['right',1],['left',-1]]){const H=heldH[k];H.q.setFromAxisAngle(UPV,yw);
    if(pull===k)H.p.copy(_mh3);else H.p.set(_hp.x+c*sd*.42+Math.sin(t*9+sd)*.1,_hp.y-.3+Math.sin(t*11+sd*2)*.16,_hp.z-sn*sd*.42+Math.cos(t*8+sd)*.1);H.trig=H.grp=.5+.5*Math.sin(t*13+sd)}
  A.bodyYaw=yw;poseApe(A,_hp,yw,dt,heldH.left,heldH.right,false);A.torso.updateMatrixWorld();const cut=A.cut||{};
  if(A.cut&&Math.random()<dt*14){A.torso.getWorldPosition(_w5);bleed(_w5.x,_w5.y-.15,_w5.z,3,.5)}
  if(pull==='head'&&A.head&&!cut.head){_v.subVectors(_mh3,A.head.position);const d=Math.min(.15,_v.length()*.35);A.head.position.addScaledVector(_v.normalize(),d)}
  if(A.lower&&!cut.legs){if(pull==='legs'){A.torso.worldToLocal(_v.copy(_mh3));_v.y=Math.min(0,_v.y);const d=Math.min(.14,_v.length()*.3);A.lower.position.copy(_v.normalize().multiplyScalar(d))}else A.lower.position.set(0,0,0)}}
function anchor(parent,x,y,z){const o=new THREE.Object3D();o.position.set(x,y,z);parent.add(o);return o}
function addStrands(A,a,b,n,gut=0,spread=.05,stretch=1){for(let i=0;i<n+gut;i++){const g=i>=n;
  STRS.push({A,a,b,ms:newStrand(g),gut:g,brk:(g?1.3+Math.random()*1.6:.4+Math.random()*1.5)*stretch,thick:(.6+Math.random()*.9)*(stretch>1?1.5:1),off:new THREE.Vector3((Math.random()-.5)*spread*2,(Math.random()-.5)*spread*2,(Math.random()-.5)*spread*2),pa:new THREE.Vector3(),pb:new THREE.Vector3(),mid:new THREE.Vector3()})}}
// tear one piece off: it stays in the creature's other hand for a moment, then gets thrown
function cutPart(A,part,fk){
  if(!A||(A.cut&&A.cut[part]))return;if(part==='head'&&!A.head)return;A.cut=A.cut||{};A.cut[part]=true;const ad=A.adorn2||(A.adorn2=[]),pc=new THREE.Group();scene.add(pc);let a,b;
  A.g.updateMatrixWorld(true);
  if(part==='head'){pc.position.copy(A.head.position);pc.position.y-=.15;pc.attach(A.head);if(A.tag)A.tag.visible=false;
    ad.push(goreEnd(A.head,0,-.15,0,0,-1,0,.07),goreEnd(A.torso,0,.33,0,0,1,0,.085),spine(A.head,-.15));a=anchor(A.torso,0,.33,0);b=anchor(A.head,0,-.15,0);
    const c2=anchor(A.head,0,-.58,-.02);ad.push(c2);addStrands(A,a,c2,2,2,.03)}
  else if(part==='legs'){A.lower.position.set(0,0,0);A.torso.updateMatrixWorld(true);A.torso.localToWorld(pc.position.set(0,-.04,0));pc.attach(A.lower);
    ad.push(crossCap(A.lower,-.04,1),crossCap(A.torso,-.04,-1),goreEnd(A.lower,0,-.04,0,0,1,0,.12),goreEnd(A.torso,0,-.04,0,0,-1,0,.12));
    for(let i=0;i<3;i++){const rb=new THREE.Mesh(new THREE.TorusGeometry(.12-i*.015,.01,6,14,Math.PI),mBone);rb.position.set(0,-.02-i*.03,-.15);rb.rotation.z=Math.PI;A.torso.add(rb);ad.push(rb)}
    a=anchor(A.torso,0,-.04,-.05);b=anchor(A.lower,0,-.04,-.05)}
  else{const R=A.arms[part];pc.position.copy(R.jS);pc.attach(R.limb.mesh);pc.attach(R.hand);_cv.copy(A.torso.position).sub(R.jS).normalize();
    ad.push(goreEnd(pc,0,0,0,_cv.x,_cv.y,_cv.z,.065),goreEnd(A.torso,R.side*.24,.16,0,R.side,.3,0,.075));a=anchor(A.torso,R.side*.24,.16,0);b=anchor(pc,0,0,0)}
  ad.push(a,b);const pp={o:pc,A,v:new THREE.Vector3(),spin:new THREE.Vector3((Math.random()-.5)*5,0,(Math.random()-.5)*5),fk:fk||null,t:0,prev:pc.position.clone(),off:new THREE.Vector3()};
  if(pp.fk){monHand(pp.fk,_mh);pp.off.subVectors(pc.position,_mh)}
  PIECES.push(pp);spurt(A,a,part==='head'?[0,1,0]:part==='legs'?[0,-1,0]:[A.arms[part]?A.arms[part].side:0,.35,0]);spurt(A,b,null,3);
  if(part==='legs'){addStrands(A,a,b,18,7,.12,1.7);spillOrgans(A,A.torso,0,-.06,-.04,4)}else addStrands(A,a,b,part==='head'?6:5,1,.04);
  pc.getWorldPosition(_cv);bleed(_cv.x,_cv.y,_cv.z,160,3.6);wallSplatAround(_cv);const fl=groundAt(levelOf(_cv.y-.5),_cv.x,_cv.z);
  for(let i=0;i<6;i++)splat(_cv.x+(Math.random()-.5)*1.4,fl,_cv.z+(Math.random()-.5)*1.4,.25+Math.random()*.4);bloodPool(_cv.x,fl,_cv.z,part==='legs'?2.3:1.35);gibs(A,_cv.x,_cv.y,_cv.z,part==='legs'?10:part==='head'?7:5);goreSound(_cv);snapSound(_cv)}
// what is left of the body drops when the creature lets go
function dropCorpse(A){if(!A||A.corpse)return;A.corpse=true;const pc=new THREE.Group();scene.add(pc);pc.position.copy(A.torso.position);pc.attach(A.torso);const c=A.cut||{};
  if(A.head&&!c.head)pc.attach(A.head);for(const k of['right','left']){if(c[k])continue;const R=A.arms[k];pc.attach(R.limb.mesh);pc.attach(R.hand)}
  if(A.tag)A.tag.visible=false;PIECES.push({o:pc,A,v:new THREE.Vector3((Math.random()-.5),.5,(Math.random()-.5)),spin:new THREE.Vector3(),fk:null,t:0,prev:pc.position.clone(),off:new THREE.Vector3(),big:true})}
function updatePieces(dt){for(const A of allApes())if(A.neck&&(A.corpse||A.cut))poseNeck(A);
  for(const p of PIECES){const o=p.o;p.t+=dt;
    if(p.fk&&p.t<.75){monHand(p.fk,_mh);p.off.multiplyScalar(Math.exp(-dt*3));_mh.add(p.off);p.prev.copy(o.position);o.position.lerp(_mh,Math.min(1,dt*18));p.v.subVectors(o.position,p.prev).divideScalar(Math.max(dt,1e-3));if(p.v.length()>7)p.v.setLength(7);continue}
    if(p.fk){p.fk=null;if(p.v.lengthSq()<1)p.v.set((Math.random()-.5)*2.5,1.6,(Math.random()-.5)*2.5)}
    if(p.rest)continue;const lv=levelOf(o.position.y+.3),fl=groundAt(lv,o.position.x,o.position.z)+(p.big?.2:p.gib?.02:.06);
    p.v.y-=9.8*dt;p.v.multiplyScalar(Math.exp(-dt*.4));o.position.addScaledVector(p.v,dt);
    if(isWall(lv,Math.floor(o.position.x/S),Math.floor(o.position.z/S))){o.position.x-=p.v.x*dt*1.5;o.position.z-=p.v.z*dt*1.5;p.v.x*=-.4;p.v.z*=-.4}
    if(o.position.y<fl){if(p.v.y<-2){bleed(o.position.x,fl,o.position.z,12,1.4);splat(o.position.x,fl-(p.big?.2:.06),o.position.z,.2+Math.random()*.25)}o.position.y=fl;p.v.y*=-.25;p.v.x*=.6;p.v.z*=.6;if(Math.abs(p.v.y)<.4&&p.v.lengthSq()<.25)p.rest=true}
    if(p.big)o.rotation.x+=(1.45-o.rotation.x)*Math.min(1,dt*4);else{o.rotateX(p.spin.x*dt*.5);o.rotateZ(p.spin.z*dt*.5)}
    if(p.t<2.5&&Math.random()<.5){o.getWorldPosition(_cv);bleed(_cv.x,_cv.y,_cv.z,1,.6)}}
  for(let i=STRS.length-1;i>=0;i--){const st=STRS[i];st.a.getWorldPosition(st.pa).add(st.off);st.b.getWorldPosition(st.pb).add(st.off);const len=st.pa.distanceTo(st.pb);
    if(len>st.brk){killStrand(st);STRS.splice(i,1);st.mid.addVectors(st.pa,st.pb).multiplyScalar(.5);bleed(st.mid.x,st.mid.y-len*.15,st.mid.z,st.gut?24:14,1.4);snapSound(st.mid);continue}
    drawStrand(st,len,dt)}}
// put a dismembered ape back together for the next round
function repairApe(A){
  if(A.hid2){for(const o of A.hid2)o.visible=true;A.hid2=null;A.cut=A.cut||{}}
  if(A.moved){for(const m of A.moved.reverse()){m.p.add(m.o);m.o.position.copy(m.pos);m.o.quaternion.copy(m.q);m.o.scale.copy(m.s)}A.moved=null}
  for(const m of[...(A.holeT||[]),...(A.holeH||[])])m.userData.H.hR.value.fill(0);A.nHole=0;unburn(A);
  for(let i=STRS.length-1;i>=0;i--)if(STRS[i].A===A){killStrand(STRS[i]);STRS.splice(i,1)}
  const mine=PIECES.filter(p=>p.A===A);if(!mine.length&&!A.cut)return;
  A.g.add(A.torso);A.torso.position.set(0,0,0);A.torso.rotation.set(0,0,0);if(A.lower){A.torso.add(A.lower);A.lower.position.set(0,0,0);A.lower.rotation.set(0,0,0)}
  if(A.head){A.g.add(A.head);A.head.rotation.set(0,0,0)}
  for(const k of['right','left']){const R=A.arms[k];A.g.add(R.limb.mesh);R.limb.mesh.position.set(0,0,0);R.limb.mesh.quaternion.identity();A.g.add(R.hand)}
  if(A.adorn2)for(const o of A.adorn2)if(o.parent)o.parent.remove(o);A.adorn2=null;
  for(const p of mine){scene.remove(p.o);PIECES.splice(PIECES.indexOf(p),1)}A.cut=null;A.corpse=false;if(A.tag)A.tag.visible=true}
function grabbable(P){return P.id!==monsterId&&P.st&&!P.st.dead&&P.st.hid<0&&!deadSet.has(P.id)&&P.init}
function holdStart(id,hk){if(!inMatch()||deadSet.has(id)||HOLD.v)return;HOLD.v=id;HOLD.hk=hk==='left'?'left':'right';HOLD.pull=null;
  if(id===MP.id){hidden=null;scream();rumble(1,.8,600);showFloor('It picked you up!')}else if(myRole==='monster'){hapt('left',1,120);hapt('right',1,120)}
  monHand(HOLD.hk,_cv);snapSound(_cv)}
function holdEnd(){const id=HOLD.v;if(!id)return;HOLD.v=null;HOLD.pull=null;
  if(id===MP.id){if(!deadSet.has(MP.id)&&inMatch())showFloor('It dropped you. RUN!')}else{const A=holdApe(id);if(A&&deadSet.has(id))dropCorpse(A)}}
function killHeld(id){if(!inMatch()||deadSet.has(id))return;deadSet.add(id);
  if(id===MP.id){hidden=null;myRole='ghost';eliminatedT=2.8;scream();rumble(1,1,900);screenSplat();camera.getWorldPosition(fv);
    if(inVR)tearApart(LA,()=>monHand(HOLD.hk,_mh3));else{bleed(fv.x,fv.y-.4,fv.z,140,3);wallSplatAround(fv)}showFloor('It tore you apart.')}
  if(MP.host)hostCheck()}
// everyone runs this when a piece comes off
function ripNow(id,part,fk){if(!CUT_ORDER.includes(part))return;const A=holdApe(id);if(A)cutPart(A,part,fk==='left'||fk==='right'?fk:null);killHeld(id)}
function sendDrop(){if(!HOLD.v)return;netSend({t:'drop',victim:HOLD.v});holdEnd();grabCD=.6}
function deskRip(){const A=holdApe(HOLD.v),c=(A&&A.cut)||{},fk=HOLD.hk==='left'?'right':'left',part=(monKind===4?LASSO_ORDER:CUT_ORDER).find(p=>!c[p]&&(p!=='head'||(A&&A.head)));
  if(part){netSend({t:'part',victim:HOLD.v,part,fk});ripNow(HOLD.v,part,fk);hapt('left',1,150);hapt('right',1,150)}else sendDrop()}
/* ---------- weapons of the new monsters: Slice cuts along your swing, Arsenal punches holes, Pyromaniac burns ---------- */
const inMatch=()=>game==='play'||game==='sandbox';
function netSend(m){if(game==='play')mpSend(m)}
// split a sculpt's triangles to either side of a plane (both halves keep the same vertices)
function splitByPlane(geo,n,p){const P=geo.attributes.position.array,I=geo.index.array,out=[[],[]],grp=[[],[]],G0=geo.groups.length?geo.groups:[{start:0,count:I.length,materialIndex:0}];
  for(const gr of G0){const s0=[out[0].length,out[1].length];for(let k=gr.start;k<gr.start+gr.count;k+=3){let sd=0;for(let j=0;j<3;j++){const v=I[k+j]*3;sd+=(P[v]-p.x)*n.x+(P[v+1]-p.y)*n.y+(P[v+2]-p.z)*n.z}out[sd>0?0:1].push(I[k],I[k+1],I[k+2])}
    for(const w of[0,1])if(out[w].length>s0[w])grp[w].push([s0[w],out[w].length-s0[w],gr.materialIndex])}
  const mk2=w=>{const g=new THREE.BufferGeometry();for(const a in geo.attributes)g.setAttribute(a,geo.attributes[a]);g.setIndex(new THREE.BufferAttribute(new Uint32Array(out[w]),1));for(const[a,b,c]of grp[w])g.addGroup(a,b,c);g.computeBoundingSphere();return g};return[mk2(0),mk2(1)]}
// a raw red disc closing the cut face of one half
function cutCap(geo,n,p,parent,face){const P=geo.attributes.position.array;let cx=0,cy=0,cz=0,c=0;const near=[];
  for(let i=0;i<P.length;i+=3){const sd=(P[i]-p.x)*n.x+(P[i+1]-p.y)*n.y+(P[i+2]-p.z)*n.z;if(Math.abs(sd)<.03){near.push(i);cx+=P[i];cy+=P[i+1];cz+=P[i+2];c++}}
  if(!c)return;cx/=c;cy/=c;cz/=c;let r=0;for(const i of near)r=Math.max(r,Math.hypot(P[i]-cx,P[i+1]-cy,P[i+2]-cz));
  const d=(cx-p.x)*n.x+(cy-p.y)*n.y+(cz-p.z)*n.z,m=new THREE.Mesh(new THREE.CircleGeometry(r*.96,30),mRaw);m.position.set(cx-n.x*d,cy-n.y*d,cz-n.z*d);
  m.quaternion.setFromUnitVectors(_cz.set(0,0,1),_cn.copy(n).multiplyScalar(face));parent.add(m);const sp=blob(r*.18,r*.18,.01,mBone,0,0,.003,m);return m}
const _cz=new THREE.Vector3(),_cn=new THREE.Vector3(),_sp=new THREE.Vector3(),_sq=new THREE.Quaternion();
function moveTo(A,dest,o){(A.moved=A.moved||[]).push({o,p:o.parent,pos:o.position.clone(),q:o.quaternion.clone(),s:o.scale.clone()});dest.attach(o)}
function sdPlane(v,n,p){return(v.x-p.x)*n.x+(v.y-p.y)*n.y+(v.z-p.z)*n.z}
// Slice: n and p in the victim's torso space
function slashApe(A,nL,pL){if(!A||A.corpse)return;A.cut=A.cut||{};A.adorn2=A.adorn2||[];A.hid2=A.hid2||[];A.g.updateMatrixWorld(true);
  const n=new THREE.Vector3(...nL).normalize(),p=new THREE.Vector3(...pL);
  const hc=A.head?A.torso.worldToLocal(A.head.position.clone()):null,dT0=Math.abs(sdPlane(_sp.set(0,0,0),n,p)),dH=hc?Math.abs(sdPlane(hc,n,p)):9;
  const world=A.torso.localToWorld(p.clone());
  if(dT0<.3){// through the body: two halves
    const halves=[new THREE.Group(),new THREE.Group()];for(const h of halves){h.position.copy(A.torso.position);h.quaternion.copy(A.torso.quaternion);scene.add(h)}
    for(const mesh of[A.upper,A.lower]){if(!mesh||!mesh.visible||mesh.parent!==A.torso)continue;const[g0,g1]=splitByPlane(mesh.geometry,n,p);
      halves[0].add(new THREE.Mesh(g0,mesh.material));halves[1].add(new THREE.Mesh(g1,mesh.material));cutCap(mesh.geometry,n,p,halves[0],-1);cutCap(mesh.geometry,n,p,halves[1],1);mesh.visible=false;A.hid2.push(mesh)}
    A.torso.updateMatrixWorld(true);
    if(A.head&&!A.cut.head){halves[sdPlane(hc,n,p)>0?0:1].attach(A.head);A.cut.head=true}
    for(const k of['right','left']){if(A.cut[k])continue;const R=A.arms[k],sl=A.torso.worldToLocal(R.jS.clone());const h=halves[sdPlane(sl,n,p)>0?0:1];h.attach(R.limb.mesh);h.attach(R.hand);A.cut[k]=true}
    A.cut.legs=true;const nw=n.clone().applyQuaternion(A.torso.quaternion);
    halves.forEach((h,i)=>{PIECES.push({o:h,A,v:nw.clone().multiplyScalar(i?-.8:1.8).add(_sp.set(0,i?.6:1.4,0)),spin:new THREE.Vector3((Math.random()-.5)*2,0,(Math.random()-.5)*2),fk:null,t:0,prev:h.position.clone(),off:new THREE.Vector3()})});
    const a=anchor(halves[0],p.x,p.y,p.z),b=anchor(halves[1],p.x,p.y,p.z);A.adorn2.push(a,b);addStrands(A,a,b,18,7,.12,1.7);spillOrgans(A,halves[0],p.x,p.y,p.z,3);spurt(A,a,null,5);spurt(A,b,null,5);gibs(A,world.x,world.y,world.z,9,3.5);
    {const fl=groundAt(levelOf(world.y-.5),world.x,world.z);bloodPool(world.x,fl,world.z,2.2)}A.corpse=true}
  else if(dH<.2&&A.head&&!A.cut.head){// through the head
    const hp2=A.head.worldToLocal(world.clone()),hn=n.clone().applyQuaternion(A.torso.quaternion).applyQuaternion(_sq.copy(A.head.quaternion).invert()).normalize(),hm=A.headMesh||A.head.children[0];
    const keep=sdPlane(_sp.set(0,-.15,0),hn,hp2)>0?0:1,[g0,g1]=splitByPlane(hm.geometry,hn,hp2),gs=[g0,g1],pc=new THREE.Group();
    pc.position.copy(A.head.position);pc.quaternion.copy(A.head.quaternion);scene.add(pc);
    const stay=new THREE.Mesh(gs[keep],hm.material),fly=new THREE.Mesh(gs[1-keep],hm.material);A.head.add(stay);pc.add(fly);A.adorn2.push(stay);hm.visible=false;A.hid2.push(hm);
    cutCap(hm.geometry,hn,hp2,A.head,keep?1:-1);cutCap(hm.geometry,hn,hp2,pc,keep?-1:1);A.adorn2.push(A.head.children[A.head.children.length-1]);
    for(const o of A.head.children.slice()){if(o===stay||o===hm||o.isObject3D&&A.adorn2.includes(o))continue;const side=sdPlane(o.position,hn,hp2)>0?0:1;if(side!==keep&&o!==A.cosG)moveTo(A,pc,o)}
    if(A.cosG&&sdPlane(_sp.set(0,.25,0),hn,hp2)>0!==(keep===0))moveTo(A,pc,A.cosG);
    const nw=n.clone().applyQuaternion(A.torso.quaternion);PIECES.push({o:pc,A,v:nw.multiplyScalar(keep?1.6:-1.6).add(_sp.set(0,1.5,0)),spin:new THREE.Vector3(3,0,2),fk:null,t:0,prev:pc.position.clone(),off:new THREE.Vector3()});
    A.cut.headSliced=true;if(A.tag)A.tag.visible=false;setTimeout(()=>dropCorpse(A),120)}
  else{// it only caught an arm
    let best='right',bd=9;for(const k of['right','left']){if(A.cut[k])continue;const d=A.arms[k].jE.distanceTo(world);if(d<bd){bd=d;best=k}}cutPart(A,best,null);setTimeout(()=>dropCorpse(A),150)}
  bleed(world.x,world.y,world.z,220,3.8);wallSplatAround(world);goreSound(world);snapSound(world)}
// Arsenal: a straight tunnel from a to b (in the part's own space) through the torso or the head
const mTunnel=(()=>{const m=mRaw.clone();m.side=THREE.BackSide;return m})();
function shotApe(A,part,aL,bL){if(!A)return;const mats=part==='head'?A.holeH:A.holeT,host=part==='head'?A.head:A.torso;if(!mats||!host)return;
  A.adorn2=A.adorn2||[];A.nHole=(A.nHole||0);const i=A.nHole++%4,a=new THREE.Vector3(...aL),b=new THREE.Vector3(...bL),r=part==='head'?.055:.075;
  for(const m of mats){const U=m.userData.H;U.hA.value[i].copy(a);U.hB.value[i].copy(b);U.hR.value[i]=r}
  const len=a.distanceTo(b),tube=new THREE.Mesh(new THREE.CylinderGeometry(r*.92,r*.92,len,14,1,true),mTunnel);
  tube.position.addVectors(a,b).multiplyScalar(.5);tube.quaternion.setFromUnitVectors(UPV,_sp.subVectors(b,a).normalize());host.add(tube);A.adorn2.push(tube);
  host.updateMatrixWorld(true);const wb=host.localToWorld(b.clone()),wa=host.localToWorld(a.clone()),dir=wb.clone().sub(wa).normalize();
  gibs(A,wb.x,wb.y,wb.z,4,2.5);
  for(let k=0;k<110;k++){const q=bNext++%BN,j=q*3;bPos[j]=wb.x;bPos[j+1]=wb.y;bPos[j+2]=wb.z;const sp=2+Math.random()*4;bVel[j]=dir.x*sp+(Math.random()-.5)*1.5;bVel[j+1]=dir.y*sp+Math.random()*1.5;bVel[j+2]=dir.z*sp+(Math.random()-.5)*1.5;bLife[q]=1+Math.random()}
  bleed(wa.x,wa.y,wa.z,30,1.2);wallSplatAround(wb);goreSound(wb);A.shotDir=dir}
// Pyromaniac: charred, glowing and still burning
function burnApe(A){if(!A||A.burnT>0)return;A.burnT=7;const ms=[A.fur,A.furSk,A.neckMat,...(A.furX||[]),...(A.holeT||[]),...(A.holeH||[])].filter(Boolean);A.burnMats=ms;
  for(const m of ms){m.userData.c0=m.userData.c0||m.color.getHex();m.color.setHex(0x1a1310);if(m.emissive)m.emissive.setHex(0x4a1600)}}
function updateBurns(dt){for(const A of allApes()){if(!(A.burnT>0))continue;A.burnT-=dt;const k=Math.max(0,A.burnT/7),pc=A.torso;pc.getWorldPosition(_fw1);
  for(const m of A.burnMats)if(m.emissive)m.emissiveIntensity=k*(.6+Math.random()*.6);
  if(Math.random()<k*1.6)emitFire(_fw1.x+(Math.random()-.5)*.5,_fw1.y+Math.random()*.6,_fw1.z+(Math.random()-.5)*.5,0,1.2,0,.5,3)}}
function unburn(A){if(!A.burnMats)return;for(const m of A.burnMats){if(m.userData.c0!==undefined)m.color.setHex(m.userData.c0);if(m.emissive){m.emissive.setHex(0);m.emissiveIntensity=1}}A.burnMats=null;A.burnT=0;A.key=''}
/* fire: additive particles that go from white-yellow to dark red */
const FN=900,fPos=new Float32Array(FN*3).fill(-999),fVel=new Float32Array(FN*3),fCol=new Float32Array(FN*3),fLife=new Float32Array(FN),fMax=new Float32Array(FN).fill(1);let fNext=0;
const fGeo=new THREE.BufferGeometry();fGeo.setAttribute('position',new THREE.BufferAttribute(fPos,3));fGeo.setAttribute('color',new THREE.BufferAttribute(fCol,3));
const fPts=new THREE.Points(fGeo,new THREE.PointsMaterial({size:.32,map:haloT,vertexColors:true,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));fPts.frustumCulled=false;scene.add(fPts);
const fireLight=new THREE.PointLight(0xff7a2a,0,9,2);scene.add(fireLight);let fireLightT=0;
function emitFire(x,y,z,vx,vy,vz,spread,n){for(let i=0;i<n;i++){const k=fNext++%FN,j=k*3;fPos[j]=x;fPos[j+1]=y;fPos[j+2]=z;fVel[j]=vx+(Math.random()-.5)*spread;fVel[j+1]=vy+(Math.random()-.5)*spread;fVel[j+2]=vz+(Math.random()-.5)*spread;fMax[k]=fLife[k]=.35+Math.random()*.4}}
function flameFrom(p,d,dt){const n=Math.ceil(dt*160);for(let i=0;i<n;i++){const s2=6+Math.random()*3;emitFire(p.x+d.x*.05,p.y+d.y*.05,p.z+d.z*.05,d.x*s2,d.y*s2,d.z*s2,1.6,1)}fireLight.position.copy(p).addScaledVector(d,1.2);fireLightT=.1;flameSound(dt)}
function updateFire(dt){for(let k=0;k<FN;k++){if(fLife[k]<=0)continue;const j=k*3;fLife[k]-=dt;const u=fLife[k]/fMax[k];fVel[j]*=Math.exp(-dt*2.2);fVel[j+2]*=Math.exp(-dt*2.2);fVel[j+1]=fVel[j+1]*Math.exp(-dt*2.2)+dt*2.5;
    fPos[j]+=fVel[j]*dt;fPos[j+1]+=fVel[j+1]*dt;fPos[j+2]+=fVel[j+2]*dt;fCol[j]=Math.min(1,u*2);fCol[j+1]=Math.max(0,u*1.6-.4);fCol[j+2]=Math.max(0,u*2-1.6);if(fLife[k]<=0)fPos[j+1]=-999}
  fGeo.attributes.position.needsUpdate=fGeo.attributes.color.needsUpdate=true;fireLightT-=dt;fireLight.intensity=fireLightT>0?3+Math.random()*2:0}
let flG=null;function flameSound(dt){if(!ac)return;if(!flG){const s2=src();s2.loop=true;const f=bq('lowpass',900,.7);flG=ac.createGain();flG.gain.value=0;s2.connect(f);f.connect(flG);flG.connect(out(.3));s2.start()}flG.gain.setTargetAtTime(.35,ac.currentTime,.03);flG.lastT=t}
function gunSound(p){if(!ac)return;const t0=ac.currentTime,s2=src(),f=bq('lowpass',3200,.7);s2.connect(f);env(f,1,.001,.25,t0).connect(out(.9));s2.start(t0,Math.random(),.4);
  const k=ac.createOscillator();k.frequency.setValueAtTime(120,t0);k.frequency.exponentialRampToValueAtTime(40,t0+.2);env(k,.8,.001,.25,t0).connect(out(.6));k.start(t0);k.stop(t0+.3);rumble(.8,.5,90)}
function swishSound(){if(!ac)return;const t0=ac.currentTime,s2=src(),f=bq('bandpass',1800,1.5);f.frequency.setValueAtTime(900,t0);f.frequency.exponentialRampToValueAtTime(3400,t0+.18);s2.connect(f);env(f,.35,.02,.18,t0).connect(out(.3));s2.start(t0,Math.random(),.3)}
const flashSpr=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:0xffc070,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));flashSpr.scale.set(.7,.7,1);flashSpr.visible=false;scene.add(flashSpr);let flashSprT=0;
function muzzleFlash(p){flashSpr.position.copy(p);flashSpr.visible=true;flashSprT=.06;fireLight.position.copy(p);fireLightT=.06;gunSound(p)}
const tracer=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]),new THREE.LineBasicMaterial({color:0xffe0a0,transparent:true,opacity:.9}));tracer.visible=false;tracer.frustumCulled=false;scene.add(tracer);let tracerT=0;
// everything that can be killed: other players and sandbox dummies
function allTargets(){const L=[];for(const P of MP.players.values())if(grabbable(P))L.push(P);for(const N of NPCS.values())if(!deadSet.has(N.id))L.push(N);return L}
function allApes(){const L=[];for(const P of MP.players.values())L.push(P.ape);for(const N of NPCS.values())L.push(N.ape);return L}
const _w1=new THREE.Vector3(),_w2=new THREE.Vector3(),_w3=new THREE.Vector3(),_w4=new THREE.Vector3(),_w5=new THREE.Vector3(),_wq=new THREE.Quaternion();
function segDist(p,a,b,out){const ab=_w5.subVectors(b,a),t2=Math.max(0,Math.min(1,_w4.subVectors(p,a).dot(ab)/Math.max(ab.lengthSq(),1e-9)));out.copy(a).addScaledVector(ab,t2);return out.distanceTo(p)}
function raySphere(o,d,c,r){const oc=_w4.subVectors(o,c),b=oc.dot(d),cc=oc.lengthSq()-r*r,h=b*b-cc;if(h<0)return null;const s2=Math.sqrt(h);return[-b-s2,-b+s2]}
function doSlash(T,nW,pW){const A=T.ape;A.g.updateMatrixWorld(true);_wq.copy(A.torso.quaternion).invert();const nL=nW.clone().applyQuaternion(_wq),pL=A.torso.worldToLocal(pW.clone());
  const arr=v=>[+v.x.toFixed(3),+v.y.toFixed(3),+v.z.toFixed(3)];netSend({t:'slash',victim:T.id,n:arr(nL),p:arr(pL)});slashApe(A,arr(nL),arr(pL));killHeld(T.id)}
let swingT=0,swingI=0,slashCD=0,shotCD=0,shotN=0,flaming=false,trigWas=false;const burnExp=new Map(),bladePrev=new Map();
function monsterAttack(){if(!isMonLocal()||eliminatedT>0)return;
  if(monKind===1){if(swingT>0)return;swingT=.28;swingI=(swingI+1)%3;swishSound();camera.getWorldPosition(_w1);camera.getWorldDirection(_w2);
    let best=null,bd=2.6;for(const T of allTargets()){T.ape.torso.getWorldPosition(_w3);const d=_w3.distanceTo(_w1);if(d<bd&&_w4.subVectors(_w3,_w1).normalize().dot(_w2)>.55){bd=d;best=T}}
    if(best){const a=[-.6,.6,1.5][swingI],right=_w4.set(1,0,0).applyQuaternion(camera.getWorldQuaternion(_wq)),up=_w5.set(0,1,0).applyQuaternion(_wq),n=right.clone().multiplyScalar(Math.cos(a)).addScaledVector(up,Math.sin(a)).normalize();
      best.ape.torso.getWorldPosition(_w3);_w3.y+=(Math.random()-.4)*.25;doSlash(best,n,_w3.clone())}}
  else if(monKind===4){if(HOLD.v){deskRip();return}camera.getWorldDirection(_w2);fireLasso(_w2)}
  else if(monKind===2){if(shotCD>0)return;shotCD=.45;camera.getWorldPosition(_w1);camera.getWorldDirection(_w2);fireShot(_w1,_w2,VMG[2]&&VMG[2].visible?VMG[2].muzzle.getWorldPosition(new THREE.Vector3()):null)}}
function fireShot(o,d,flashAt){shotN++;muzzleFlash(flashAt||_w3.copy(o).addScaledVector(d,.6));let best=null,bt=40,bp='',seg=null;
  // walls stop bullets
  for(let s2=0;s2<40;s2+=.25){_w3.copy(o).addScaledVector(d,s2);const l=levelOf(_w3.y-.5);if(isWall(l,Math.floor(_w3.x/S),Math.floor(_w3.z/S))||_w3.y<LY[l]){bt=s2;break}}
  for(const T of allTargets()){const A=T.ape;A.g.updateMatrixWorld(true);
    const tests=[['torso',A.torso.getWorldPosition(new THREE.Vector3()),.3],['torso',A.torso.localToWorld(new THREE.Vector3(0,-.18,0)),.26]];if(A.head&&!(A.cut&&A.cut.head))tests.push(['head',A.head.position.clone(),.2]);
    for(const[part,c,r]of tests){const h=raySphere(o,d,c,r);if(h&&h[0]>0&&h[0]<bt){bt=h[0];best=T;bp=part;seg=[h[0],h[1]+.15]}}
    for(const k of['right','left']){if(A.cut&&A.cut[k])continue;const R=A.arms[k];for(let u=0;u<=1;u+=.25){const c=_w3.copy(R.jS).lerp(R.jW,u),h=raySphere(o,d,c,.08);if(h&&h[0]>0&&h[0]<bt){bt=h[0];best=T;bp=k;seg=null}}}}
  _w3.copy(o).addScaledVector(d,Math.min(bt,40));const tp=tracer.geometry.attributes.position;tp.setXYZ(0,o.x+d.x*.7,o.y+d.y*.7-.05,o.z+d.z*.7);tp.setXYZ(1,_w3.x,_w3.y,_w3.z);tp.needsUpdate=true;tracer.visible=true;tracerT=.05;
  if(!best){if(bt<40)bleed(_w3.x,_w3.y,_w3.z,0,0);return}
  const A=best.ape,arr=v=>[+v.x.toFixed(3),+v.y.toFixed(3),+v.z.toFixed(3)];
  if(bp==='right'||bp==='left'){netSend({t:'part',victim:best.id,part:bp,fk:''});ripNow(best.id,bp,null);setTimeout(()=>dropCorpse(A),150);return}
  const host=bp==='head'?A.head:A.torso,a=host.worldToLocal(o.clone().addScaledVector(d,seg[0])),b=host.worldToLocal(o.clone().addScaledVector(d,seg[1]));
  netSend({t:'shot',victim:best.id,part:bp,a:arr(a),b:arr(b)});shotApe(A,bp,arr(a),arr(b));killHeld(best.id);setTimeout(()=>dropCorpse(A),120)}
function burnTarget(T){netSend({t:'burn',victim:T.id});burnApe(T.ape);killHeld(T.id);setTimeout(()=>dropCorpse(T.ape),900)}
// called every frame while you are a monster
function monsterWeapons(dt){updateLasso(dt);lassoedFrame(dt);swingT-=dt;slashCD-=dt;shotCD-=dt;tracerT-=dt;if(tracerT<=0)tracer.visible=false;flashSprT-=dt;if(flashSprT<=0)flashSpr.visible=false;
  if(flG&&t-flG.lastT>.08)flG.gain.setTargetAtTime(0,ac.currentTime,.05);
  updateViewModel(dt);if(!isMonLocal()||eliminatedT>0){flaming=false;return}
  const B=monBody(),hr=hands.right;
  if(monKind===1&&inVR){// any blade moving fast through a body cuts it along the swing
    const blades=B.blades.map(b=>[b.b0.getWorldPosition(new THREE.Vector3()),b.b1.getWorldPosition(new THREE.Vector3()),b]);
    camera.getWorldPosition(_w1);camera.getWorldDirection(_w2);blades.push([_w1.clone().addScaledVector(_w2,.2).add(_w3.set(0,.1,0)),_w1.clone().addScaledVector(_w2,.95).add(_w3.set(0,.45,0)),'head']);
    for(const[b0,b1,key]of blades){const prev=bladePrev.get(key);bladePrev.set(key,b1.clone());if(!prev||slashCD>0)continue;const v=b1.clone().sub(prev).divideScalar(Math.max(dt,1e-3));if(v.length()<3)continue;
      for(const T of allTargets()){T.ape.torso.getWorldPosition(_w3);const cp=new THREE.Vector3(),d=segDist(_w3,b0,b1,cp);let hit=d<.34;
        if(!hit&&T.ape.head){hit=segDist(T.ape.head.position,b0,b1,cp)<.2}
        if(hit){const n=new THREE.Vector3().crossVectors(b1.clone().sub(b0),v).normalize();if(n.lengthSq()<.5)continue;doSlash(T,n,cp);slashCD=.25;hapt('left',1,120);hapt('right',1,120);swishSound();break}}}}
  if(monKind===2&&inVR&&hr.grip){const tr=hr.trigIn>.7;if(tr&&!trigWas&&shotCD<=0){shotCD=.45;const g=B.gun;g.muzzle.getWorldPosition(_w1);_w2.set(0,1,0).applyQuaternion(B.arms.right.hand.quaternion);fireShot(_w1,_w2,_w1.clone());hapt('right',1,90)}trigWas=tr}
  if(monKind===4&&inVR&&hr.grip){const tr=hr.trigIn>.7;if(tr&&!trigWas){if(HOLD.v)deskRip();else{_w2.set(0,1,0).applyQuaternion(B.arms.right.hand.quaternion);fireLasso(_w2)}hapt('right',.8,60)}trigWas=tr}
  if(monKind===3){flaming=inVR?!!(hr.grip&&hr.trigIn>.5):!!(keys.KeyE||(mdown&&locked));
    if(flaming){let p,d;if(inVR){B.gun.muzzle.getWorldPosition(_w1);_w2.set(0,1,0).applyQuaternion(B.arms.right.hand.quaternion);p=_w1;d=_w2}else{VMG[3].muzzle.getWorldPosition(_w1);camera.getWorldDirection(_w2);p=_w1;d=_w2}
      flameFrom(p,d,dt);if(inVR)hapt('right',.25,20);
      for(const T of allTargets()){T.ape.torso.getWorldPosition(_w3);_w4.subVectors(_w3,p);const along=_w4.dot(d),perp=Math.sqrt(Math.max(0,_w4.lengthSq()-along*along));if(along<0||along>6||perp>.45+along*.25)continue;
        const e=(burnExp.get(T.id)||0)+dt;burnExp.set(T.id,e);if(e>1.1){burnExp.delete(T.id);burnTarget(T)}}}}}
// rope: twisted strands; the noose is soaked in blood
function ropeTex(bloody){const r=rng(bloody?321:320),[c,g]=mk(64,256);g.fillStyle='#8a6a40';g.fillRect(0,0,64,256);
  for(let y=-64;y<320;y+=10){g.strokeStyle=r()<.5?'rgba(60,40,20,.7)':'rgba(170,140,90,.5)';g.lineWidth=3+r()*3;g.beginPath();g.moveTo(0,y);g.lineTo(64,y+40);g.stroke()}
  speck(g,r,1500,0,0,64,256,v=>v<.5?`rgba(30,20,10,${v})`:`rgba(220,200,150,${(v-.5)*.4})`,2);
  if(bloody){for(let i=0;i<14;i++)stain(g,r()*64,r()*256,10+r()*30,'rgba(90,4,2,',.6+r()*.35);for(let i=0;i<10;i++){g.fillStyle='rgba(80,3,2,.7)';g.fillRect(r()*64,r()*256,2+r()*3,20+r()*60)}}
  return tex(c,1,1)}
const ropeT=ropeTex(false),bropeT=ropeTex(true),mRope=new THREE.MeshStandardMaterial({map:ropeT,bumpMap:ropeT,bumpScale:.02,roughness:.95}),mRopeB=new THREE.MeshStandardMaterial({map:bropeT,bumpMap:bropeT,bumpScale:.02,roughness:.7,metalness:.05});
// ---------- the lasso: thrown where you aim; a survivor it touches is caught and dragged to you, then held ----------
const LAS={ph:'idle',p:new THREE.Vector3(),v:new THREE.Vector3(),o:new THREE.Vector3(),t:0,cd:0,vic:null},LASSO_ORDER=['head','right','left','legs'];
let LASSOED=null;
const ropeSeg=(n,mat)=>[...Array(n)].map(()=>{const m=new THREE.Mesh(strandGeo,mat);m.visible=false;m.frustumCulled=false;scene.add(m);return m});
const ROPE=ropeSeg(14,mRope),ROPE2=ropeSeg(14,mRope),LOOPM=[0,1].map(()=>{const m=new THREE.Mesh(new THREE.TorusGeometry(.3,.025,8,30),mRope);m.visible=false;scene.add(m);return m});
const _rp=[...Array(15)].map(()=>new THREE.Vector3());
function drawRope(segs,loop,a,b,on,dir,tight){if(!on){for(const m of segs)m.visible=false;loop.visible=false;return}const d=a.distanceTo(b),sag=Math.min(1.2,d*.06);
  for(let i=0;i<=segs.length;i++){const u=i/segs.length;_rp[i].lerpVectors(a,b,u);_rp[i].y-=sag*4*u*(1-u)}
  segs.forEach((m,i)=>{m.visible=true;strandSeg(m,_rp[i],_rp[i+1],.02)});loop.visible=true;loop.position.copy(b);loop.scale.setScalar(tight?.62:1);
  if(dir&&dir.lengthSq()>1e-4)loop.quaternion.setFromUnitVectors(_v.set(0,0,1),dir.clone().normalize())}
function lassoOrigin(out){const B=MAK[4];if(inVR&&B.gun){B.gun.muzzle.getWorldPosition(out);return out}if(VMG[4]&&VMG[4].visible){VMG[4].muzzle.getWorldPosition(out);return out}camera.getWorldPosition(out);out.y-=.25;return out}
function fireLasso(d){if(LAS.ph!=='idle'||LAS.cd>0||HOLD.v)return;lassoOrigin(LAS.o);LAS.p.copy(LAS.o);LAS.v.copy(d).normalize().multiplyScalar(21);LAS.v.y+=1.2;LAS.ph='fly';LAS.t=0;whipSound()}
function whipSound(){if(!ac)return;const t0=ac.currentTime,s2=src(),f=bq('bandpass',900,2);f.frequency.exponentialRampToValueAtTime(3200,t0+.18);s2.connect(f);env(f,.5,.01,.25,t0).connect(out(.5));s2.start(t0,0,.35)}
function updateLasso(dt){LAS.cd-=dt;const me=isMonLocal()&&monKind===4&&eliminatedT<=0;if(!me&&LAS.ph!=='idle'){LAS.ph='idle';LAS.vic=null}
  lassoOrigin(_w1);
  if(LAS.ph==='fly'){LAS.t+=dt;LAS.v.y-=6*dt;_w4.copy(LAS.p);LAS.p.addScaledVector(LAS.v,dt);const l=levelOf(LAS.p.y),_lc=new THREE.Vector3(),pv=_w4.clone();
    for(const T of allTargets()){if(deadSet.has(T.id))continue;T.ape.torso.getWorldPosition(_w3);if(segDist(_w3,pv,LAS.p,_lc)<.8||(T.ape.head&&segDist(T.ape.head.position,pv,LAS.p,_lc)<.65)){LAS.ph='pull';LAS.vic=T.id;LAS.t=0;netSend({t:'lcatch',victim:T.id});
      hapt('right',1,160);snapSound(LAS.p);if(T.npc)T.dragged=true;break}}
    if(LAS.ph==='fly'&&(LAS.t>.75||isWall(l,Math.floor(LAS.p.x/S),Math.floor(LAS.p.z/S))||LAS.p.y<groundAt(l,LAS.p.x,LAS.p.z))){LAS.ph='back';LAS.t=0}}
  else if(LAS.ph==='pull'){LAS.t+=dt;const T=allTargets().find(q=>q.id===LAS.vic);if(!T||deadSet.has(LAS.vic)||LAS.t>4){if(T&&T.npc)T.dragged=false;LAS.ph='back';LAS.vic=null}
    else{T.ape.torso.getWorldPosition(LAS.p);camera.getWorldPosition(_w2);
      if(T.npc){const dx=_w2.x-T.hp.x,dz=_w2.z-T.hp.z,d=Math.hypot(dx,dz);if(d>1.2){const st=Math.min(d-1.1,7.5*dt);T.hp.x+=dx/d*st;T.hp.z+=dz/d*st;T.yaw=Math.atan2(-dx,-dz)+Math.PI}}
      if(Math.hypot(_w2.x-T.hp.x,_w2.z-T.hp.z)<1.35){if(T.npc)T.dragged=false;netSend({t:'hold',victim:T.id,hk:'left'});holdStart(T.id,'left');LAS.ph='idle';LAS.vic=null;LAS.cd=.4;hapt('left',1,140)}}}
  else if(LAS.ph==='back'){LAS.t+=dt;LAS.p.lerp(_w1,Math.min(1,dt*9));if(LAS.p.distanceTo(_w1)<.3||LAS.t>.8){LAS.ph='idle';LAS.cd=.35}}
  drawRope(ROPE,LOOPM[0],_w1,LAS.p,me&&LAS.ph!=='idle',LAS.v,LAS.ph==='pull');
  // the hand-held loop hides while the lasso is out
  for(const B of[MAK[4],VMG[4]])if(B&&(B.gun||B).loop)(B.gun||B).loop.visible=LAS.ph==='idle'}
// on a survivor's own machine: the rope drags you to it
function lassoedFrame(dt){if(!LASSOED)return;LASSOED.t+=dt;const P=MP.players.get(monsterId);if(!P||!P.init||HOLD.v===MP.id||LASSOED.t>4||myRole==='ghost'||!inMatch()){LASSOED=null;return}
  camera.getWorldPosition(_w1);const dx=P.hp.x-_w1.x,dz=P.hp.z-_w1.z,d=Math.hypot(dx,dz);if(d<1.15)return;const st=Math.min(d-1.1,7*dt);
  if(inVR){placeHead(_w1.x+dx/d*st,null,_w1.z+dz/d*st);V.set(0,0,0)}else{pos.x+=dx/d*st;pos.z+=dz/d*st;vel.x=vel.z=0}if(Math.random()<dt*6)rumble(.6,.4,80)}
// flat-screen view of your weapon
const VMG={};
function updateViewModel(dt){const show=isMonLocal()&&!inVR&&monKind>0&&eliminatedT<=0;
  if(show&&!VMG[monKind]){const g=new THREE.Group();let w;if(monKind===1){w=sword(1.15,.17);w.rotation.x=-1.25}else if(monKind===2){w=gun();w.rotation.x=-Math.PI/2}else if(monKind===4){w=lassoHand();w.rotation.x=-.5;g.loop=w.loop}else{w=flamer();w.rotation.x=-Math.PI/2}
    w.scale.setScalar(.6);g.add(w);g.muzzle=w.muzzle||w.b1;g.position.set(.32,-.3,-.45);camera.add(g);VMG[monKind]=g}
  for(const k in VMG)VMG[k].visible=show&&+k===monKind;const g=VMG[monKind];if(!show||!g)return;
  if(monKind===1){const u=swingT>0?1-swingT/.28:0,a=[-.6,.6,1.5][swingI];g.rotation.set(0,0,0);if(swingT>0){g.rotation.z=(1-u*2)*Math.cos(a)*1.4;g.rotation.x=-(1-u*2)*Math.sin(a)*1.2;g.position.x=.32-Math.sin(u*Math.PI)*.3}else g.position.x=.32}
  if(monKind===2)g.position.z=-.45+Math.max(0,shotCD-.3)*.6;}
// blood spattered across your own eyes
const[spC]=mk(512,512),spTex=tex(spC);let splatT=0;
function screenSplat(){const g=spC.getContext('2d');g.clearRect(0,0,512,512);
  for(let i=0;i<30;i++){const e=Math.random()<.7,x=e?(Math.random()<.5?Math.random()*110:402+Math.random()*110):Math.random()*512,y=Math.random()*512;stain(g,x,y,12+Math.random()*80,'rgba(105,0,0,',.9);
    if(Math.random()<.6){const gr=g.createLinearGradient(0,y,0,y+80+Math.random()*160);gr.addColorStop(0,'rgba(90,0,0,.85)');gr.addColorStop(1,'rgba(90,0,0,0)');g.fillStyle=gr;g.fillRect(x-2,y,3+Math.random()*4,240)}}
  spTex.needsUpdate=true;const el=document.getElementById('splat');if(el){const c=el.getContext('2d');c.clearRect(0,0,512,512);c.drawImage(spC,0,0)}splatT=4.5}
const vrSplatM=new THREE.Mesh(new THREE.PlaneGeometry(.5,.5),new THREE.MeshBasicMaterial({map:spTex,transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false}));vrSplatM.position.z=-.205;vrSplatM.renderOrder=1003;vrSplatM.visible=false;camera.add(vrSplatM);

/* ---------- the monster ---------- */
function skinTex(){
  const r=rng(99),[c,g]=mk(1024,1024);g.scale(2,2);g.fillStyle='#857e5f';g.fillRect(0,0,512,512);
  const rot=['rgba(78,94,56,','rgba(104,72,90,','rgba(158,142,84,','rgba(66,52,36,','rgba(120,112,72,','rgba(58,72,64,'];
  for(let i=0;i<110;i++)stain(g,r()*512,r()*512,12+r()*70,rot[r()*rot.length|0],.35+r()*.4);
  for(let i=0;i<16;i++){const x=r()*512,y=r()*512;stain(g,x,y,8+r()*30,'rgba(20,16,8,',.75);mold(g,r,x,y,30,250)}
  for(let i=0;i<260;i++){const x=r()*512,y=r()*512,s=1+r()*3;g.fillStyle='rgba(30,24,10,.6)';g.beginPath();g.arc(x,y,s+1,0,7);g.fill();g.fillStyle=`rgba(${170+r()*40|0},${150+r()*30|0},70,.85)`;g.beginPath();g.arc(x,y,s,0,7);g.fill()}
  g.strokeStyle='rgba(60,40,70,.55)';for(let i=0;i<40;i++){let x=r()*512,y=r()*512;g.lineWidth=.6+r()*1.4;g.beginPath();g.moveTo(x,y);for(let j=0;j<14;j++){x+=(r()-.5)*30;y+=(r()-.5)*30;g.lineTo(x,y)}g.stroke()}
  for(let i=0;i<18;i++){const x=r()*512,y=r()*512;stain(g,x,y,14+r()*55,'rgba(122,10,8,',.55+r()*.35);stain(g,x+(r()-.5)*20,y+(r()-.5)*20,6+r()*20,'rgba(58,3,2,',.7)}
  for(let i=0;i<50;i++){const x=r()*512,y=r()*512,l=20+r()*120,gr=g.createLinearGradient(0,y,0,y+l);gr.addColorStop(0,'rgba(110,8,6,.8)');gr.addColorStop(1,'rgba(110,8,6,0)');g.fillStyle=gr;g.fillRect(x,y,1.5+r()*3.5,l)}
  speck(g,r,1500,0,0,512,512,v=>`rgba(${90+v*60|0},6,4,${.3+v*.5})`,3);
  speck(g,r,9000,0,0,512,512,v=>`rgba(40,36,22,${v*.3})`,1.5);return c;
}
const SPH=(()=>{const g=new THREE.SphereGeometry(1,56,40),p=g.attributes.position,v=new THREE.Vector3();
  for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const n=Math.sin(v.x*5.1+1.3)*Math.sin(v.y*4.7+.4)*Math.sin(v.z*5.9+2.1)*.6+Math.sin(v.x*13+v.y*11+v.z*7)*.25+Math.sin(v.y*23+v.z*19+v.x*3)*.1;v.multiplyScalar(1+n*.055);p.setXYZ(i,v.x,v.y,v.z)}
  g.computeVertexNormals();return g})();
const skT=tex(skinTex());
const mSkin=new THREE.MeshStandardMaterial({map:skT,bumpMap:skT,bumpScale:.04,roughness:.62,metalness:0,color:0x7c7a72});
const mSkinSk=mSkin.clone();mSkinSk.skinning=true;
const mVoid=new THREE.MeshBasicMaterial({color:0x000000,fog:false});
const mSocket=new THREE.MeshStandardMaterial({color:0x1a0605,roughness:.95});
const mBlood=new THREE.MeshStandardMaterial({color:0x320403,roughness:.4,metalness:.05});
const mClawSk=mClaw.clone();mClawSk.skinning=true;const mVoidSk=mVoid.clone();mVoidSk.skinning=true;
const MON_MATS=[mSkin,mSkin,mClaw,mVoid],MON_SK=[mSkinSk,mSkinSk,mClawSk,mVoidSk];
function limb(r1,r2,len,bulge=1,pk=.4,seg=28){
  const pts=[],N=20;
  for(let i=0;i<=N;i++){const u=i/N,base=r2+(r1-r2)*u,b=1+(bulge-1)*Math.exp(-Math.pow((1-u-pk)/.24,2)),lump=1+.04*Math.sin(u*17+r1*40);pts.push(new THREE.Vector2(base*b*lump,-len+u*len))}
  return new THREE.Mesh(new THREE.LatheGeometry(pts,seg),mSkin);
}
function sph(sx,sy,sz,m,x,y,z,p){const s=new THREE.Mesh(SPH,m);s.scale.set(sx,sy,sz);s.position.set(x,y,z);p.add(s);return s}
const M={x:0,y:0,z:0,lift:0,h:0,state:'wander',target:null,pts:[],idx:0,ph:0,heard:99,checkT:0,searchT:0,repath:0,stuckT:0,lx:0,lz:0,twT:0,hT:{x:0,y:0,z:0},lastS:0,chaseX:0,chaseY:0,chaseZ:0,windup:0};
{
  const g=new THREE.Group(),body=new THREE.Group();g.add(body);g.scale.setScalar(1.22);
  body.add(new THREE.Mesh(modelGeo('mBody'),MON_MATS));
  const tail=new THREE.Group();tail.position.set(0,.42,-.5);tail.visible=false;body.add(tail);
  sph(.36,.25,.44,mSkin,0,-.08,-.2,tail);sph(.25,.17,.38,mSkin,0,-.2,-.68,tail);sph(.14,.1,.32,mSkin,0,-.28,-1.08,tail);
  const neck=new THREE.Group();neck.position.set(0,.88,.55);body.add(neck);
  const head=new THREE.Group();head.position.set(0,.2,.28);neck.add(head);
  head.add(new THREE.Mesh(modelGeo('mHead'),MON_MATS));
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2,tt=new THREE.Mesh(new THREE.ConeGeometry(.011,.05,6),mTooth);tt.position.set(Math.cos(a)*.068,-.13+Math.sin(a)*.14,.262);tt.rotation.z=a+Math.PI/2;tt.rotation.x=-.4;head.add(tt)}
  const mouth=sph(.078,.16,.045,mVoid,0,-.13,.25,head);
  const arms=[-1,1].map(s=>{
    const sh=new THREE.Group();sh.position.set(s*.5,.8,.32);body.add(sh);
    sph(.25,.24,.26,mSkin,0,-.02,0,sh);
    const lu=limb(.2,.15,.62,1.32,.42);lu.visible=false;sh.add(lu);
    const el=new THREE.Group();el.position.y=-.62;sh.add(el);const lf=limb(.17,.1,.72,1.38,.28);lf.visible=false;el.add(lf);
    const hand=new THREE.Group();hand.position.y=-.72;el.add(hand);
    return{sh,el,hand,s};
  });
  scene.add(g);Object.assign(M,{g,body,tail,head,mouth,arms});g.traverse(o=>{if(o.isMesh)o.castShadow=true});
  // the creature's right arm sits at -x (it faces +z), so the +x arm gets the mirrored (left) sculpt
  M.armSk=arms.map(A=>{const c=sculptLimb('mArm',-A.s,MON_SK);scene.add(c.mesh);curlLimb(c,-A.s,.55,.6,.5);return c});
  M.neckSk=skinnedTube([.17,.17],u=>(.26-.08*u)*(1-.06*Math.sin(Math.PI*u)),mSkinSk,16,5);scene.add(M.neckSk.mesh);
  const k=1.22;M.tailSk=skinnedTube([.44*k,.42*k,.4*k],u=>(.34-.27*u)*k*(1+.12*Math.sin(u*11)),mSkinSk,20,8);scene.add(M.tailSk.mesh);
}
const MX=new THREE.Vector3(),MJ=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()],TJ=[new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3(),new THREE.Vector3()];
// a Hollow hand hanging down by its side (or reaching for you when it hunts)
const HHAND={left:{p:new THREE.Vector3(),q:new THREE.Quaternion(),trig:.3,grp:.3,thumb:.2},right:{p:new THREE.Vector3(),q:new THREE.Quaternion(),trig:.3,grp:.3,thumb:.2}};
function hollowHand(B,sd,x,y,z,yw,ph=0,reach=0){const H=HHAND[sd>0?'right':'left'],c=Math.cos(yw),s2=Math.sin(yw),fx=-s2,fz=-c,rx=c,rz=-s2,sw=Math.sin(ph+(sd>0?0:Math.PI))*.35;
  H.p.set(x+rx*sd*.55+fx*(sw+reach*1.1),y+(HGLB.ok?.62:.12)+reach*1.2,z+rz*sd*.55+fz*(sw+reach*1.1));H.q.setFromAxisAngle(UPV,yw);H.q.multiply(_q.setFromAxisAngle(_v.set(1,0,0),Math.PI*(1-reach*.5)));
  return{p:H.p.clone(),q:H.q.clone(),trig:.35,grp:.35,thumb:.2,ai:1}}
let HB=null;
M.g.traverse(o=>{if(o.isMesh)o.visible=false});
function skinMonster(){
  const vis=M.g.visible;if(!HB){if(!vis)return;HB=buildBrute(0,true)}HB.g.visible=vis;M.tailSk.mesh.visible=false;M.neckSk.mesh.visible=false;for(const c of M.armSk)c.mesh.visible=false;
  if(vis){const agg=M.state==='chase'||M.state==='hunt'||M.state==='rip',yw=M.h+Math.PI,hp=_w5.set(M.x,M.y+2.05+M.lift,M.z);
    HB.bodyYaw=yw;poseApe(HB,hp,yw,.033,hollowHand(HB,-1,M.x,M.y+M.lift,M.z,yw,M.ph,agg?.45:0),hollowHand(HB,1,M.x,M.y+M.lift,M.z,yw,M.ph,agg?.45:0),false);
    HB.head.rotation.x=M.head.rotation.x*.6;HB.head.rotation.z=M.head.rotation.z*.6}
  return;M.tailSk.mesh.visible=vis;M.neckSk.mesh.visible=vis;
  if(vis){M.g.updateMatrixWorld(true);M.body.localToWorld(_nk[0].set(0,.8,.38));M.head.localToWorld(_nk[2].set(0,-.14,-.04));_nk[1].lerpVectors(_nk[0],_nk[2],.5);_nk[1].y+=.04;poseChain(M.neckSk,_nk)}
  if(!vis){for(const c of M.armSk)c.mesh.visible=false;return}
  M.g.updateMatrixWorld(true);MX.set(-1,0,0).transformDirection(M.body.matrixWorld);
  M.arms.forEach((A,i)=>{const c=M.armSk[i];c.mesh.visible=A.sh.visible;if(!c.mesh.visible)return;A.sh.getWorldPosition(MJ[0]);A.el.getWorldPosition(MJ[1]);A.hand.getWorldPosition(MJ[2]);frameQ(QW,MJ[1],MJ[2],MX);poseLimb(c,MJ[0],MJ[1],MJ[2],QW,1.22)});
  const sw=Math.sin(M.ph*.5)*.35;let x=0,y=.36,z=-.62;TJ[0].set(x,y,z);
  for(let i=1;i<4;i++){const a=sw*i*.5,dz=-.42;x+=dz*Math.sin(a);z+=dz*Math.cos(a);y-=.08;TJ[i].set(x,Math.max(.04,y),z)}
  for(const v of TJ)M.body.localToWorld(v);poseChain(M.tailSk,TJ);
}
{
}

/* ---------- navigation graph (all floors, linked by the stairwells) ---------- */
const nid=(l,x,z)=>l*NC+z*cols+x;
const ADJ=Array.from({length:NN},()=>[]);
for(let l=0;l<NL;l++)for(let z=0;z<rows;z++)for(let x=0;x<cols;x++){
  if(!walk(l,x,z))continue;const a=nid(l,x,z);
  for(const[dx,dz]of DIRS)if(walk(l,x+dx,z+dz))ADJ[a].push(nid(l,x+dx,z+dz));
  if(at(l,x,z)==='/'&&at(l,x+1,z)!=='/'&&walk(l+1,x+1,z)){const b=nid(l+1,x+1,z);ADJ[a].push(b);ADJ[b].push(a)}
}
const ninfo=i=>({l:i/NC|0,x:i%cols,z:(i%NC)/cols|0});
function nodeAt(y,px,pz){const l=levelOf(y),x=Math.max(0,Math.min(cols-1,Math.floor(px/S))),z=Math.max(0,Math.min(rows-1,Math.floor(pz/S)));return at(l,x,z)==='^'?nid(l-1,x,z):nid(l,x,z)}
function bfs(s){const d=new Int16Array(NN).fill(-1);d[s]=0;const q=[s];for(let i=0;i<q.length;i++){const c=q[i];for(const n of ADJ[c])if(d[n]<0){d[n]=d[c]+1;q.push(n)}}return d}
function clearLine(l,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,L=Math.hypot(dx,dz);if(L<.01)return true;const n=Math.ceil(L/.3),px=-dz/L*.5,pz=dx/L*.5,w=(x,z)=>{const c=at(l,Math.floor(x/S),Math.floor(z/S));return c==='#'||c==='/'||c==='^'};
  for(let i=1;i<=n;i++){const x=ax+dx*i/n,z=az+dz*i/n;if(w(x,z)||w(x+px,z+pz)||w(x-px,z-pz))return false}return true}
function pathTo(tx,ty,tz){const d=bfs(nodeAt(ty,tx,tz));let c=nodeAt(M.y,M.x,M.z);const pts=[];let guard=0;
  while(d[c]>0&&guard++<500){let nx=-1;for(const n of ADJ[c])if(d[n]===d[c]-1){nx=n;break}if(nx<0)break;c=nx;const f=ninfo(c);pts.push({x:f.x*S+S/2,z:f.z*S+S/2,l:f.l,ramp:at(f.l,f.x,f.z)==='/'})}
  pts.push({x:tx,z:tz,l:levelOf(ty),ramp:false});return pts}
function setTarget(x,y,z){M.target={x,y,z};M.pts=pathTo(x,y,z);M.idx=0}
let distP=new Int16Array(NN).fill(-1),pNode=-1;
function pathDist(){const dc=distP[nodeAt(M.y,M.x,M.z)],e=Math.hypot(pos.x-M.x,pos.z-M.z,(pos.y-M.y)*1.5);return dc<0?e+99:Math.max(e,(dc-1)*S)}
const WALKM=MAPS.map(M=>WALK.filter(i=>M.levels.includes(Math.floor(i/NC))));
function randFloor(near){let c=WALKM[curMap];if(near){const n=c.filter(i=>distP[i]>=0&&distP[i]<8);if(n.length)c=n}const f=ninfo(c[Math.random()*c.length|0]);return[f.x*S+S/2,LY[f.l],f.z*S+S/2]}
function hear(r){
  if(game!=='play')return;
  if(!soloAI){if(myRole==='survivor'&&!hidden&&mpOn()&&t-MP.noiseT>.15){MP.noiseT=t;mpSend({t:'noise',x:+pos.x.toFixed(2),y:+pos.y.toFixed(2),z:+pos.z.toFixed(2),r})}return}
  if(hidden||!running)return;const d=pathDist();if(d>r)return;
  const lost=M.heard>4;M.heard=0;M.chaseX=pos.x;M.chaseY=pos.y;M.chaseZ=pos.z;
  const strong=d<r*.55||r>=20;
  if(strong&&M.state!=='chase'){M.state='chase';M.repath=0;if(lost){M.windup=.75;screech();rumble(.5,.8,300)}}
  else if(M.state!=='chase'){M.state='investigate';setTarget(pos.x,pos.y,pos.z)}
}
function arrive(){
  if(M.state==='wander'){M.target=null;return}
  if(M.state==='hunt'){const s=M.ripSpot;if(Math.hypot(s.ex-M.x,s.ez-M.z)<2.6&&Math.abs(s.y-M.y)<1.2){M.state='rip';M.ripT=0;M.target=null;ripSound()}else setTarget(s.ex,s.y,s.ez);return}
  M.state='search';M.searchT=4+Math.random()*4;M.target=null;
}
function updateMonster(dt){
  if(M.state==='rip'){
    const s=M.ripSpot;M.ripT+=dt;ripAnim(s,Math.min(1,M.ripT/.8));
    let da=Math.atan2(s.x-M.x,s.z-M.z)-M.h;da=Math.atan2(Math.sin(da),Math.cos(da));M.h+=da*Math.min(1,dt*10);
    const d=Math.hypot(s.cx-M.x,s.cz-M.z);if(d>1.3){M.x+=(s.cx-M.x)/d*dt*1.2;M.z+=(s.cz-M.z)/d*dt*1.2}
    animMonster(dt,4);
    if(M.ripT>1.05){camH=s.camY;yaw=s.yaw;pitch=0;pos.set(s.cx,s.y,s.cz);die()}
    return;
  }
  M.heard+=dt;M.checkT-=dt;
  if(M.checkT<=0){M.checkT=.2;if(curNoise>0)hear(curNoise)}
  if(M.state==='chase'){if(M.heard>2.5){M.state='investigate';setTarget(M.chaseX,M.chaseY,M.chaseZ)}else{M.repath-=dt;if(M.repath<=0){M.repath=.4;setTarget(M.chaseX,M.chaseY,M.chaseZ)}}}
  if(M.state==='search'){M.searchT-=dt;if(M.searchT<=0)M.state='wander'}
  if(M.state==='wander'&&!M.target){const[x,y,z]=randFloor(Math.random()<.45);setTarget(x,y,z)}
  let speed={wander:1.7,investigate:3.2,chase:5.1,hunt:5.5,search:0}[M.state];
  if(M.windup>0){M.windup-=dt;speed=0;M.hT={x:-.45,y:(Math.random()-.5)*.3,z:(Math.random()-.5)*.3}}
  let moving=0;const ML=levelOf(M.y);
  if(M.target&&speed>0){
    const onRamp=at(ML,Math.floor(M.x/S),Math.floor(M.z/S));
    while(M.idx<M.pts.length-1){const a=M.pts[M.idx],b=M.pts[M.idx+1];
      if(a.l===ML&&b.l===ML&&!a.ramp&&!b.ramp&&onRamp!=='/'&&onRamp!=='^'&&clearLine(ML,M.x,M.z,b.x,b.z))M.idx++;else break}
    const wp=M.pts[M.idx],dx=wp.x-M.x,dz=wp.z-M.z,dist=Math.hypot(dx,dz);
    if(Math.hypot(M.target.x-M.x,M.target.z-M.z)<1.05&&Math.abs(M.target.y-M.y)<1.2)arrive();
    else{
      let da=Math.atan2(dx,dz)-M.h;da=Math.atan2(Math.sin(da),Math.cos(da));
      const tr=(M.state==='chase'||M.state==='hunt'?7.5:3.6)*dt;M.h+=Math.max(-tr,Math.min(tr,da));
      const sp=speed*(Math.abs(da)>1.2?.3:1);M.x+=Math.sin(M.h)*sp*dt;M.z+=Math.cos(M.h)*sp*dt;moving=sp;
      const mp={x:M.x,z:M.z};collide(mp,levelOf(M.y),.55);M.x=mp.x;M.z=mp.z;
      if(dist<.5&&M.idx<M.pts.length-1)M.idx++;
    }
    M.stuckT+=dt;if(M.stuckT>1.5){if(Math.hypot(M.x-M.lx,M.z-M.lz)<.25)arrive();M.stuckT=0;M.lx=M.x;M.lz=M.z}
  }
  M.y+=(groundAt(levelOf(M.y),M.x,M.z)-M.y)*Math.min(1,dt*12);
  animMonster(dt,moving);
  if(!hidden&&Math.hypot(pos.x-M.x,pos.z-M.z)<1.15&&Math.abs(pos.y-M.y)<1.4)die();
}
function animMonster(dt,moving){
  M.ph+=moving?moving*dt*1.9:dt*.35;const a=M.ph;
  for(const A of M.arms){const p=a+(A.s>0?0:Math.PI);A.sh.rotation.x=-1.15-Math.sin(p)*.5;A.sh.rotation.z=A.s*(.42+.12*Math.cos(p));A.el.rotation.x=.95+Math.cos(p)*.45}
  const s=Math.sign(Math.sin(a));if(moving&&s!==M.lastS){M.lastS=s;scrape(moving)}
  M.body.position.y=.22+Math.abs(Math.sin(a))*.05;M.body.rotation.z=Math.sin(a)*.07;M.tail.rotation.y=Math.sin(a*.5)*.3;
  M.twT-=dt;if(M.twT<=0){const sr=M.state==='search';M.hT={x:(Math.random()-.5)*(sr?.9:.5),y:(Math.random()-.5)*(sr?1.6:.8),z:(Math.random()-.5)*.9};M.twT=sr?.15+Math.random()*.5:.4+Math.random()*2}
  const k=Math.min(1,dt*18);M.head.rotation.x+=(M.hT.x-M.head.rotation.x)*k;M.head.rotation.y+=(M.hT.y-M.head.rotation.y)*k;M.head.rotation.z+=(M.hT.z-M.head.rotation.z)*k;
  const agg=M.state==='chase'||M.state==='hunt'||M.state==='rip';
  M.mouth.scale.y=.16*(1+.25*Math.sin(t*2.3))*(agg?1.45:1);
  M.g.position.set(M.x,M.y+M.lift,M.z);M.g.rotation.y=M.h;skinMonster();
  if(mPan&&M.g.visible){growlT-=dt;if(growlT<=0){growlT=(agg?4:8)+Math.random()*(agg?4:9);sfx('growl',agg?1.1:.8,0,mPan)}}
  if(mBreath){mBreath.gain.setTargetAtTime(agg?.42:M.state==='search'?.3:.2,ac.currentTime,.3);mFilt.frequency.setTargetAtTime(agg?760:520,ac.currentTime,.3)}
}

/* ---------- the lobby terminal ---------- */
const TERM={x:58,y:LY[LOBBY_L]+1.6,z:14.2,keys:[],meshes:[],mode:'code',codeIn:'',aim:null,c:null,tex:null,blink:0};
let myName='APE'+(100+Math.random()*900|0),myColor=432;try{const n=localStorage.getItem('hush-name');if(n&&n.trim())myName=n.slice(0,12)}catch(e){}try{const c=localStorage.getItem('hush-rgb');if(c!==null)myColor=Math.max(0,Math.min(999,c|0))}catch(e){}
{
  const l=LOBBY_L,{x,y,z}=TERM,g=new THREE.Group();G[l].add(g);
  box(1.6,.32,1.06,mLocker,x,y+.16,z+.53,g);{const yo=y-LY[l];colliders.push({l,y:yo,h:yo+.32,x0:x-.82,x1:x+.82,z0:z,z1:z+.22},{l,y:yo,h:yo+.2,x0:x-.82,x1:x+.82,z0:z+.22,z1:z+1.08})}
  box(1.52,.03,.86,mPlastic,x,y+.335,z+.62,g);
  box(.9,.05,.36,mRust,x,y+.74,z+.18,g);for(const s of[-1,1])box(.04,.42,.04,mRust,x+s*.42,y+.53,z+.05,g);
  box(.62,.48,.42,mPlastic,x,y+.99,z+.2,g);box(.56,.43,.02,mDark,x,y+.99,z+.41,g);
  const[c]=mk(512,384);TERM.c=c;TERM.tex=tex(c);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(.52,.39),new THREE.MeshBasicMaterial({map:TERM.tex,toneMapped:false}));scr.position.set(x,y+.99,z+.422);g.add(scr);
  const U=.09,L1=s=>s.split('').map(ch=>[ch,1]);
  const ROWS=[MAPS.map((M,i)=>['V'+i,MAPS.length>4?1.72:2.9,M.short]),[['CODE',2.4],['NAME',2.4],['COLOR',2.4],['MIC',2]],[...L1('1234567890'),['BACKSPACE',2.4]],L1('QWERTYUIOP'),L1('ASDFGHJKL'),[...L1('ZXCVBNM'),['SPACE',3]],[['CR',3.4,'RED'],['CG',3.4,'GREEN'],['CB',3.4,'BLUE']],[['JOIN',2.3],['LEAVE',2.3],['SANDBOX',2.6],['BEGIN GAME',4]]];
  ROWS.forEach((row,ri)=>{const units=row.reduce((a,k)=>a+k[1],0);let cx=x-units*U/2;const kz=z+.26+ri*.092;
    row.forEach(([id,w,label])=>{const kw=w*U-.008,kx=cx+w*U/2;cx+=w*U;const col=id[0]==='#';
      const m=new THREE.MeshStandardMaterial({color:id==='CR'?0xff9a9a:id==='CG'?0x9aff9a:id==='CB'?0x9ab0ff:0xffffff,roughness:.6,emissive:0x000000});
      const mesh=box(kw,.024,.08,m,kx,y+.362,kz,g);const K={id,label,mesh,mat:m,col,x0:kx-kw/2,x1:kx+kw/2,z0:kz-.04,z1:kz+.04,top:y+.373,by:y+.362,down:0,touch:{left:false,right:false}};
      mesh.userData.K=K;TERM.keys.push(K);TERM.meshes.push(mesh)})});
}
function termLabels(){for(const K of TERM.keys){if(K.col)continue;const[c,g]=mk(128,64);g.fillStyle='#8a8c80';g.fillRect(0,0,128,64);g.fillStyle='#16180f';
  const txt=K.label||K.id;g.font=(txt.length>2?'20px':'34px')+' "Special Elite", monospace';g.textAlign='center';g.textBaseline='middle';
  if(K.id==='BACKSPACE'){g.font='19px "Special Elite", monospace';g.fillText('BACKSPACE',70,34,100);g.strokeStyle='#16180f';g.lineWidth=3;g.beginPath();g.moveTo(16,34);g.lineTo(6,34);g.moveTo(11,28);g.lineTo(5,34);g.lineTo(11,40);g.stroke()}else{if(K.id[0]==='V'){g.fillStyle=myVote===+K.id.slice(1)?'#2e6a3a':'#16180f'}g.fillText(txt,64,34,120)}
  if(K.mat.map)K.mat.map.dispose();K.mat.map=tex(c);K.mat.needsUpdate=true}}
function colLabels(){const v=cRGB(myColor);for(const K of TERM.keys){if(K.id==='CR')K.label='RED '+v[0];if(K.id==='CG')K.label='GREEN '+v[1];if(K.id==='CB')K.label='BLUE '+v[2]}termLabels()}
colLabels();
function termDraw(){
  if(!TERM.c)return;const g=TERM.c.getContext('2d'),W=512,Hh=384;g.fillStyle='#03140a';g.fillRect(0,0,W,Hh);g.textAlign='left';
  let y=36;const line=(s,col)=>{g.fillStyle=col||'#7dff9a';g.fillText(s,18,y,476);y+=27};
  g.font='21px "Special Elite", monospace';line('HUSH · LOBBY TERMINAL','#c2ffd0');y+=6;
  const cur=Math.floor(t*2)%2?'_':' ',sel=m=>TERM.mode===m?'> ':'  ';
  line(sel('code')+'ROOM CODE : '+TERM.codeIn+(TERM.mode==='code'?cur:''));
  line(sel('name')+'NAME      : '+myName+(TERM.mode==='name'?cur:''));
  {const[r,g2,b]=cRGB(myColor),cs=TERM.mode==='color'?['R','G','B'][TERM.ch||0]:'';line(sel('color')+'COLOUR    : R'+r+' G'+g2+' B'+b+(cs?'  (type 0-9 for '+cs+')':''));g.fillStyle=hex6(colHex(myColor));g.fillRect(400,y-45,34,18)}
  line('  MAP VOTE  : '+(myVote<0?'any':MAPS[myVote].short));
  line('  MIC       : '+micState()+(VC.lvl>.045?'  ((( talking )))':''));
  y+=4;g.font='18px "Special Elite", monospace';
  const words=MP.status.split(' ');let ln='';for(const w of words){if((ln+' '+w).length>44){line(ln.trim(),'#e8d27a');ln=''}ln+=' '+w}if(ln.trim())line(ln.trim(),'#e8d27a');
  if(MP.peer){const list=[{name:myName+' (you)',color:myColor},...[...MP.players.values()].map(P=>({name:P.name,color:P.color,ping:P.ping}))];
    line('PLAYERS ('+list.length+'):','#c2ffd0');for(const P of list.slice(0,4)){g.fillStyle=hex6(colHex(P.color));g.fillRect(24,y-15,12,12);line('   '+P.name+(P.ping?'  '+P.ping+' ms':''))}}
  y=Hh-40;line('Alone: the creature hunts you. 2+: you take turns','#58b86e');line('being the creature. Most votes picks the map.','#58b86e');
  for(let yy=0;yy<Hh;yy+=3){g.fillStyle='rgba(0,0,0,.2)';g.fillRect(0,yy,W,1)}
  TERM.tex.needsUpdate=true;boardDraw();
}
// the lobby board: every map with its votes, who is in the room, and whose turn it is to be the creature
const BOARD={c:null,tex:null};
{const[c]=mk(1024,576);BOARD.c=c;BOARD.tex=tex(c);const m=new THREE.Mesh(new THREE.PlaneGeometry(3.2,1.8),new THREE.MeshBasicMaterial({map:BOARD.tex,toneMapped:false}));
 m.position.set(TERM.x+5.3,TERM.y+1.75,TERM.z-.02);G[LOBBY_L].add(m);const fr=box(3.36,1.96,.04,mWood,TERM.x+5.3,TERM.y+1.75,TERM.z-.05,G[LOBBY_L]);fr.userData.dyn=true;m.userData.dyn=true}
function boardDraw(){if(!BOARD.c)return;const g=BOARD.c.getContext('2d'),W=1024,Hh=576;g.fillStyle='#101410';g.fillRect(0,0,W,Hh);
  g.fillStyle='#d8e0c8';g.font='54px "Special Elite", monospace';g.textAlign='center';g.fillText('CHOOSE WHERE IT HUNTS',W/2,72);
  const c=voteTally(),tot=c.reduce((a,b)=>a+b,0);
  MAPS.forEach((M,i)=>{const x=34+(i%4)*242,y=96+(i>>2)*170,w=228,h=158;g.fillStyle=c[i]&&c[i]===Math.max(...c)?'#25331f':'#1a1e1a';g.fillRect(x,y,w,h);g.strokeStyle=myVote===i?'#8fff9a':'#3a4a3a';g.lineWidth=myVote===i?6:2;g.strokeRect(x,y,w,h);
    g.fillStyle='#e8eadf';g.font='32px "Special Elite", monospace';g.fillText(M.short,x+w/2,y+40,w-16);g.font='15px "Special Elite", monospace';g.fillStyle='#a8b09c';
    const words=M.blurb.split(' ');let ln='',yy=y+66,nl=0;for(const wd of words){if((ln+' '+wd).length>27){if(nl<2)g.fillText(ln.trim(),x+w/2,yy);yy+=19;nl++;ln=''}ln+=' '+wd}if(nl<3)g.fillText(ln.trim(),x+w/2,yy);
    g.font='40px "Special Elite", monospace';g.fillStyle='#ffd27a';g.fillText(String(c[i]),x+w/2-22,y+140);g.font='16px "Special Elite", monospace';g.fillStyle='#a8b09c';g.fillText(c[i]===1?'vote':'votes',x+w/2+32,y+136)});
  g.textAlign='left';g.font='26px "Special Elite", monospace';g.fillStyle='#c8d0b8';
  g.fillText(tot?'Most votes wins. A tie is decided at random.':'No votes yet: the map will be picked at random.',40,462);
  const nx=nextCreatureName();g.fillText(nx?'Next creature: '+nx+'   (everyone takes turns)':'Waiting for at least 2 players to begin.',40,500);
  g.fillStyle='#7d8a72';g.font='22px "Special Elite", monospace';g.fillText('Vote with the top row of keys on the terminal. Press BEGIN GAME when ready.',40,546);
  BOARD.tex.needsUpdate=true}
function voteTally(){const c=MAPS.map(()=>0),add=v=>{v=+v;if(v>=0&&v<MAPS.length)c[v]++};add(myVote);for(const P of MP.players.values())add(P.vote);return c}
function pickMap(){const c=voteTally(),mx=Math.max(...c),best=c.map((v,i)=>v===mx?i:-1).filter(i=>i>=0);return best[Math.random()*best.length|0]}
// fair turns for the creature: players keep their join order and the role walks down the list, one step per round
const ROT={list:[],i:0,next:''};
function rotSync(ids){const keep=[];let ni=-1;
  // keep the turn on whoever was next, even when someone before them in the list has left
  ROT.list.forEach((id,k)=>{if(!ids.includes(id))return;if(ni<0&&k>=ROT.i)ni=keep.length;keep.push(id)});if(ni<0)ni=keep.length;
  for(const id of ids)if(!keep.includes(id))keep.push(id);ROT.list=keep;ROT.i=keep.length?ni%keep.length:0}
function nextMonster(ids){rotSync(ids);const mon=ROT.list[ROT.i%ROT.list.length];ROT.i=(ROT.i+1)%ROT.list.length;return mon}
function peekMonster(){if(!MP.host)return ROT.next;const ids=[MP.id,...MP.players.keys()];rotSync(ids);return ROT.list[ROT.i%ROT.list.length]}
function nextCreatureName(){if(!MP.peer||MP.players.size===0)return'';const id=peekMonster();if(!id)return'';if(id===MP.id)return myName+' (you)';const P=MP.players.get(id);return P?P.name:''}
function termClick(){if(!ac)return;if(sfx('click',.5))return;const t0=ac.currentTime,s=src(),f=bq('bandpass',3200,3);s.connect(f);env(f,.12,.001,.03,t0).connect(out(.1));s.start(t0,Math.random(),.05)}
function termPress(K){
  K.down=.14;termClick();const id=K.id,M2=TERM.mode;
  if(id==='CODE'||id==='NAME'||id==='COLOR')TERM.mode=id.toLowerCase();
  else if(id==='BACKSPACE'){if(M2==='code')TERM.codeIn=TERM.codeIn.slice(0,-1);else if(M2==='name'){myName=myName.slice(0,-1);profileChanged()}}
  else if(id==='SPACE'){if(M2==='name'&&myName.length<12){myName+=' ';profileChanged()}}
  else if(id==='CR'||id==='CG'||id==='CB'){TERM.mode='color';TERM.ch=id==='CR'?0:id==='CG'?1:2}
  else if(M2==='color'&&/^[0-9]$/.test(id)){const v=cRGB(myColor);v[TERM.ch||0]=+id;myColor=v[0]*100+v[1]*10+v[2];try{localStorage.setItem('hush-rgb',myColor)}catch(e){}colLabels();if(myRole!=='monster')setApeLook(LA,myColor,'',myCreator,myGold);profileChanged()}
  else if(id==='JOIN'){if(TERM.codeIn.length>=8&&crHash(TERM.codeIn)===CREATOR_H){TERM.codeIn='';unlockCreator();termDraw()}else if(TERM.codeIn.length<3)mpStatus('Room codes need at least 3 letters or numbers.');else if(TERM.codeIn.length>6)mpStatus('Room codes are 3 to 6 letters or numbers.');else mpJoin(TERM.codeIn)}
  else if(id==='LEAVE'){if(MP.peer)mpLeave(false);else mpStatus('You are not in a room.')}
  else if(id==='BEGIN GAME')beginPressed();
  else if(id==='MIC')micToggle();
  else if(id==='SANDBOX')enterSandbox();
  else if(id[0]==='V'&&id.length===2){const v=+id.slice(1);myVote=myVote===v?-1:v;termLabels();profileChanged()}
  else if(M2==='code'){if(TERM.codeIn.length<20)TERM.codeIn+=id}
  else if(M2==='name'||M2==='color'){if(M2==='color')TERM.mode='name';if(myName.length<12){myName+=id;profileChanged()}}
  termDraw();
}
const ray=new THREE.Raycaster(),rv=new THREE.Vector2(0,0);
const LASER={},_lz1=new THREE.Vector3(),_lz2=new THREE.Vector3(),_lzq=new THREE.Quaternion();
{const bg=new THREE.CylinderGeometry(.003,.003,1,6);bg.translate(0,.5,0);for(const k of['left','right']){const beam=new THREE.Mesh(bg,new THREE.MeshBasicMaterial({color:0x8fff9a,transparent:true,opacity:.55,depthWrite:false,toneMapped:false,fog:false}));
  const dot=new THREE.Mesh(new THREE.SphereGeometry(.009,10,8),new THREE.MeshBasicMaterial({color:0xd8ffd8,toneMapped:false,fog:false}));beam.visible=dot.visible=false;beam.frustumCulled=false;scene.add(beam,dot);LASER[k]={beam,dot,was:false}}}
function termFrame(dt){
  for(const K of TERM.keys){if(K.down>0)K.down-=dt;K.mesh.position.y=K.by-(K.down>0?.008:0)}
  const near=levelOf(pos.y)===LOBBY_L&&Math.hypot(pos.x-TERM.x,pos.z-TERM.z-.5)<4;
  TERM.blink-=dt;if(near&&TERM.blink<=0){TERM.blink=.5;termDraw()}
  let aim=null;
  if(near&&!inVR&&running&&!hidden){ray.setFromCamera(rv,camera);const hits=ray.intersectObjects(TERM.meshes,false);if(hits.length&&hits[0].distance<2.6)aim=hits[0].object.userData.K}
  // VR: each hand shoots a pointer at the keyboard when you aim it there; pull the trigger to press the key it's on
  for(const k of['left','right']){const Lz=LASER[k],h=hands[k];let hitK=null;
    if(near&&inVR&&h&&h.grip){h.grip.getWorldPosition(_lz1);h.grip.getWorldQuaternion(_lzq);_lz2.set(0,-.38,-1).normalize().applyQuaternion(_lzq);ray.set(_lz1,_lz2);
      const hits=ray.intersectObjects(TERM.meshes,false);if(hits.length&&hits[0].distance<3){hitK=hits[0].object.userData.K;const d=hits[0].distance;Lz.beam.position.copy(_lz1);Lz.beam.quaternion.setFromUnitVectors(UPV,_lz2);Lz.beam.scale.set(1,d,1);Lz.dot.position.copy(hits[0].point)}}
    Lz.beam.visible=Lz.dot.visible=!!hitK;if(hitK){if(!aim)aim=hitK;const tr=h.trigIn>.72;if(tr&&!Lz.was){termPress(hitK);hapt(k,.6,25)}Lz.was=tr}else Lz.was=h?h.trigIn>.72:false}
  if(aim!==TERM.aim){if(TERM.aim)TERM.aim.mat.emissive.setHex(0);if(aim)aim.mat.emissive.setHex(0x335533);TERM.aim=aim}
}
function termTouch(){
  if(levelOf(pos.y)!==LOBBY_L||Math.hypot(pos.x-TERM.x,pos.z-TERM.z-.5)>2)return;
  for(const k of['left','right']){const R=ARMS[k];if(!R.hand.visible)continue;R.hand.updateMatrixWorld(true);R.tip.getWorldPosition(tipV);
    for(const K of TERM.keys){const inside=tipV.x>K.x0-.006&&tipV.x<K.x1+.006&&tipV.z>K.z0-.006&&tipV.z<K.z1+.006&&tipV.y<K.top+.018&&tipV.y>K.top-.08;
      if(inside&&!K.touch[k]){termPress(K);hapt(k,.45,20)}K.touch[k]=inside}}
}

/* ---------- multiplayer: PeerJS over WebRTC; whoever opens a room code first is its host ---------- */
const MP={peer:null,host:false,id:'',code:'',conns:new Map(),hostConn:null,players:new Map(),status:'Offline. Type a ROOM CODE and press JOIN. A round needs at least 2 players.',noiseT:0};
let game='lobby',myRole='survivor',soloAI=false,roundT=0,monsterId='',overT=0,eliminatedT=0,grabHand=null,grabCD=0,mpSendT=0,mpNoiseT=0;
const ROUND_LEN=300,deadSet=new Set();
(()=>{const sc=document.createElement('script');sc.src='https://unpkg.com/peerjs@1.5.4/dist/peerjs.min.js';sc.async=true;
  sc.onerror=()=>mpStatus('Could not load the network library, so multiplayer is off. Solo still works.');document.head.appendChild(sc)})();
// STUN finds a direct route; the TURN relays carry traffic when strict networks block direct peer-to-peer links.
// For the most reliable games, put your own TURN server (for example a free metered.ca or Cloudflare account) at the top of this list.
const ICE_SERVERS=[
  {urls:['stun:stun.l.google.com:19302','stun:stun1.l.google.com:19302','stun:stun2.l.google.com:19302']},
  {urls:'stun:stun.cloudflare.com:3478'},
  {urls:['turn:openrelay.metered.ca:80','turn:openrelay.metered.ca:443','turn:openrelay.metered.ca:443?transport=tcp'],username:'openrelayproject',credential:'openrelayproject'}];
const PEER_OPTS={debug:0,config:{iceServers:ICE_SERVERS,iceCandidatePoolSize:4}};
const voteOf=v=>{v=Math.floor(+v);return v>=0&&v<MAPS.length?v:-1};
const cleanName=s=>(String(s||'').toUpperCase().replace(/[^A-Z0-9 ]/g,'').trim().slice(0,12))||'APE';
const mpOn=()=>!!(MP.peer&&MP.id&&(MP.host||(MP.hostConn&&MP.hostConn.open)));
function mpStatus(s){MP.status=s;termDraw()}
function mpJoin(code,takeover){
  if(!window.Peer){mpStatus('The network library has not loaded yet. Try again in a moment.');return}
  if(game!=='lobby'&&!takeover){mpStatus('Finish the current round first.');return}
  mpLeave(true);MP.code=code;MP.gen=(MP.gen||0)+1;const gen=MP.gen,hostId='ward9v2-room-'+code;
  mpStatus(takeover?'The host left. Taking over room '+code+'...':'Connecting to room '+code+'...');
  const alive=p=>MP.peer===p&&MP.gen===gen;
  const keepSignal=p=>p.on('disconnected',()=>{if(alive(p))setTimeout(()=>{if(alive(p)&&!p.destroyed)try{p.reconnect()}catch(e){}},1000)});
  const asClient=()=>{const p=new Peer(PEER_OPTS);MP.peer=p;keepSignal(p);let tries=0;p.on('call',c=>{if(alive(p))voiceIncoming(c)});
    const connect=()=>{if(!alive(p))return;const c=p.connect(hostId,{serialization:'json',reliable:true});MP.hostConn=c;let opened=false;
      const to=setTimeout(()=>{if(opened||!alive(p))return;try{c.close()}catch(e){}
        if(++tries<4){mpStatus('Still reaching room '+code+' (attempt '+(tries+1)+' of 4)...');connect()}
        else mpStatus('Could not reach the host of room '+code+'. Their network may block direct links. Press JOIN to retry, or try a new code.')},8000);
      c.on('open',()=>{opened=true;clearTimeout(to);MP.hostSeen=t;mpStatus('Joined room '+code+'.');c.send({t:'hello',name:myName,color:myColor,vote:myVote,hat:myHat,face:myFace,body:myBody,arm:myArm,mon:myMon,cr:myCreator?1:0,gf:myCreator&&myGold?1:0})});
      c.on('data',m=>{if(alive(p))mpRecv(m,c)});
      c.on('close',()=>{if(opened&&alive(p))hostLost()});c.on('error',()=>{})};
    p.on('open',id=>{if(!alive(p))return;MP.id=id;MP.host=false;connect()});
    p.on('error',e=>{if(!alive(p))return;if(e.type==='peer-unavailable'){if(takeover||tries>=1)mpStatus('Room '+code+' is empty. Press JOIN to open it.');else{tries++;setTimeout(()=>{if(alive(p))mpJoin(code,true)},400+Math.random()*900)}}
      else if(e.type==='network'||e.type==='server-error'||e.type==='socket-error'||e.type==='socket-closed')mpStatus('Lost the matchmaking server. Reconnecting...');
      else mpStatus('Network error: '+e.type)})};
  const p=new Peer(hostId,PEER_OPTS);MP.peer=p;keepSignal(p);
  p.on('open',id=>{if(!alive(p))return;MP.host=true;MP.id=id;mpStatus('Room '+code+' is open and you are the host. Friends join with the same code.');mpRoster()});
  p.on('call',c=>{if(alive(p))voiceIncoming(c)});
  p.on('connection',c=>{c.on('open',()=>{if(!alive(p))return;MP.conns.set(c.peer,c);if(game==='play')c.send({t:'late',map:curMap})});
    c.on('data',m=>{if(alive(p))mpRecv(m,c)});c.on('close',()=>{if(alive(p))mpDrop(c.peer)});c.on('error',()=>{if(alive(p))mpDrop(c.peer)})});
  p.on('error',e=>{if(!alive(p))return;if(e.type==='unavailable-id'){try{p.destroy()}catch(x){}asClient()}
    else if(e.type==='network'||e.type==='server-error'||e.type==='socket-error'||e.type==='socket-closed')mpStatus('Lost the matchmaking server. Reconnecting...');
    else mpStatus('Network error: '+e.type)});
}
function hostLost(){const code=MP.code;mpLeave(true);mpStatus('The host left. Taking over room '+code+'...');setTimeout(()=>{if(!MP.peer)mpJoin(code,true)},300+Math.random()*1500)}
function mpLeave(quiet){
  vcCloseAll();
  if(MP.peer){try{MP.peer.destroy()}catch(e){}}
  MP.gen=(MP.gen||0)+1;MP.peer=null;MP.host=false;MP.id='';MP.hostConn=null;MP.conns.clear();
  for(const P of MP.players.values())removeAvatar(P);MP.players.clear();
  if(game!=='lobby'&&!soloAI)toLobby();
  if(!quiet)mpStatus('You left the room. Offline.');else termDraw();
}
function mpBroadcast(m,except){for(const c of MP.conns.values())if(c.open&&c.peer!==except)try{c.send(m)}catch(e){}}
function mpSend(m){if(!mpOn())return;m.from=MP.id;if(MP.host)mpBroadcast(m);else try{MP.hostConn.send(m)}catch(e){}}
function mpRoster(){if(!MP.host)return;vcCallAll();mpBroadcast({t:'roster',next:peekMonster(),list:[{id:MP.id,name:myName,color:myColor,vote:myVote,hat:myHat,face:myFace,body:myBody,arm:myArm,mon:myMon,cr:myCreator?1:0,gf:myCreator&&myGold?1:0},...[...MP.players.values()].map(P=>({id:P.id,name:P.name,color:P.color,vote:P.vote,hat:P.hat,face:P.face,body:P.body|0,arm:P.arm|0,mon:P.mon,cr:P.cr?1:0,gf:P.gold?1:0}))]});termDraw()}
function mpDrop(id){if(!MP.conns.has(id)&&!MP.players.has(id))return;if(HOLD.v===id){HOLD.v=null;HOLD.pull=null}vcHang(id);MP.conns.delete(id);const P=MP.players.get(id);if(P){removeAvatar(P);MP.players.delete(id)}
  mpBroadcast({t:'bye',id});mpRoster();hostCheck()}
function profileChanged(){try{if(myName.trim())localStorage.setItem('hush-name',myName)}catch(e){}if(MP.host)mpRoster();else if(mpOn())mpSend({t:'prof',name:myName,color:myColor,vote:myVote,hat:myHat,face:myFace,body:myBody,arm:myArm,mon:myMon,cr:myCreator?1:0,gf:myCreator&&myGold?1:0});termDraw()}
function mpRecv(m,c){
  if(!m||typeof m!=='object')return;
  if(!MP.host)MP.hostSeen=t;
  if(MP.host){m.from=c.peer;{const Q=MP.players.get(c.peer);if(Q)Q.seen=t}
    if(m.t==='pong'){const Q=MP.players.get(c.peer);if(Q)Q.ping=Math.max(0,Math.round(performance.now()-m.ts));return}
    if(m.t==='hello'||m.t==='prof'){const P=getPlayer(c.peer);P.seen=t;P.name=cleanName(m.name);P.color=Math.max(0,Math.min(999,m.color|0));P.vote=voteOf(m.vote);P.hat=cosOf(m.hat,HATS);P.face=cosOf(m.face,FACES);P.body=cosOf(m.body,BODIES);P.arm=cosOf(m.arm,ARMSC);P.mon=Math.max(0,Math.min(3,m.mon|0));P.cr=!!m.cr;P.gold=!!m.gf;setApeLook(P.ape,P.color,P.name,P.cr,P.gold);mpRoster();return}
    if(m.t==='begin'){if(game==='lobby')hostStart();return}
    mpBroadcast(m,c.peer);
  }
  handle(m);
}
function handle(m){
  switch(m.t){
    case 'chess':case 'aw':case 'awe':case 'farm':labMsg(m);break;
    case 'roster':{const ids=new Set();for(const r of m.list||[]){if(r.id===MP.id)continue;ids.add(r.id);const P=getPlayer(r.id);P.name=cleanName(r.name);P.color=Math.max(0,Math.min(999,r.color|0));P.vote=voteOf(r.vote);P.hat=cosOf(r.hat,HATS);P.face=cosOf(r.face,FACES);P.body=cosOf(r.body,BODIES);P.arm=cosOf(r.arm,ARMSC);P.mon=Math.max(0,Math.min(3,r.mon|0));P.cr=!!r.cr;P.gold=!!r.gf;setApeLook(P.ape,P.color,P.name,P.cr,P.gold)}ROT.next=m.next||'';
      for(const[id,P]of MP.players)if(!ids.has(id)){vcHang(id);removeAvatar(P);MP.players.delete(id)}vcCallAll();termDraw();break}
    case 'ping':if(MP.hostConn&&MP.hostConn.open)try{MP.hostConn.send({t:'pong',ts:m.ts})}catch(e){}if(m.pings){for(const id in m.pings){const Q=MP.players.get(id);if(Q)Q.ping=m.pings[id]}MP.myPing=m.pings[MP.id]}break;
    case 'bye':{vcHang(m.id);const P=MP.players.get(m.id);if(P){removeAvatar(P);MP.players.delete(m.id)}termDraw();break}
    case 'st':{if(!m.from||m.from===MP.id)break;const P=getPlayer(m.from);P.st=m;break}
    case 'start':if(Array.isArray(m.rot)){ROT.list=m.rot.map(String);ROT.i=m.rotI|0}startRound(m.monster,m.dur||ROUND_LEN,m.spawns,m.map,m.kind);break;
    case 'late':{game='play';soloAI=false;myRole='ghost';curMap=voteOf(m.map)<0?0:voteOf(m.map);const sp=randomSpawn();teleport(sp,sp.yaw);showFloor('A round is already running on '+MAPS[curMap].short+'. You are watching as a ghost.');break}
    case 'noise':{const P=MP.players.get(m.from);if(P)P.lastNoise=t;if(myRole==='monster'&&game==='play')ring(m.x,m.y,m.z,m.r);break}
    case 'grab':eliminate(m.victim,false);break;
    case 'poop':{if(m.from===MP.id||!Array.isArray(m.p)||!Array.isArray(m.v))break;const P=MP.players.get(m.from);if(!P||!P.cr)break;poopThrow(new THREE.Vector3(+m.p[0],+m.p[1],+m.p[2]),new THREE.Vector3(+m.v[0],+m.v[1],+m.v[2]),false);break}
    case 'pkill':{if(m.from===MP.id||!Array.isArray(m.p))break;const P=MP.players.get(m.from);if(!P||!P.cr)break;for(let i=POOP.list.length-1;i>=0;i--)if(!POOP.list[i].own){scene.remove(POOP.list[i].o);POOP.list.splice(i,1);break}
      poopKill(String(m.victim),new THREE.Vector3(+m.p[0],+m.p[1],+m.p[2]));break}
    case 'pboom':{if(m.from===MP.id||!Array.isArray(m.p))break;const P=MP.players.get(m.from);if(!P||!P.cr)break;for(let i=POOP.list.length-1;i>=0;i--)if(!POOP.list[i].own){scene.remove(POOP.list[i].o);POOP.list.splice(i,1);break}
      poopBoom(String(m.id),new THREE.Vector3(+m.p[0],+m.p[1],+m.p[2]));break}
    case 'hold':if(m.from===monsterId){holdStart(m.victim,m.hk);if(m.victim===MP.id)LASSOED=null}break;
    case 'lcatch':if(m.from===monsterId&&m.victim===MP.id&&myRole!=='ghost'){LASSOED={t:0};scream();showFloor('The lasso caught you! It is dragging you in.')}break;
    case 'drop':if(m.from===monsterId&&HOLD.v===m.victim)holdEnd();break;
    case 'pull':if(m.from===monsterId&&HOLD.v===m.victim)HOLD.pull=m.part?{part:String(m.part),d0:0}:null;break;
    case 'part':if(m.from===monsterId){ripNow(m.victim,String(m.part),m.fk);if(!m.fk){const A=holdApe(m.victim);if(A)setTimeout(()=>dropCorpse(A),150)}}break;
    case 'slash':if(m.from===monsterId&&Array.isArray(m.n)&&Array.isArray(m.p)){slashApe(holdApe(m.victim),m.n.map(Number),m.p.map(Number));killHeld(m.victim)}break;
    case 'shot':if(m.from===monsterId&&Array.isArray(m.a)&&Array.isArray(m.b)){const A=holdApe(m.victim),pt=m.part==='head'?'head':'torso';shotApe(A,pt,m.a.map(Number),m.b.map(Number));killHeld(m.victim);if(A)setTimeout(()=>dropCorpse(A),120)}break;
    case 'burn':if(m.from===monsterId){const A=holdApe(m.victim);burnApe(A);killHeld(m.victim);if(A)setTimeout(()=>dropCorpse(A),900)}break;
    case 'rip':{const s=spots[m.i];if(s&&s.ripT<0){s.ripT=0;ripSound();if(hidden===s)hidden=null}break}
    case 'end':endRound(m.win);break;
    case 'lobby':if(game!=='lobby')toLobby();break;
  }
}
function getPlayer(id){let P=MP.players.get(id);if(!P){P={id,name:'APE',color:0,vote:-1,st:null,ape:buildApe(true,0),hp:new THREE.Vector3(),yaw:0,init:false,lastNoise:-99,
  hand:{left:{p:new THREE.Vector3(),q:new THREE.Quaternion(),tq:new THREE.Quaternion(),has:false,trig:0,grp:0,thumb:0},right:{p:new THREE.Vector3(),q:new THREE.Quaternion(),tq:new THREE.Quaternion(),has:false,trig:0,grp:0,thumb:0}}};
  P.ape.g.visible=false;MP.players.set(id,P)}return P}
function removeAvatar(P){untear(P.ape);scene.remove(P.ape.g)}
function remoteHand(P,k,arr,kk){const H=P.hand[k];if(!arr||arr.length<7){H.has=false;return null}tB.set(arr[0],arr[1],arr[2]);H.tq.set(arr[3],arr[4],arr[5],arr[6]);
  if(!H.has){H.p.copy(tB);H.q.copy(H.tq);H.has=true}else{H.p.lerp(tB,kk);H.q.slerp(H.tq,kk)}
  const f=P.st.f||[],o=k==='left'?0:3;H.trig=+f[o]||0;H.grp=+f[o+1]||0;H.thumb=+f[o+2]||0;return H}
function updateRemotes(dt){
  const k=Math.min(1,dt*12);
  for(const P of MP.players.values()){const A=P.ape;if(A.tear){updateTear(A,dt);continue}
    if(A.corpse)continue;
    if(HOLD.v===P.id&&P.init){wearCos(A,P.hat|0,P.face|0,P.body|0,P.arm|0);spinCos(A,dt);poseHeld(A,dt);A.g.visible=true;if(A.tag)A.tag.visible=false;continue}
    const s=P.st;if(!s||!s.h){A.g.visible=false;continue}
    tA.set(+s.h[0],+s.h[1],+s.h[2]);if(!P.init||P.hp.distanceTo(tA)>5){P.hp.copy(tA);P.yaw=+s.y||0;P.init=true}else P.hp.lerp(tA,k);
    let dy=(+s.y||0)-P.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));P.yaw+=dy*k;
    const HL=remoteHand(P,'left',s.L,k),HR=remoteHand(P,'right',s.R,k);
    const isMon=game==='play'&&!soloAI&&P.id===monsterId;
    let vis=!s.dead&&s.hid<0&&!isMon&&!deadSet.has(P.id);
    P.pt=(P.pt||0)+((+s.pt||0)-(P.pt||0))*k;A.pitch=P.pt;wearCos(A,P.hat|0,P.face|0,P.body|0,P.arm|0);spinCos(A,dt);poseApe(A,P.hp,P.yaw,dt,HL,HR,true);A.g.visible=vis;if(A.tag)A.tag.visible=vis&&myRole!=='monster';
  }
}
function mpTick(){
  const r3=v=>Math.round(v*1000)/1000,s={t:'st',y:r3(yaw),pt:Math.round(lookPitch()*100)/100,hid:hidden?spots.indexOf(hidden):-1,dead:myRole==='ghost'};if(myRole==='monster'){if(flaming)s.fl=1;if(shotN)s.sh=shotN;if(monKind===4&&LAS.ph!=='idle')s.ls=[r3(LAS.p.x),r3(LAS.p.y),r3(LAS.p.z),LAS.ph==='pull'?1:0]}
  if(inVR){camera.getWorldPosition(hw);s.h=[r3(hw.x),r3(hw.y),r3(hw.z)];const f=[];
    for(const k of['left','right']){const H=localHand(k);if(H){s[k==='left'?'L':'R']=[r3(H.p.x),r3(H.p.y),r3(H.p.z),r3(H.q.x),r3(H.q.y),r3(H.q.z),r3(H.q.w)];f.push(r3(H.trig),r3(H.grp),H.thumb)}else f.push(0,0,0)}s.f=f}
  else s.h=[r3(pos.x),r3(pos.y+restH()),r3(pos.z)];
  mpSend(s);
}
const shW={left:new THREE.Vector3(),right:new THREE.Vector3()},rmR=new THREE.Vector3(),_fw1=new THREE.Vector3(),_fw2=new THREE.Vector3();
function driveRemoteMonster(dt){
  const P=MP.players.get(monsterId);for(const k in RBK)RBK[k].g.visible=false;if(!P||!P.init||monKind!==4)drawRope(ROPE2,LOOPM[1],_fw1,_fw1,false);if(!P||!P.init){M.g.visible=false;RM.g.visible=false;return}
  {M.g.visible=false;RM.g.visible=false;const B=RBK[monKind],kk=Math.min(1,dt*12),s=P.st||{};B.g.visible=true;
    poseApe(B,P.hp,P.yaw,dt,remoteHand(P,'left',s.L,kk),remoteHand(P,'right',s.R,kk),true);
    if(monKind===3&&s.fl){B.gun.muzzle.getWorldPosition(_fw1);_fw2.set(0,1,0).applyQuaternion(B.arms.right.hand.quaternion);flameFrom(_fw1,_fw2,dt)}
    if(monKind===2&&s.sh&&s.sh!==P.lastShot){P.lastShot=s.sh;B.gun.muzzle.getWorldPosition(_fw1);muzzleFlash(_fw1)}
    if(monKind===4){const on=Array.isArray(s.ls);if(on){B.gun.muzzle.getWorldPosition(_fw1);_fw2.set(+s.ls[0],+s.ls[1],+s.ls[2]);P.lsv=P.lsv||new THREE.Vector3().copy(_fw2);P.lsv.lerp(_fw2,Math.min(1,dt*14));drawRope(ROPE2,LOOPM[1],_fw1,P.lsv,true,_fw2.clone().sub(_fw1),!!s.ls[3])}else{P.lsv=null;drawRope(ROPE2,LOOPM[1],_fw1,_fw1,false)}B.gun.loop.visible=!on}
    return}
  if(!M.g.visible||Math.hypot(P.hp.x-M.x,P.hp.z-M.z)>6){M.x=P.hp.x;M.z=P.hp.z;M.y=P.hp.y-MON.REST}M.g.visible=true;
  const k=Math.min(1,dt*10),ox=M.x,oz=M.z;M.x+=(P.hp.x-M.x)*k;M.z+=(P.hp.z-M.z)*k;M.y+=(P.hp.y-MON.REST-M.y)*k;
  let dy=P.yaw+Math.PI-M.h;dy=Math.atan2(Math.sin(dy),Math.cos(dy));M.h+=dy*k;M.state='chase';M.lift=0;
  animMonster(dt,Math.min(6,Math.hypot(M.x-ox,M.z-oz)/Math.max(dt,1e-3)));
  const tracked=P.hand.left.has||P.hand.right.has;
  for(const A of M.arms)A.sh.visible=!tracked;RM.g.visible=tracked;
  if(tracked){M.g.updateMatrixWorld(true);for(const A of M.arms)A.sh.getWorldPosition(shW[A.s>0?'right':'left']);
    rmR.subVectors(shW.right,shW.left);rmR.y=0;rmR.normalize();
    for(const kk of['left','right']){const R=RM.arms[kk],H=P.hand[kk];const on=H.has;R.chain.mesh.visible=R.hand.visible=on;if(on)poseArm(RM,R,shW[kk],H,dt,rmR.x,rmR.z)}}
}
/* ---------- voice chat: every player calls every other player directly; voices come from where they stand ---------- */
const VC={mic:null,micSrc:null,micGain:null,out:null,muted:false,calls:new Map(),nodes:new Map(),an:null,buf:new Float32Array(512),lvl:0,talkT:0,growl:null};
function vcEnsure(){if(!ac)initAudio();if(!ac||VC.out)return;VC.out=ac.createMediaStreamDestination();VC.micGain=ac.createGain();VC.micGain.gain.value=0;VC.micGain.connect(VC.out);
  VC.an=ac.createAnalyser();VC.an.fftSize=512;const n=256,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i/n*2-1;c[i]=Math.tanh(x*4)*.8}VC.growl=c}
async function micToggle(){
  vcEnsure();if(!VC.out){mpStatus('Sound has not started yet. Press a key or button first.');return}
  if(!VC.mic){if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia){mpStatus('This browser has no microphone access here. Voice chat needs the self-hosted HTTPS copy.');return}
    try{VC.mic=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true,autoGainControl:true}})}
    catch(e){mpStatus('Microphone blocked ('+(e.name||'denied')+'). Allow the mic for this site, or use the self-hosted HTTPS copy.');micUI();return}
    VC.micSrc=ac.createMediaStreamSource(VC.mic);VC.micSrc.connect(VC.micGain);VC.micSrc.connect(VC.an);VC.muted=false}
  else VC.muted=!VC.muted;
  VC.micGain.gain.setTargetAtTime(VC.muted?0:1,ac.currentTime,.02);
  mpStatus(VC.muted?'Microphone muted.':'Microphone on. Players near you can hear you, and so can the creature.');micUI();vcCallAll();
}
function micState(){return!VC.mic?'off':VC.muted?'muted':'on'}
function micUI(){const b=document.getElementById('mic');if(b)b.textContent=VC.mic?(VC.muted?'Microphone: muted':'Microphone: on'):'Enable microphone';termDraw()}
function vcCallAll(){vcEnsure();if(!MP.peer||!MP.id||!VC.out)return;for(const id of MP.players.keys())if(!VC.calls.has(id)&&MP.id<id){try{const c=MP.peer.call(id,VC.out.stream);if(c)vcWire(id,c)}catch(e){}}}
function voiceIncoming(c){vcEnsure();if(!VC.out)return;const old=VC.calls.get(c.peer);if(old&&old!==c)try{old.close()}catch(e){}try{c.answer(VC.out.stream);vcWire(c.peer,c)}catch(e){}}
function vcWire(id,c){VC.calls.set(id,c);c.on('stream',rs=>vcAttach(id,rs));c.on('close',()=>{if(VC.calls.get(id)===c){VC.calls.delete(id);vcDetach(id)}});c.on('error',()=>{if(VC.calls.get(id)===c){VC.calls.delete(id);vcDetach(id)}})}
function vcAttach(id,rs){
  vcDetach(id);const el=new Audio();el.srcObject=rs;el.muted=true;el.play().catch(()=>{});
  const src=ac.createMediaStreamSource(rs),ws=ac.createWaveShaper(),lp=bq('lowpass',7000,.7),g=ac.createGain(),pan=ac.createPanner(),an=ac.createAnalyser();
  pan.panningModel='HRTF';pan.distanceModel='inverse';pan.refDistance=1.2;pan.rolloffFactor=1.3;pan.maxDistance=40;an.fftSize=256;g.gain.value=1.7;
  src.connect(ws);ws.connect(lp);lp.connect(g);g.connect(pan);pan.connect(master);src.connect(an);
  VC.nodes.set(id,{el,src,ws,lp,g,pan,an,buf:new Float32Array(256),lvl:0,mon:false});
}
function vcDetach(id){const n=VC.nodes.get(id);if(!n)return;try{n.src.disconnect();n.pan.disconnect();n.el.pause();n.el.srcObject=null}catch(e){}VC.nodes.delete(id)}
function vcHang(id){const c=VC.calls.get(id);if(c)try{c.close()}catch(e){}VC.calls.delete(id);vcDetach(id)}
function vcCloseAll(){for(const id of[...VC.calls.keys()])vcHang(id);for(const id of[...VC.nodes.keys()])vcDetach(id)}
const rms=(an,buf)=>{an.getFloatTimeDomainData(buf);let s=0;for(let i=0;i<buf.length;i++)s+=buf[i]*buf[i];return Math.sqrt(s/buf.length)};
const vcHead=new THREE.Vector3();
function vcFrame(dt){
  if(VC.an&&VC.mic&&!VC.muted){VC.lvl+=(rms(VC.an,VC.buf)-VC.lvl)*Math.min(1,dt*12);
    // talking out loud is noise: the creature can hear survivors who chat
    VC.talkT-=dt;if(VC.lvl>.045&&VC.talkT<=0&&game==='play'&&!soloAI&&myRole==='survivor'&&mpOn()){VC.talkT=.5;mpSend({t:'noise',x:+pos.x.toFixed(2),y:+pos.y.toFixed(2),z:+pos.z.toFixed(2),r:7})}}
  else VC.lvl=0;
  for(const[id,n]of VC.nodes){const P=MP.players.get(id);if(!P){vcDetach(id);continue}
    n.lvl+=(rms(n.an,n.buf)-n.lvl)*Math.min(1,dt*12);if(P.ape)P.ape.talkLvl=n.lvl;
    const mon=game==='play'&&!soloAI&&id===monsterId;
    if(mon!==n.mon){n.mon=mon;n.ws.curve=mon?VC.growl:null;n.lp.frequency.value=mon?1400:7000}
    if(mon&&M.g.visible)M.head.getWorldPosition(vcHead);else vcHead.copy(P.hp);setP(n.pan,vcHead.x,vcHead.y,vcHead.z);
    const ghost=P.st&&P.st.dead&&myRole!=='ghost'&&game==='play';n.g.gain.setTargetAtTime(ghost?0:1.7,ac.currentTime,.05);
    if(P.ape.mouth)P.ape.mouth.scale.y=.012+Math.min(.06,n.lvl*.9);
    if(mon){M.mouth.scale.x=.078*(1+Math.min(.6,n.lvl*6))}}
}

/* the creature's own arms and chest, for the creature player (MA) and for everyone watching them (RM) */
function buildMonApe(){
  const A={g:new THREE.Group(),fur:mSkin,tear:null,bodyYaw:0,head:null,tag:null,mon:true,la:.62,lb:.66,sw:.34,sd:.3,td:.62};scene.add(A.g);
  const torso=new THREE.Group();A.g.add(torso);A.torso=torso;
  sph(.46,.36,.36,mSkin,0,-.05,.05,torso);for(const s of[-1,1])sph(.25,.22,.25,mSkin,s*.3,.22,0,torso);sph(.12,.1,.06,mBlood,.12,.05,-.3,torso);
  A.arms={right:buildArm(A,1,true),left:buildArm(A,-1,true)};A.g.visible=false;return A;
}
const MA=buildMonApe(),RM=buildMonApe();RM.torso.visible=false;

/* ---------- the four monsters ---------- */
const MONSTERS=[{name:'THE HOLLOW',desc:'Blind and fast. Picks survivors up and tears them apart by hand.'},
  {name:'SLICE',desc:'Swords for arms and one through its skull. Cuts exactly where you swing.'},
  {name:'ARSENAL',desc:'Fused with guns. Every bullet punches straight through.'},
  {name:'PYROMANIAC',desc:'Burn-scarred, mask melted into its face. Hold to burn them down.'},
  {name:'LASSO',desc:'Eyeless, grown through with rope, a bloody noose round its neck. Throws a lasso and drags you in.'}];
let monKind=0,myMon=0;try{myMon=Math.max(0,Math.min(4,localStorage.getItem('hush-mon')|0))}catch(e){}
// textures: matted bloody fur and burn scars
const bloodFurT=(()=>{const r=rng(301),[c,g]=mk(512,512);if(furT.image)g.drawImage(furT.image,0,0,512,512);else{g.fillStyle='#888';g.fillRect(0,0,512,512)}
  for(let i=0;i<26;i++)stain(g,r()*512,r()*512,15+r()*70,'rgba(90,4,2,',.55+r()*.35);
  for(let i=0;i<40;i++){const x=r()*512,y=r()*512,l=40+r()*160,gr=g.createLinearGradient(0,y,0,y+l);gr.addColorStop(0,'rgba(80,3,2,.75)');gr.addColorStop(1,'rgba(80,3,2,0)');g.fillStyle=gr;g.fillRect(x,y,2+r()*4,l)}return tex(c,2,2)})();
const burnT=(()=>{const r=rng(303),[c,g]=mk(512,512);g.fillStyle='#6a3428';g.fillRect(0,0,512,512);
  for(let i=0;i<70;i++)stain(g,r()*512,r()*512,10+r()*60,r()<.4?'rgba(12,6,4,':r()<.6?'rgba(170,70,60,':'rgba(220,140,120,',.35+r()*.5);
  g.strokeStyle='rgba(240,170,150,.35)';for(let i=0;i<50;i++){let x=r()*512,y=r()*512;g.lineWidth=2+r()*4;g.beginPath();g.moveTo(x,y);for(let j=0;j<6;j++){x+=(r()-.5)*50;y+=(r()-.5)*50;g.lineTo(x,y)}g.stroke()}
  speck(g,r,12000,0,0,512,512,v=>v<.5?`rgba(0,0,0,${v*.5})`:`rgba(255,200,170,${(v-.5)*.25})`,2);return tex(c,2,2)})();
const bladeT=(()=>{const r=rng(305),[c,g]=mk(64,256),gr=g.createLinearGradient(0,0,64,0);gr.addColorStop(0,'#5a6066');gr.addColorStop(.5,'#d8dde2');gr.addColorStop(1,'#5a6066');g.fillStyle=gr;g.fillRect(0,0,64,256);
  for(let i=0;i<18;i++)stain(g,r()*64,180+r()*76,6+r()*18,'rgba(110,4,2,',.7);for(let i=0;i<12;i++){g.fillStyle='rgba(110,4,2,.6)';g.fillRect(r()*64,r()*200,1+r()*3,10+r()*40)}
  g.strokeStyle='rgba(0,0,0,.25)';for(let i=0;i<30;i++){const y=r()*256;g.beginPath();g.moveTo(r()*64,y);g.lineTo(r()*64,y+r()*8);g.stroke()}return tex(c)})();
const mBladeM=new THREE.MeshStandardMaterial({map:bladeT,metalness:.85,roughness:.3}),mGunM=M_(0x2a2c2e,.42,.85),mGunR=M_(0x4a3a2a,.6,.6),mBrassC=M_(0xb08a3a,.35,.9),mLensR=M_(0x300000,.1,.2,{emissive:0xff2010,emissiveIntensity:1.4}),
  mGoggle=M_(0x301a06,.1,.2,{emissive:0xff7a20,emissiveIntensity:.6,transparent:true,opacity:.85}),mPilot=new THREE.MeshBasicMaterial({color:0x6ab0ff,transparent:true,opacity:.85,blending:THREE.AdditiveBlending,depthWrite:false}),mRubber=M_(0x1e211c,.75,.1);
const mkMats=(fur,skin,mask)=>{const raw=mRaw,b=mBone,a=[fur,skin,raw,b,mask||mRubber,mDark],sk=a.map(m=>{const c=m.clone();c.skinning=true;return c});const cl=(()=>{const c=mClaw.clone();c.skinning=true;return c})();return{a,sk,claw:[sk[0],sk[1],cl,sk[5],sk[4]]}};
// pencil-shaded paint projected flat onto a model from the front (object space x,y): the sketch's shading and blood
function paintMat(c,x0,x1,y0,y1,skin){const pt=tex(c);pt.wrapS=pt.wrapT=THREE.ClampToEdgeWrapping;const m=new THREE.MeshStandardMaterial({map:pt,roughness:.92,bumpMap:furT,bumpScale:.015});m.skinning=!!skin;
  m.onBeforeCompile=sh=>{sh.vertexShader='varying vec3 vOP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOP=position;');
    sh.fragmentShader='varying vec3 vOP;\n'+sh.fragmentShader.replace('#include <map_fragment>',`vec4 texelColor=texture2D(map,vec2((vOP.x-(${x0.toFixed(3)}))/${(x1-x0).toFixed(3)},(vOP.y-(${y0.toFixed(3)}))/${(y1-y0).toFixed(3)}));texelColor=mapTexelToLinear(texelColor);diffuseColor*=texelColor;`)};
  m.customProgramCacheKey=()=>'paint'+x0+x1+y0+y1+(skin?'s':'');return m}
// pale paper-white skin with soft pencil hatching; red pencil where (wx,wy,wr) blobs say, more where 'grad' says
function pencilCanvas(x0,x1,y0,y1,reds,grad){const W=512,[c,g]=mk(W,W),r=rng(77),X=x=>(x-x0)/(x1-x0)*W,Y=y=>(y1-y)/(y1-y0)*W;g.fillStyle='#e8e4dc';g.fillRect(0,0,W,W);
  for(let i=0;i<5000;i++){const x=r()*W,y=r()*W,l=6+r()*14;g.strokeStyle=`rgba(110,106,100,${.04+r()*.08})`;g.lineWidth=.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+l*.5,y-l);g.stroke()}
  for(let i=0;i<60;i++)stain(g,r()*W,r()*W,10+r()*40,'rgba(150,146,140,',.12);
  const red=(px,py,rad,a)=>{for(let i=0;i<rad*9;i++){const an=r()*6.28,d=Math.sqrt(r())*rad,x=px+Math.cos(an)*d,y=py+Math.sin(an)*d,l=4+r()*10;g.strokeStyle=`rgba(${190+r()*40|0},${40+r()*40|0},${40+r()*30|0},${a*(1-d/rad)*(.5+r()*.5)})`;g.lineWidth=1.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+l*.4,y-l);g.stroke()}};
  for(const[wx,wy,wr,a]of reds)red(X(wx),Y(wy),wr/(x1-x0)*W,a);
  if(grad)for(let py=0;py<W;py+=3){const y=y1-py/W*(y1-y0),k=grad(y);if(k<=0)continue;for(let i=0;i<k*18;i++)red(r()*W,py,12,.5*k)}
  return c}
const HOL={
  head:pencilCanvas(-.22,.22,-.32,.32,[[.12,0,.06,.55],[.09,-.07,.05,.45],[-.04,-.16,.06,.55],[.07,-.2,.04,.4],[-.11,-.02,.04,.35]]),
  body:pencilCanvas(-.6,.6,-.82,.62,[[.0,-.25,.25,.5],[.15,-.35,.15,.45],[-.12,-.45,.14,.5]],y=>y<.0?Math.min(1,-y*1.6):0),
  arm:pencilCanvas(-.25,.25,0,2.2,[],y=>y>1.05?Math.min(1,(y-1.05)*1.6):0)};
const MKH=(()=>{const pb=paintMat(HOL.body,-.6,.6,-.82,.62),ph=paintMat(HOL.head,-.22,.22,-.32,.32),pa=paintMat(HOL.arm,-.25,.25,0,2.2,true),sk=m=>{const c=m.clone();c.skinning=true;return c},dk=sk(mDark);
  return{a:[pb,pb,mRaw,mBone,pb,mDark],h:[ph,ph,mRaw,mBone,ph,mDark],sk:[pa,pa,sk(mRaw),sk(mBone),pa,dk],claw:[pa,pa,sk(mClaw),dk,pa],neckM:paintMat(HOL.body,-.6,.6,-.82,.62,true)}})();
const MK={0:MKH,1:mkMats(M_(0x4a3830,.95,0,{map:bloodFurT,bumpMap:furT,bumpScale:.04}),M_(0x8a6458,.6)),
          2:mkMats(M_(0x3c3a32,.95,0,{map:bloodFurT,bumpMap:furT,bumpScale:.04}),M_(0x7a6656,.6)),
          3:mkMats(M_(0x5a2a1e,.85,0,{map:burnT}),M_(0xa06050,.5,0,{map:burnT,bumpMap:burnT,bumpScale:.02})),
          4:mkMats(M_(0x3a3028,.95,0,{map:bloodFurT,bumpMap:furT,bumpScale:.04}),M_(0x8a6a5e,.6),mRope)};
// a rope tube along points (in parent space)
function ropeTube(pts,r,mat,parent){const c=new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(...p))),m=new THREE.Mesh(new THREE.TubeGeometry(c,Math.max(8,pts.length*6),r,8,false),mat);
  const uv=m.geometry.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*c.getLength()*3,uv.getY(i));parent.add(m);return m}
// the hangman's noose round Lasso's neck: a tight loop, a coiled knot behind the ear, the cut end hanging down the back, all soaked
function noose(torso){const g=new THREE.Group();g.position.set(0,.43,.02);torso.add(g);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.215,.042,10,36),mRopeB);ring.rotation.x=Math.PI/2+.15;g.add(ring);
  for(let i=0;i<7;i++){const k=new THREE.Mesh(new THREE.TorusGeometry(.058,.03,8,18),mRopeB);k.rotation.x=Math.PI/2;k.position.set(.15,.1-i*.045,.17);g.add(k)}
  ropeTube([[.15,.12,.17],[.16,.24,.2],[.1,.3,.24],[.02,.2,.28],[-.02,-.1,.3],[.03,-.4,.33],[.06,-.62,.3]],.03,mRopeB,g);
  for(let i=0;i<5;i++){const a=i/5*6.28;ropeTube([[Math.cos(a)*.21,0,Math.sin(a)*.21],[Math.cos(a)*.24,-.08,Math.sin(a)*.24],[Math.cos(a)*.25,-.16-Math.random()*.1,Math.sin(a)*.25]],.007,mRopeB,g)}
  return g}
// Lasso's right hand: a coil of rope, the loop hanging ready to throw
function lassoHand(){const g=new THREE.Group();for(let i=0;i<5;i++){const t2=new THREE.Mesh(new THREE.TorusGeometry(.11+i*.008,.022,8,24),mRope);t2.position.y=.05+i*.03;t2.rotation.x=Math.PI/2+(i-2)*.06;g.add(t2)}
  const loop=new THREE.Mesh(new THREE.TorusGeometry(.3,.024,8,32),mRope);loop.position.set(0,.18,-.32);loop.rotation.x=.35;g.add(loop);g.loop=loop;
  ropeTube([[0,.18,0],[0,.24,-.05],[0,.2,-.1]],.022,mRope,g);g.muzzle=anchor2(g,0,.18,-.05);return g}
// a big bloodshot eye: veined white, a sick yellow iris and a pinprick pupil, looking straight ahead
const eyeT=(()=>{const r=rng(311),[c,g]=mk(256,128);g.fillStyle='#e8dccc';g.fillRect(0,0,256,128);g.strokeStyle='rgba(170,20,15,.75)';
  for(let i=0;i<40;i++){let x=r()<.5?0:256,y=r()*128;g.lineWidth=.6+r()*1.6;g.beginPath();g.moveTo(x,y);for(let j=0;j<8;j++){x+=(x<128?1:-1)*(8+r()*14);y+=(r()-.5)*14;g.lineTo(x,y)}g.stroke()}
  stain(g,128,64,60,'rgba(150,40,30,',.25);return tex(c)})(),mEyeMon=new THREE.MeshStandardMaterial({map:eyeT,roughness:.25}),mIris=M_(0x8a7a10,.3,0,{emissive:0x5a4a00,emissiveIntensity:.8}),mPupil2=M_(0x000000,.1);
function monEye(r){const g=new THREE.Group(),b=new THREE.Mesh(new THREE.SphereGeometry(r,20,14),mEyeMon);b.rotation.y=Math.PI/2;g.add(b);
  const ir=new THREE.Mesh(new THREE.CircleGeometry(r*.42,20),mIris);ir.position.z=-r*.985;ir.rotation.y=Math.PI;g.add(ir);const pu=new THREE.Mesh(new THREE.CircleGeometry(r*.12,12),mPupil2);pu.position.z=-r*.99;pu.rotation.y=Math.PI;g.add(pu);return g}
function anchor2(p,x,y,z){const o=new THREE.Object3D();o.position.set(x,y,z);p.add(o);return o}
// a long blade along +Y, edges facing forward and back
function sword(len,w){const sh=new THREE.Shape();sh.moveTo(-w/2,0);sh.lineTo(-w*.42,len*.72);sh.lineTo(0,len);sh.lineTo(w*.5,len*.8);sh.lineTo(w/2,0);sh.closePath();
  const g=new THREE.ExtrudeGeometry(sh,{depth:.022,bevelEnabled:true,bevelThickness:.009,bevelSize:.008,bevelSegments:1,steps:1});g.translate(0,0,-.011);
  const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/w+.5,uv.getY(i)/len);
  const grp=new THREE.Group(),b=new THREE.Mesh(g,mBladeM);b.rotation.y=Math.PI/2;grp.add(b);cyl(w*.42,w*.5,.08,mGunR,0,0,0,grp,10);grp.b0=anchor2(grp,0,.06,0);grp.b1=anchor2(grp,0,len,0);return grp}
function gun(){const g=new THREE.Group();box(.14,.34,.17,mGunM,0,.2,0,g);cyl(.048,.052,.62,mGunM,0,.66,0,g,14);box(.1,.08,.1,mGunM,0,.98,0,g);
  const dr=cyl(.1,.1,.09,mGunR,0,.22,.13,g,18);dr.rotation.x=Math.PI/2;for(const y of[.4,.55,.7])cyl(.058,.058,.025,mGunR,0,y,0,g,12);box(.03,.3,.03,mGunR,.075,.35,0,g);
  cyl(.11,.09,.1,mRaw,0,0,0,g,12);for(let i=0;i<4;i++){const v=cyl(.012,.012,.28,mRaw,Math.cos(i*1.6)*.07,.1,Math.sin(i*1.6)*.08,g,6);v.rotation.z=(i-1.5)*.15}
  g.muzzle=anchor2(g,0,1.03,0);return g}
function flamer(){const g=new THREE.Group();cyl(.075,.085,.76,mGunR,0,.4,0,g,16);cyl(.05,.095,.13,mGunM,0,.84,0,g,16);for(const y of[.55,.65,.75]){const r=new THREE.Mesh(new THREE.TorusGeometry(.085,.012,6,16),mGunM);r.rotation.x=Math.PI/2;r.position.y=y;g.add(r)}
  cyl(.05,.05,.32,mBrassC,.1,.3,0,g,12);const pl=blob(.02,.035,.02,mPilot,0,.93,.06,g);cyl(.1,.09,.1,mRaw,0,0,0,g,12);
  const hose=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(.06,.12,.06),new THREE.Vector3(.14,-.1,.14),new THREE.Vector3(.08,-.45,.18),new THREE.Vector3(0,-.85,.2)]),16,.022,6),mRubber);g.add(hose);
  g.muzzle=anchor2(g,0,.92,0);g.pilot=pl;return g}
// the new monsters are huge, ruined survivor apes; withHead for the copy other players see
/* ---------- the sculpted Hollow: assets/extra/hollow_full.glb (made in Blender from the sketch) ----------
   Six parts: torso, head (hunched over the chest), two arms that pivot at the shoulders and two chubby clawed hands
   that pivot at the wrists. If the file isn't there (offline copies) the built-in Hollow is used instead. */
const HGLB={ok:false,parts:null,list:[]},HGS=.232,DOWNV=new THREE.Vector3(0,-1,0),QHX=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1,0,0),Math.PI/2),
  _hs=new THREE.Vector3(),_hd=new THREE.Vector3(),_hl=new THREE.Vector3(),_hw2=new THREE.Vector3(),_hq=new THREE.Quaternion(),_hq2=new THREE.Quaternion(),_hq3=new THREE.Quaternion();
function hglbLoad(){try{hglbLoad2()}catch(e){console.warn('HUSH: Hollow model not used',e)}}
function hglbLoad2(){const pre=window.HUSH_ASSETS&&HUSH_ASSETS.models&&HUSH_ASSETS.models['x:hollow_full'];if(pre){hglbUse({scene:pre});return}
  if(!THREE.GLTFLoader||typeof location==='undefined'||location.protocol==='file:')return;new THREE.GLTFLoader().load('assets/extra/hollow_full.glb',hglbUse,undefined,()=>{})}
function hglbUse(g){try{
    const root=g.scene;root.updateMatrixWorld(true);const find=n=>{let r=null;root.traverse(o=>{if(!r&&o.name&&o.name.replace(/[._]\d+$/,'').startsWith(n))r=o});return r};
    // the file is Blender's Z-up turned glTF Y-up and faces +Z: turn it to face -Z like everything in the game, and put the eyes at the origin
    const MC=new THREE.Matrix4().makeRotationY(Math.PI),eye=new THREE.Vector3(0,3.16,-1.92);   // the Hollow_Eye point from Blender (0,-1.92,3.16), turned
    const toLocal=p=>p.clone().applyMatrix4(MC).sub(eye).multiplyScalar(HGS);
    const part=(n,pivot,q)=>{const o=find(n);if(!o||!o.isMesh)throw n;const gq=o.geometry.clone();gq.applyMatrix4(o.matrixWorld);gq.applyMatrix4(MC);
      gq.translate(-eye.x,-eye.y,-eye.z);gq.scale(HGS,HGS,HGS);if(pivot)gq.translate(-pivot.x,-pivot.y,-pivot.z);if(q)gq.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q));gq.computeBoundingSphere();
      const m=o.material;m.metalness=0;if(m.map)m.map.anisotropy=4;return{g:gq,m}};
    const piv=n=>toLocal(find(n).getWorldPosition(new THREE.Vector3()));
    const P={torso:part('Hollow_Torso_game'),head:part('Hollow_Head_game'),arm:{},hand:{}};
    for(const[k,s]of[['right','R'],['left','L']]){const sh=piv('Hollow_Arm_'+s+'_game'),wr=piv('Hollow_Hand_'+s+'_game'),ax=wr.clone().sub(sh),L0=ax.length();ax.normalize();
      P.arm[k]={...part('Hollow_Arm_'+s+'_game',sh,new THREE.Quaternion().setFromUnitVectors(ax,DOWNV)),sh,L0};P.hand[k]=part('Hollow_Hand_'+s+'_game',wr);hglbRigHand(P.hand[k],k==='left'?1:-1,wr)}
    HGLB.parts=P;HGLB.ok=true;for(const A of HGLB.list)hglbAttach(A)}catch(e){console.warn('HUSH: Hollow model not used',e)}}
// fingers that curl: rebuild each finger's joints from the recipe the Blender hands were sculpted with,
// then skin the hand to 10 bones (palm + 3 joints on each of the two fingers and the thumb)
function hglbRigHand(H,s,wr){
  const V=(x,y,z)=>new THREE.Vector3(x,y,z),B2T=v=>V(-v.x,v.z,v.y),toHand=p=>B2T(p).sub(V(0,3.16,-1.92)).multiplyScalar(HGS).sub(wr);
  const O=V(s,0,0),F=V(0,-1,0),D=V(0,0,-1),U=V(0,0,1),IN=V(-s,0,0),add=(...a)=>a.reduce((r,v)=>r.add(v),V(0,0,0));
  const rotV=(v,ax,a)=>v.clone().applyAxisAngle(ax.clone().normalize(),a);
  const pb=V(s*2.295+s*.03,.01-.06,-3.38),R=[
    [add(F.clone().multiplyScalar(.36),O.clone().multiplyScalar(.1)),add(D,F.clone().multiplyScalar(.1),O.clone().multiplyScalar(.08)),[.62,.52,.42],.34,add(IN,F.clone().multiplyScalar(.15))],
    [add(F.clone().multiplyScalar(-.36),O.clone().multiplyScalar(.08)),add(D,F.clone().multiplyScalar(-.12),O.clone().multiplyScalar(.06)),[.68,.56,.45],.36,add(IN,F.clone().multiplyScalar(.1))],
    [add(F.clone().multiplyScalar(.62),IN.clone().multiplyScalar(.34),U.clone().multiplyScalar(.3)),add(D.clone().multiplyScalar(.6),F.clone().multiplyScalar(.6),IN.clone().multiplyScalar(.2)),[.5,.42,.34],.32,add(F.clone().multiplyScalar(-.7),IN.clone().multiplyScalar(.5))]];
  H.fing=R.map(([ro,d0,segs,r0,tgt])=>{let p=pb.clone().add(ro),d=d0.clone().normalize(),r=r0;const J=[p.clone()],AX=[],RR=[];tgt=tgt.clone().normalize();
    segs.forEach((ln,j)=>{const ax=d.clone().cross(tgt).normalize();AX.push(B2T(ax));RR.push(r*HGS);p=p.clone().addScaledVector(d,ln);J.push(p.clone());r*=.9;d=rotV(d,ax,[14,20,24][j]*Math.PI/180)});
    J.push(p.clone().addScaledVector(d,.7));   // through the claw
    return{J:J.map(toHand),AX,RR}});
  // skin weights: each vertex follows the finger segment it belongs to, blended across the knuckles; the rest is palm
  const pos=H.g.attributes.position,n=pos.count,si=new Uint16Array(n*4),sw=new Float32Array(n*4),v=V(0,0,0),seg=V(0,0,0),q=V(0,0,0);
  for(let i=0;i<n;i++){v.fromBufferAttribute(pos,i);let best=null;
    H.fing.forEach((f,fi)=>{for(let j=0;j<3;j++){const a=f.J[j],b=f.J[j===2?4:j+1];seg.subVectors(b,a);const L2=seg.lengthSq();let t=q.subVectors(v,a).dot(seg)/L2;
      const tc=Math.max(0,Math.min(1,t)),dd=q.copy(a).addScaledVector(seg,tc).distanceTo(v)-f.RR[j]*1.15;
      if(t>-.08&&(!best||dd<best.dd))best={dd,fi,j,t:j===2?t*(f.J[4].distanceTo(a)/f.J[3].distanceTo(a)):t}}});
    si[i*4]=0;sw[i*4]=1;
    if(best&&best.dd<.035){const bone=1+best.fi*3+best.j,k=.14;
      if(best.t<k){const w=.5+best.t/(2*k);si[i*4]=bone;sw[i*4]=Math.max(.5,Math.min(1,w));si[i*4+1]=best.j>0?bone-1:0;sw[i*4+1]=1-sw[i*4]}
      else{si[i*4]=bone;sw[i*4]=1}}}
  H.g.setAttribute('skinIndex',new THREE.BufferAttribute(si,4));H.g.setAttribute('skinWeight',new THREE.BufferAttribute(sw,4));H.m.skinning=true}
function hglbHandMesh(P,parent){const H=P,m=new THREE.SkinnedMesh(H.g,H.m),root=new THREE.Bone(),bones=[root],curl=[];m.add(root);
  for(const f of H.fing){let par=root,prev=new THREE.Vector3();const fb=[];
    for(let j=0;j<3;j++){const b=new THREE.Bone();b.position.copy(f.J[j]).sub(prev);prev=f.J[j];par.add(b);bones.push(b);fb.push(b);par=b}curl.push({b:fb,ax:f.AX})}
  m.updateMatrixWorld(true);m.bind(new THREE.Skeleton(bones));m.castShadow=true;m.frustumCulled=false;parent.add(m);m.curl=curl;return m}
// v = how far each finger is pulled in (0 open .. 1 a fist): trigger = front finger, grip = back finger, thumb = thumb
function hglbCurl(m,vs){for(let f=0;f<3;f++){const c=m.curl[f],v=Math.max(0,Math.min(1,vs[f]));for(let j=0;j<3;j++)c.b[j].quaternion.setFromAxisAngle(c.ax[j],(v*1.05-.12)*[.75,.95,1.05][j])}}
function hglbAttach(A){if(A.glb||!HGLB.ok)return;const P=HGLB.parts,mesh=(p,parent)=>{const m=new THREE.Mesh(p.g,p.m);m.castShadow=true;parent.add(m);return m};
  for(const c of A.torso.children)if(c.isMesh)c.visible=false;mesh(P.torso,A.torso);
  if(A.head){for(const c of A.head.children)if(c.isMesh)c.visible=false;A.head.scale.setScalar(1);mesh(P.head,A.head)}
  if(A.neck&&A.neck.C)A.neck.C.mesh.visible=false;A.neck=null;A.glb={};
  for(const k of['right','left']){const ag=new THREE.Group(),hg=new THREE.Group();mesh(P.arm[k],ag);const hm=hglbHandMesh(P.hand[k],hg);A.g.add(ag);A.g.add(hg);
    ag.visible=hg.visible=false;A.glb[k]={ag,hg,hm,sh:P.arm[k].sh,L0:P.arm[k].L0};A.arms[k].limb.mesh.visible=false}
  if(A.posed)hglbPose(A)}
// arms: rigid from the shoulder, aimed at the hand and stretched a little; hands follow the controller in VR, the arm otherwise
function hglbPose(A){const G=A.glb,cut=A.cut||{};A.torso.position.copy(A.hp);A.torso.updateMatrixWorld(true);
  for(const k of['right','left']){const R=A.arms[k],g=G[k];R.limb.mesh.visible=false;const on=!cut[k]&&!!R.lastOn;g.ag.visible=g.hg.visible=on;if(!on)continue;
    const sW=A.torso.localToWorld(_hs.copy(g.sh));_hd.subVectors(R.jW,sW);const L=_hd.length();if(L<1e-4)_hd.set(0,-1,0);else _hd.multiplyScalar(1/L);
    const kk=Math.max(.72,Math.min(1.35,L/g.L0));_hq.setFromAxisAngle(UPV,A.bodyYaw);_hq2.copy(_hq).invert();_hl.copy(_hd).applyQuaternion(_hq2);
    _hq3.setFromUnitVectors(DOWNV,_hl);g.ag.quaternion.copy(_hq).multiply(_hq3);g.ag.position.copy(sW);g.ag.scale.set(1,kk,1);
    g.hg.position.copy(sW).addScaledVector(_hd,g.L0*kk);const H=R.lastH;
    if(H&&!H.ai&&H!==synthH)g.hg.quaternion.copy(H.q).multiply(handPitchQ()).multiply(QHX);else g.hg.quaternion.copy(g.ag.quaternion);
    hglbCurl(g.hm,[R.trig,R.grp,Math.max(R.thumb,R.grp*.6)])}}
hglbLoad();
/* ---------- the sculpted Slice: assets/extra/slice_full.glb (made in Blender, colours baked into textures) ----------
   Four parts: torso, head (forehead blade and all) and two sword arms that pivot at the shoulders. Empties in the file mark
   the eye, shoulders, elbows and where each blade starts and ends, so the cutting edges line up with what you see.
   If the file isn't there (offline copies) the built-in Slice is used instead. */
const SGLB={ok:false,parts:null,list:[]},SGS=.24;
function sglbLoad(){try{const pre=window.HUSH_ASSETS&&HUSH_ASSETS.models&&HUSH_ASSETS.models['x:slice_full'];if(pre){sglbUse({scene:pre});return}
  if(!THREE.GLTFLoader||typeof location==='undefined'||location.protocol==='file:')return;new THREE.GLTFLoader().load('assets/extra/slice_full.glb',sglbUse,undefined,()=>{})}catch(e){console.warn('HUSH: Slice model not used',e)}}
function sglbUse(g){try{
    const root=g.scene;root.updateMatrixWorld(true);
    const find=n=>{let r=null;root.traverse(o=>{if(!r&&o.name&&o.name.replace(/[._]\d+$/,'')===n)r=o});if(!r)throw n;return r};
    // Blender's Z-up turned glTF Y-up, facing +Z: turn it to face -Z like the rest of the game and put the eyes at the origin
    const MC=new THREE.Matrix4().makeRotationY(Math.PI),eye=find('Slice_Eye').getWorldPosition(new THREE.Vector3()).applyMatrix4(MC);
    const pt=n=>find(n).getWorldPosition(new THREE.Vector3()).applyMatrix4(MC).sub(eye).multiplyScalar(SGS);
    const part=(n,pivot,q)=>{const o=find(n);let me=o.isMesh?o:null;if(!me)o.traverse(c=>{if(!me&&c.isMesh)me=c});if(!me)throw n;
      const gq=me.geometry.clone();gq.applyMatrix4(me.matrixWorld);gq.applyMatrix4(MC);gq.translate(-eye.x,-eye.y,-eye.z);gq.scale(SGS,SGS,SGS);
      if(pivot)gq.translate(-pivot.x,-pivot.y,-pivot.z);if(q)gq.applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(q));gq.computeBoundingSphere();
      const m=me.material;m.metalness=0;m.roughness=.72;if(!m.userData.sdark){m.userData.sdark=1;m.color.multiplyScalar(.45)}if(m.map)m.map.anisotropy=4;return{g:gq,m}};
    const P={torso:part('Slice_Torso_game'),head:part('Slice_Head_game'),hb0:pt('Slice_HBladeBase'),hb1:pt('Slice_HBladeTip'),arm:{}};
    for(const[k,s]of[['right','R'],['left','L']]){const sh=pt('Slice_Shoulder_'+s),el=pt('Slice_Elbow_'+s),ax=el.clone().sub(sh),L0=ax.length();ax.normalize();
      const q=new THREE.Quaternion().setFromUnitVectors(ax,DOWNV),loc=p=>p.clone().sub(sh).applyQuaternion(q);
      P.arm[k]={...part('Slice_Arm_'+s+'_game',sh,q),sh,L0,b0:loc(pt('Slice_BladeBase_'+s)),b1:loc(pt('Slice_Tip_'+s))}}
    SGLB.parts=P;SGLB.ok=true;for(const A of SGLB.list)sglbAttach(A)}catch(e){console.warn('HUSH: Slice model not used',e)}}
// put an invisible cutting blade (the built-in sword, kept for its b0/b1 edge points) along a line in its parent's space
function sglbBlade(sw,p0,p1){sw.traverse(o=>{if(o.isMesh)o.visible=false});const d=p1.clone().sub(p0),L=d.length();sw.position.copy(p0);
  sw.quaternion.setFromUnitVectors(UPV,d.normalize());sw.scale.setScalar(1);sw.b0.position.set(0,.06,0);sw.b1.position.set(0,L,0)}
function sglbAttach(A){if(A.sglb||!SGLB.ok)return;const P=SGLB.parts,mesh=(p,parent)=>{const m=new THREE.Mesh(p.g,p.m);m.castShadow=true;parent.add(m);return m};
  for(const c of A.torso.children)if(c.isMesh)c.visible=false;mesh(P.torso,A.torso);
  if(A.head){for(const c of A.head.children)if(c.isMesh)c.visible=false;A.head.scale.setScalar(1);mesh(P.head,A.head);
    const fs=A.head.children.find(c=>c.b1);if(fs)sglbBlade(fs,P.hb0,P.hb1)}
  if(A.neck&&A.neck.C)A.neck.C.mesh.visible=false;A.neck=null;A.sglb={};
  for(const k of['right','left']){const R=A.arms[k],ag=new THREE.Group();mesh(P.arm[k],ag);A.g.add(ag);ag.visible=false;
    const sw=R.hand.children.find(c=>c.b1);if(sw){ag.add(sw);sglbBlade(sw,P.arm[k].b0,P.arm[k].b1)}
    A.sglb[k]={ag,sh:P.arm[k].sh,L0:P.arm[k].L0};R.limb.mesh.visible=false}
  if(A.posed)sglbPose(A)}
// sword arms: rigid from the shoulder, aimed at the hand (stretched a little); the blade carries on past the elbow
function sglbPose(A){const G=A.sglb,cut=A.cut||{};A.torso.position.copy(A.hp);A.torso.updateMatrixWorld(true);
  for(const k of['right','left']){const R=A.arms[k],g=G[k];R.limb.mesh.visible=false;const on=!cut[k]&&!!R.lastOn;g.ag.visible=on;if(!on)continue;
    const sW=A.torso.localToWorld(_hs.copy(g.sh));_hd.subVectors(R.jW,sW);const L=_hd.length();if(L<1e-4)_hd.set(0,-1,0);else _hd.multiplyScalar(1/L);
    const kk=Math.max(.72,Math.min(1.35,L/g.L0));_hq.setFromAxisAngle(UPV,A.bodyYaw);_hq2.copy(_hq).invert();_hl.copy(_hd).applyQuaternion(_hq2);
    _hq3.setFromUnitVectors(DOWNV,_hl);g.ag.quaternion.copy(_hq).multiply(_hq3);g.ag.position.copy(sW);g.ag.scale.set(1,kk,1)}}
sglbLoad();
function buildBrute(kind,withHead){const K=MK[kind],A={g:new THREE.Group(),fur:K.a[0],tear:null,bodyYaw:0,head:null,tag:null,mon:true,sw:.34,sd:.3,td:.62,kind,blades:[]};scene.add(A.g);
  const torso=new THREE.Group();A.g.add(torso);A.torso=torso;torso.add(new THREE.Mesh(modelGeo('bBody'+kind),K.a));
  if(kind===0)A.td=.45;
  if(withHead){const h=new THREE.Group();A.g.add(h);A.head=h;h.add(new THREE.Mesh(modelGeo('bHead'+kind),K.h||K.a));if(kind===0)h.scale.setScalar(1.22);
    if(!K.neckM){K.neckM=K.a[0].clone();K.neckM.skinning=true}A.neckMat=K.neckM;addNeck(A,[0,.3,.05],[0,-.16,-.03],.22,.18,K.neckM);
    if(kind===1){const fs=sword(.86,.13);fs.position.set(0,.19,-.2);fs.quaternion.setFromUnitVectors(UPV,_v.set(0,.5,-.87).normalize());h.add(fs);A.blades.push(fs)}
    if(kind===2){const sc=cyl(.048,.056,.12,mGunM,-.095,.04,-.26,h,14);sc.rotation.x=Math.PI/2;const ln=cyl(.038,.038,.01,mLensR,-.095,.04,-.322,h,14);ln.rotation.x=Math.PI/2;for(let i=0;i<3;i++){const sw=box(.02,.012,.06,mGunR,-.05+i*.01,.1-i*.035,-.24,h);sw.rotation.z=.6}}
    if(kind===3){for(const sd of[-1,1]){const f=cyl(.07,.07,.11,mRubber,sd*.16,-.21,-.36,h,14);f.rotation.set(Math.PI/2,0,sd*.5);const gl=cyl(.052,.052,.01,mGoggle,sd*.095,.05,-.372,h,18);gl.rotation.x=Math.PI/2}}}
  const right=kind===0?'hArm':kind===4?'bArmRS':'bArmS',left=kind===0?'hArm':kind===4?'bArmR':kind===1?'bArmS':'bArmC',st=n=>n==='bArmS'||n==='bArmRS';if(kind===0){A.sw=.36;A.sd=.18}
  A.arms={right:buildArm(A,1,true,right,st(right)?K.sk:K.claw),left:buildArm(A,-1,true,left,st(left)?K.sk:K.claw)};
  if(kind===1)for(const k of['right','left']){const sw=sword(1.15,.17);sw.position.y=.05;A.arms[k].hand.add(sw);A.blades.push(sw)}
  if(kind===2){A.gun=gun();A.gun.position.y=.04;A.arms.right.hand.add(A.gun);
    for(const sd of[-1,1]){const b=cyl(.04,.04,.6,mGunM,sd*.2,.45,.28,torso,12);b.rotation.set(-.6,0,sd*.25);cyl(.05,.05,.06,mGunR,sd*.2,.3,.2,torso,12)}
    for(let i=0;i<16;i++){const u=i/15,b2=box(.03,.07,.03,mBrassC,-.32+u*.6,.3-u*.48,-.36+Math.sin(u*3.14)*.05,torso);b2.rotation.z=-.7}
    const pg=box(.2,.07,.06,mGunM,.38,-.05,-.12,torso);pg.rotation.y=.4}
  if(kind===4){A.gun=lassoHand();A.gun.position.y=.04;A.arms.right.hand.add(A.gun);A.noose=noose(torso);
    for(const[x,y,z]of[[.28,.25,.15],[-.3,.1,.12],[.2,-.15,.22],[-.12,-.3,.18]])ropeTube([[x,y,z],[x*1.15,y-.12,z*1.2],[x*1.2,y-.3,z*1.25],[x*1.1,y-.45,z*1.3]],.016,mRope,torso)}
  if(kind===3){A.gun=flamer();A.gun.position.y=.04;A.arms.right.hand.add(A.gun);
    for(const sd of[-1,1]){cyl(.11,.11,.62,mGunR,sd*.14,.12,.37,torso,16);blob(.11,.05,.11,mGunM,sd*.14,.43,.37,torso);blob(.11,.05,.11,mGunM,sd*.14,-.19,.37,torso)}
    box(.6,.05,.04,mRubber,0,.25,.47,torso);box(.6,.05,.04,mRubber,0,0,.47,torso)}
  A.g.visible=false;A.g.traverse(o=>{if(o.isMesh)o.castShadow=true});if(kind===0){HGLB.list.push(A);hglbAttach(A)}if(kind===1){SGLB.list.push(A);sglbAttach(A)}return A}
const MAK={0:buildBrute(0,false),1:buildBrute(1,false),2:buildBrute(2,false),3:buildBrute(3,false),4:buildBrute(4,false)},RBK={0:buildBrute(0,true),1:buildBrute(1,true),2:buildBrute(2,true),3:buildBrute(3,true),4:buildBrute(4,true)};

/* ---------- push buttons: touch one with a hand in VR, or look at it and press E ---------- */
const BTN={list:[],aim:null,cd:0},mBtnPole=M_(0x2a2c30,.5,.6);
function lab2(lines,w=1.1){const[c,g]=mk(512,160);g.fillStyle='rgba(12,12,14,.82)';g.fillRect(0,0,512,160);g.textAlign='center';g.fillStyle='#f2ead8';g.font='bold 46px "Courier New", monospace';g.fillText(lines[0],256,62,490);
  if(lines[1]){g.font='24px "Courier New", monospace';g.fillStyle='#c8c0a8';const W2=lines[1].split(' ');let ln='',y=104;for(const wd of W2){if((ln+' '+wd).length>34){g.fillText(ln.trim(),256,y,490);y+=28;ln=''}ln+=' '+wd}g.fillText(ln.trim(),256,y,490)}
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:tex(c),transparent:true,depthWrite:false}));sp.scale.set(w,w*.3125,1);return sp}
function addButton(l,x,z,label,fn,col=0x3a9a5a,sub){const g=new THREE.Group(),y0=floorY(l,x,z);g.position.set(x,y0,z);G[l].add(g);cyl(.06,.09,1,mBtnPole,0,.5,0,g,12);
  const mat=M_(col,.4,.1,{emissive:col,emissiveIntensity:.45}),pad=cyl(.17,.17,.07,mat,0,1.04,0,g,20);const lb=lab2([label,sub||''],.9);lb.position.y=1.55;g.add(lb);
  colliders.push({l,y:y0-LY[l],h:y0-LY[l]+1.08,x0:x-.2,x1:x+.2,z0:z-.2,z1:z+.2});const B={l,p:new THREE.Vector3(x,y0+1.06,z),g,mat,fn,label,col,lab:lb};BTN.list.push(B);return B}
function pressBtn(B){if(BTN.cd>0||(B.sb&&game!=='sandbox'))return;BTN.cd=.4;B.mat.emissiveIntensity=1.4;setTimeout(()=>B.mat.emissiveIntensity=.45,200);termClick();B.fn(B)}
function btnFrame(dt){BTN.cd-=dt;const l=levelOf(pos.y);BTN.aim=null;const sbOn=game==='sandbox';for(const B of BTN.list)if(B.sb)B.g.visible=sbOn;
  if(inVR){for(const k of['left','right']){const h=hands[k];if(!h||!h.grip)continue;for(const B of BTN.list)if(B.l===l&&(!B.sb||sbOn)&&h.last.distanceTo(B.p)<.2&&BTN.cd<=0){pressBtn(B);hapt(k,.6,50)}}return}
  camera.getWorldPosition(_mv1);camera.getWorldDirection(_mv2);let bd=.965;for(const B of BTN.list){if(B.l!==l||(B.sb&&!sbOn))continue;_mv3.subVectors(B.p,_mv1);const d=_mv3.length();if(d>3.2)continue;const c=_mv3.dot(_mv2)/d;if(c>bd){bd=c;BTN.aim=B}}}

/* ---------- the monster room: a statue of each monster; choose the one you play when it's your turn ---------- */
const MROOM=[];
function statue(l,x,z,k,onPick){const y0=floorY(l,x,z),pl=new THREE.Group();pl.position.set(x,y0,z);G[l].add(pl);cyl(1,1.1,.3,mConcP,0,.15,0,pl,32);
  const rg=new THREE.Mesh(new THREE.TorusGeometry(.95,.04,8,40),M_(0x400000,.4,0,{emissive:0xff2a1a,emissiveIntensity:0}));rg.rotation.x=Math.PI/2;rg.position.y=.31;pl.add(rg);
  colliders.push({l,y:y0-LY[l],h:y0-LY[l]+.3,x0:x-1.1,x1:x+1.1,z0:z-1.1,z1:z+1.1});
  if(false){const g=new THREE.Group();g.position.set(x,y0+.3,z);g.rotation.y=Math.PI;g.scale.setScalar(.92);G[l].add(g);const b=new THREE.Group();g.add(b);b.add(new THREE.Mesh(modelGeo('mBody'),MON_MATS));
    const hd=new THREE.Group();hd.position.set(0,1.08,.83);b.add(hd);hd.add(new THREE.Mesh(modelGeo('mHead'),MON_MATS));g.updateMatrixWorld(true);
    {const nk=skinnedTube([.155,.155],u=>(.24-.075*u)*(1-.06*Math.sin(Math.PI*u)),mSkinSk,16,5);G[l].add(nk.mesh);b.localToWorld(_nk[0].set(0,.8,.38));hd.localToWorld(_nk[2].set(0,-.14,-.04));_nk[1].lerpVectors(_nk[0],_nk[2],.5);_nk[1].y+=.04;poseChain(nk,_nk)}
    for(const s2 of[-1,1]){const c=sculptLimb('mArm',-s2,MON_SK);G[l].add(c.mesh);curlLimb(c,-s2,.55,.6,.5);const S2=g.localToWorld(new THREE.Vector3(s2*.5,.82,.35)),E2=g.localToWorld(new THREE.Vector3(s2*.62,.42,.62)),W2=g.localToWorld(new THREE.Vector3(s2*.55,.08,.95));
      frameQ(QW,E2,W2,_v.set(-1,0,0));poseLimb(c,S2,E2,W2,QW,.92*1.22)}}
  else{const B=buildBrute(k,true);G[l].add(B.g);B.g.visible=true;poseApe(B,new THREE.Vector3(x,y0+.3+(k===0?1.75:1.2),z),0,1,k===0?hollowHand(B,-1,x,y0+.3,z,0):null,k===0?hollowHand(B,1,x,y0+.3,z,0):null,true)}
  const lb=lab2([MONSTERS[k].name,MONSTERS[k].desc],1.7);lb.position.set(x,y0+3.05,z);G[l].add(lb);
  const R={k,l,ring:rg,btn:addButton(l,x,z-2.1,'CHOOSE',()=>onPick(k),0x9a2a1e,MONSTERS[k].name)};MROOM.push(R);return R}
const pickMon=k=>{myMon=k;try{localStorage.setItem('hush-mon',k)}catch(e){}showFloor('When it is your turn, you will be '+MONSTERS[k].name+'.');profileChanged()};
[[-7.13,-24.37],[-4.18,-21.18],[0,-20],[4.18,-21.18],[7.13,-24.37]].forEach(([bx,by],k)=>statue(LOBBY_L,LOX+bx,LOZ-by,k,pickMon));
// portals: walk into one to go to the sandbox and back
const PORTALS=[];
function addPortal(l,x,z,rotY,label,col,fn){const g=new THREE.Group();g.position.set(x,floorY(l,x,z),z);g.rotation.y=rotY;G[l].add(g);
  const mat=new THREE.ShaderMaterial({uniforms:{t:{value:0},c:{value:new THREE.Color(col)}},transparent:true,depthWrite:false,
    vertexShader:'varying vec2 vU;void main(){vU=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'uniform float t;uniform vec3 c;varying vec2 vU;void main(){vec2 p=vU*2.-1.;p.y*=.8;float r=length(p),a=atan(p.y,p.x);float sw=sin(a*4.+r*14.-t*3.)*.5+.5;float e=smoothstep(1.,.72,r);gl_FragColor=vec4(c*(.35+sw*.8)*e+vec3(1.)*pow(max(0.,1.-r),5.)*.8,e*.95);}'});
  const m=new THREE.Mesh(new THREE.PlaneGeometry(2.1,2.6),mat);m.position.set(0,1.32,.04);m.userData.dyn=true;g.add(m);
  for(const[w,h,px,py]of[[.18,2.9,-1.14,1.45],[.18,2.9,1.14,1.45],[2.46,.18,0,2.82]])box(w,h,.16,mBtnPole,px,py,.06,g);
  const lb=lab2([label,''],1.4);lb.position.set(0,3.25,.2);g.add(lb);const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:col,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.35}));halo.scale.set(4,4,1);halo.position.set(0,1.3,.3);g.add(halo);
  const P={l,x,z,mat,fn,armed:true,g};PORTALS.push(P);return P}
addPortal(LOBBY_L,LOX-9.78,LOZ-6.5,Math.PI/2,'SANDBOX',0x3a8aff,()=>enterSandbox());
addPortal(SANDBOX_L,44,4.04,0,'LOBBY',0xff7a2a,()=>toLobby());
function portalFrame(){for(const P of PORTALS){if(P.sb){P.g.visible=game==='sandbox';if(!P.g.visible)continue}P.mat.uniforms.t.value=t;if(levelOf(pos.y)!==P.l)continue;const d=Math.hypot(pos.x-P.x,pos.z-P.z);
  if(d<.95&&P.armed&&running&&!hidden){P.armed=false;whoosh();P.fn()}else if(d>2.2)P.armed=true}}
function whoosh(){if(!ac)return;const t0=ac.currentTime,s2=src(),f=bq('bandpass',400,1);f.frequency.exponentialRampToValueAtTime(2400,t0+.5);s2.connect(f);env(f,.4,.05,.6,t0).connect(out(.6));s2.start(t0,0,.8)}
function mroomFrame(){portalFrame();for(const R of MROOM){const on=R.l===SANDBOX_L?(game==='sandbox'&&myRole==='monster'&&monKind===R.k):R.k===myMon;R.ring.material.emissiveIntensity=on?1.4+Math.sin(t*3)*.3:0}}

/* ---------- sandbox: a tall training hall with a parkour course, dummies to practise on, and every monster to try ---------- */
const SBSPAWN={x:20,y:LY[SANDBOX_L],z:14};
{const l=SANDBOX_L,y0=LY[l],gt=tex(gridTex('#d86a1e','#f2a050',2)),gt2=tex(gridTex('#1e5ab0','#5a9ae8',2)),mA=new THREE.MeshStandardMaterial({map:gt,roughness:.7}),mB=new THREE.MeshStandardMaterial({map:gt2,roughness:.7});
 const pk=(x,z,w,d,h,yb=0,m=mA)=>{const g=new THREE.Group();box(w,h-yb,d,m,0,yb+(h-yb)/2,0,g);placeAt(l,g,x,z,0,0,0);colliders.push({l,h,y:yb,x0:x-w/2,x1:x+w/2,z0:z-d/2,z1:z+d/2})};
 [.5,1,1.5,2,2.5,3,3.5].forEach((h,i)=>pk(44+i*1.7,22,1.6,3,h,0,i%2?mB:mA));
 pk(64,22,3,3,4.5);pk(70,28,2.4,2.4,6,0,mB);pk(76,22,2.4,2.4,7.5);pk(84,28,4,4,8.5,0,mB);
 pk(92,14,4,.3,6);pk(92,18.2,4,.3,6,0,mB);pk(98,14,.3,6,5);
 for(let i=0;i<8;i++){pk(46+i*2.2,46,.18,3,2.9,2.75,mB)}for(const x of[44.5,63])pk(x,46,.3,.3,2.9);
 pk(70,46,7,.3,2.1,1.85);pk(77,49,.3,6,2.1,1.85,mB);pk(70,52,7,.3,2.1,1.85);
 for(let i=0;i<6;i++)pk(84+i*2.6,40+(i%2)*3,1.6,1.6,1+i*.9,.8+i*.9,i%2?mB:mA);
 pk(30,60,8,8,.6);pk(30,60,5,5,1.2,0,mB);pk(30,60,2.4,2.4,1.8);
 const bt=(x,label,fn,col,sub)=>addButton(l,x,6.6,label,fn,col,sub);
 bt(6,'SPAWN DUMMY',()=>spawnNPC(),0x3a9a5a,'runs away from monsters');bt(9,'STILL DUMMY',()=>spawnNPC(true),0x3a7a9a,'stands still, never runs');bt(12,'SPAWN 5',()=>{for(let i=0;i<5;i++)spawnNPC()},0x3a9a5a,'five more');bt(15,'CLEAR',()=>clearNPCs(),0x8a8a8a,'remove all dummies');

 pk(55.5,68,.3,11,3.2,0,mB);pk(92.5,68,.3,11,3.2,0,mB);[60,67,74,81,88].forEach((x,k)=>statue(l,x,73.6,k,kk=>{pickMon(kk);sandboxAs(kk)}));
 {const sg=lab2(['MONSTER SELECT','press CHOOSE to become one'],3);sg.position.set(74,y0+4.6,70);G[l].add(sg)}
 MAPS.forEach((Mp,i)=>addButton(l,6+i*3,10.6,Mp.short,()=>sandboxGo(i),0x3a6ab8,'go to this map'));
 {const sg=lab2(['VISIT A MAP','spawn dummies there, then walk into the blue portal to come back'],2.4);sg.position.set(15,y0+2.9,10.6);G[l].add(sg)}
 bt(20,'SURVIVOR',()=>sandboxAs(-1),0xd8a040,'play as an ape');[0,1,2,3,4].forEach(k=>bt(23+k*3,MONSTERS[k].name,()=>sandboxAs(k),0x9a2a1e,'play as this monster'));bt(39,'LOBBY',()=>toLobby(),0x2a6aba,'back to the lobby')}
function enterSandbox(){if(game==='play')return;clearGore();clearNPCs();HOLD.v=null;game='sandbox';myRole='survivor';monKind=0;deadSet.clear();setMonsterLook(false);flashOn=true;
  teleport(SBSPAWN,0);showFloor('Sandbox: climb the course, spawn dummies, try every monster.');mpStatus('In the sandbox. Press LOBBY to go back.')}
function sandboxAs(k){if(game!=='sandbox')return;HOLD.v=null;if(k<0){myRole='survivor';setMonsterLook(false);flashOn=true;showFloor('You are a survivor.')}
  else{myRole='monster';monKind=k;setMonsterLook(true);setNight(false);flashOn=false;showFloor('You are '+MONSTERS[k].name+'. '+MONSTERS[k].desc)}}
const _np=new THREE.Vector3();
// where you arrive on each map from the sandbox: in front of a straight wall near the middle, with a return portal on that wall
const SBA=MAPS.map((Mp,mi)=>{const l=Mp.levels[Mp.levels.length>2?1:0],ok=(x,z)=>at(l,x,z)==='.';let best=null,bd=1e9;
  for(let z=1;z<rows-3;z++)for(let x=3;x<cols-3;x++){if(!(ok(x,z)&&ok(x-1,z)&&ok(x+1,z)&&ok(x,z+1)&&walk(l,x,z+2)&&isWall(l,x,z-1)&&isWall(l,x-1,z-1)&&isWall(l,x+1,z-1)))continue;
    if(colliders.some(c=>c.l===l&&c.x1>x*S-S&&c.x0<x*S+2*S&&c.z1>z*S&&c.z0<z*S+S*.6))continue;const d=Math.hypot(x-cols/2,z-rows/2);if(d<bd){bd=d;best=[x,z]}}
  if(!best){const f=ninfo(WALKM[mi][0]);return{l:f.l,x:f.x*S+S/2,z:f.z*S+S/2,open:true}}
  return{l,x:best[0]*S+S/2,z:best[1]*S}});
SBA.forEach(A=>{if(A.open)return;const P=addPortal(A.l,A.x,A.z+.04,0,'SANDBOX',0x3a8aff,()=>sandboxHome());P.sb=true;
  const sb=(dx,label,fn,col,sub)=>{const B=addButton(A.l,A.x+dx,A.z+.75,label,fn,col,sub);B.sb=true;B.g.visible=false};
  sb(-2.3,'DUMMY',()=>spawnNPC(),0x3a9a5a,'runs away');sb(-3.4,'STILL',()=>spawnNPC(true),0x3a7a9a,'stands still');sb(2.3,'CLEAR',()=>clearNPCs(),0x8a8a8a,'remove dummies');sb(3.4,'SWITCH',()=>sbCycle(),0x9a2a1e,'survivor / monsters')});
// a mirror in the sandbox room and next to the sandbox buttons on every map
addMirror(SANDBOX_L,4.06,14,Math.PI/2,3,2.3,false);
for(const A of SBA){if(A.open){const mx=A.x+3.6,mz=A.z+1.2;addMirror(A.l,mx,mz,Math.atan2(A.x-mx,A.z+3-mz),1.7,2,true)}else addMirror(A.l,A.x+5,A.z+.06,0,1.6,2.1,false)}
function sandboxGo(mi){if(game!=='sandbox')return;const A=SBA[mi];curMap=mi;clearNPCs();clearGore();HOLD.v=null;
  {const tz=A.open?A.z:A.z+S*.5+2.2;teleport({x:A.x,y:groundAt(A.l,A.x,tz),z:tz},Math.PI)}showFloor('Sandbox on '+MAPS[mi].name+'. Spawn dummies at the buttons, the blue portal takes you back.')}
function sandboxHome(){if(game!=='sandbox')return;clearNPCs();clearGore();HOLD.v=null;teleport(SBSPAWN,0);showFloor('Back in the sandbox.')}
function sbCycle(){const k=myRole==='monster'?monKind+1:0;sandboxAs(k>4?-1:k)}
// a free spot for a dummy: just in front of you on a map, or anywhere in the sandbox room
function npcSpot(still){const l=levelOf(pos.y);if(l===SANDBOX_L)return null;camera.getWorldDirection(_np);_np.y=0;_np.normalize();
  for(let k=0;k<40;k++){const d=2.6+k*.15,a=(k%2?1:-1)*k*.18,cx=Math.cos(a),sx=Math.sin(a),dx=_np.x*cx-_np.z*sx,dz=_np.x*sx+_np.z*cx,x=pos.x+dx*d,z=pos.z+dz*d;
    if(!walk(l,Math.floor(x/S),Math.floor(z/S))||at(l,Math.floor(x/S),Math.floor(z/S))==='w')continue;if(colliders.some(b=>b.l===l&&x>b.x0-.5&&x<b.x1+.5&&z>b.z0-.5&&z<b.z1+.5))continue;if([...NPCS.values()].some(n=>Math.hypot(n.hp.x-x,n.hp.z-z)<1.1))continue;return{l,x,z}}
  const sp=randomSpawn(null,curMap);return{l:levelOf(sp.y+.1),x:sp.x,z:sp.z}}
let npcN=0;
function spawnNPC(still){if(NPCS.size>=8){showFloor('Max 8 dummies: press CLEAR first.');return}const id='npc'+(++npcN),ci=Math.random()*10|0,A=buildApe(true,ci);setApeLook(A,ci,(still?'STILL ':'DUMMY ')+npcN);
  const y0=LY[SANDBOX_L],N={id,ape:A,npc:true,hp:new THREE.Vector3(12+Math.random()*24,y0+.75,16+Math.random()*24),yaw:Math.random()*6.28,init:true,st:{dead:false,hid:-1},hand:{left:{has:false},right:{has:false}},
    hat:Math.random()*HATS.length|0,face:Math.random()<.5?0:Math.random()*FACES.length|0,body:Math.random()<.45?0:Math.random()*BODIES.length|0,arm:Math.random()<.5?0:Math.random()*ARMSC.length|0,tx:0,tz:0,think:0,still:!!still,l:SANDBOX_L};if(still){N.hp.set(14+Math.random()*12,y0+.75,10+Math.random()*6);N.yaw=Math.PI}
  const sp=npcSpot(still);if(sp){N.l=sp.l;N.hp.set(sp.x,groundAt(sp.l,sp.x,sp.z)+.75,sp.z);N.yaw=Math.atan2(sp.x-pos.x,sp.z-pos.z)}A.g.visible=true;NPCS.set(id,N)}
function clearNPCs(){for(const N of NPCS.values()){untear(N.ape);repairApe(N.ape);scene.remove(N.ape.g);deadSet.delete(N.id);burnExp.delete(N.id)}NPCS.clear()}

function updateNPCs(dt){mroomFrame();for(const N of NPCS.values()){const A=N.ape;wearCos(A,N.hat,N.face,N.body,N.arm);spinCos(A,dt);if(A.tear){updateTear(A,dt);continue}if(A.corpse)continue;
  if(HOLD.v===N.id){poseHeld(A,dt);continue}if(N.dragged){N.hp.y=groundAt(N.l??SANDBOX_L,N.hp.x,N.hp.z)+.45;poseApe(A,N.hp,N.yaw,dt,null,null,true);if(Math.random()<dt*20){A.torso.getWorldPosition(_np);bleed(_np.x,_np.y-.2,_np.z,2,.6)}continue}if(deadSet.has(N.id)){if(!A.corpse&&!A.tear)dropCorpse(A);continue}
  const l=N.l??SANDBOX_L,me=!N.still&&myRole==='monster'&&Math.abs(pos.y-N.hp.y)<4&&Math.hypot(pos.x-N.hp.x,pos.z-N.hp.z)<7;N.think-=dt;
  if(me){N.tx=N.hp.x+(N.hp.x-pos.x)*2;N.tz=N.hp.z+(N.hp.z-pos.z)*2}else if(N.still){N.tx=N.hp.x;N.tz=N.hp.z}else if(N.think<=0){N.think=2+Math.random()*4;N.tx=N.hp.x+(Math.random()-.5)*10;N.tz=N.hp.z+(Math.random()-.5)*10}
  const dx=N.tx-N.hp.x,dz=N.tz-N.hp.z,d=Math.hypot(dx,dz),sp=me?3.4:1.1;if(d>.4){_np.set(N.hp.x+dx/d*sp*dt,0,N.hp.z+dz/d*sp*dt);collide(_np,l,.3);N.hp.x=_np.x;N.hp.z=_np.z;let dy=Math.atan2(-dx,-dz)-N.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));N.yaw+=dy*Math.min(1,dt*5)}
  N.hp.y=groundAt(l,N.hp.x,N.hp.z)+.75+Math.abs(Math.sin(t*9+N.hp.x))*(d>.4?.05:0);poseApe(A,N.hp,N.yaw,dt,null,null,true);A.g.visible=true;if(A.tag)A.tag.position.set(N.hp.x,N.hp.y+.44,N.hp.z)}}

/* ---------- chill music in the lobby: soft electric piano chords, a round bass, a lazy beat and vinyl crackle ---------- */
const MUS={g:null,next:0,step:0},CHORDS=[[53,57,60,64],[52,55,59,62],[50,53,57,60],[48,52,55,59]],mtof=n=>440*Math.pow(2,(n-69)/12);
function epiano(f,t0,d,v){for(const[ty,dt2,vol]of[['sine',1,1],['triangle',1.003,.35],['sine',2.001,.12]]){const o=ac.createOscillator();o.type=ty;o.frequency.value=f*dt2;const g=ac.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(v*vol,t0+.012);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(MUS.lp);o.start(t0);o.stop(t0+d+.05)}}
function mBass(f,t0,d){const o=ac.createOscillator();o.frequency.value=f;const g=ac.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(.16,t0+.02);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(MUS.g);o.start(t0);o.stop(t0+d+.05)}
function mKick(t0){const o=ac.createOscillator();o.frequency.setValueAtTime(110,t0);o.frequency.exponentialRampToValueAtTime(45,t0+.12);const g=ac.createGain();g.gain.setValueAtTime(.22,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+.25);o.connect(g);g.connect(MUS.g);o.start(t0);o.stop(t0+.3)}
function mNoise(t0,type,f,v,d){const s2=src(),fl=bq(type,f,.8),g=ac.createGain();g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0001,t0+d);s2.connect(fl);fl.connect(g);g.connect(MUS.g);s2.start(t0,Math.random()*1.5,d+.05)}
function musicTick(dt){if(!ac)return;const want=running&&game==='lobby'&&levelOf(pos.y)===LOBBY_L?1:0;
  if(!MUS.g){MUS.g=ac.createGain();MUS.g.gain.value=0;MUS.lp=bq('lowpass',2400,.4);MUS.lp.connect(MUS.g);MUS.g.connect(master);MUS.next=ac.currentTime+.2;
    const c=src();c.loop=true;const hp=bq('highpass',2500,.4),cg=ac.createGain();cg.gain.value=.012;c.connect(hp);hp.connect(cg);cg.connect(MUS.g);c.start()}
  MUS.g.gain.setTargetAtTime(want*.3,ac.currentTime,want?1.2:.4);if(!want&&MUS.g.gain.value<.005){MUS.next=ac.currentTime+.2;return}
  const half=60/74/2;while(MUS.next<ac.currentTime+.35){const st=MUS.step++,b=st%8,ch=CHORDS[Math.floor(st/8)%4],t0=MUS.next+(b%2?half*.12:0);
    if(b===0)ch.forEach((n,i)=>epiano(mtof(n),t0+i*.018,2.6,.05));if(b===5)ch.slice(1).forEach((n,i)=>epiano(mtof(n),t0+i*.015,1.2,.03));
    if(b===0)mBass(mtof(ch[0]-12),t0,1.4);if(b===3)mBass(mtof(ch[0]-5),t0,.5);if(b===6)mBass(mtof(ch[0]-12),t0,.7);
    if(b===0||b===4)mKick(t0);if(b===2||b===6)mNoise(t0,'bandpass',1700,.05,.12);mNoise(t0,'highpass',7500,b%2?.012:.022,.04);
    if(b%2&&Math.random()<.4)epiano(mtof(ch[Math.random()*4|0]+12+(Math.random()<.5?2:0)),t0,.6,.03);MUS.next+=half}}
const monBody=()=>MAK[monKind];
let NIGHT=false;const _ac=new THREE.Color(),_ac2=new THREE.Color();
function setNight(on){NIGHT=on;NV.intensity=on?1.25:0;atmo(1)}
// fog, sky light and exposure blend toward the look of the floor you are on (or red night vision for the creature)
// GPU memory: textures that only maps you are not on use are freed; they upload again by themselves when you come back.
// Keeps the Quest to about one map's worth of textures however many maps you visit.
const TEXK=new Map();G.forEach((g,l)=>g.traverse(o=>{if(!o.material)return;for(const m of[].concat(o.material))for(const k of['map','normalMap','roughnessMap','metalnessMap','bumpMap','alphaMap'])if(m[k]&&m[k].isTexture){if(!TEXK.has(m[k]))TEXK.set(m[k],new Set());TEXK.get(m[k]).add(LV[l].m)}}));
let texKey=null,texT=0;function texGC(dt){texT-=dt;if(texT>0)return;texT=1;const k=LV[levelOf(pos.y)].m;if(k===texKey)return;texKey=k;for(const[tx,ks]of TEXK)if(!ks.has(k))tx.dispose()}
let skyDay=null;
function atmo(dt){const al=levelOf(pos.y),day=game==='sandbox'&&LV[al].sky?SUNSET[themeOf(al)]:null,T=day||THL(al),k=Math.min(1,dt*3);
  const dOn=game==='sandbox';if(dOn!==skyDay){skyDay=dOn;for(const D of SKYD){for(const o of D.night)o.visible=!dOn;for(const o of D.day)o.visible=dOn}}
  SUN.intensity+=((day&&!NIGHT?day.sun:0)-SUN.intensity)*k;texGC(dt);
  _ac.setHex(NIGHT?0x1a0303:T.fog);scene.fog.color.lerp(_ac,k);scene.background.copy(scene.fog.color);
  scene.fog.density+=((NIGHT?.05:T.fd)-scene.fog.density)*k;HEMI.intensity+=((NIGHT?.15:T.hi)-HEMI.intensity)*k;
  HEMI.color.lerp(_ac2.setHex(T.sky),k);HEMI.groundColor.lerp(_ac2.setHex(T.gnd),k);MOON.intensity+=((NIGHT?0:(T.moon||0))-MOON.intensity)*k;renderer.toneMappingExposure+=((NIGHT?1.3:T.exp)-renderer.toneMappingExposure)*k}

/* noise pulses: the creature player sees where survivors make sound */
const RINGS=[];{const rg=new THREE.RingGeometry(.92,1,48);rg.rotateX(-Math.PI/2);
  for(let i=0;i<10;i++){const m=new THREE.Mesh(rg,new THREE.MeshBasicMaterial({color:0xff2a1a,transparent:true,opacity:0,depthTest:false,depthWrite:false,fog:false,blending:THREE.AdditiveBlending}));m.renderOrder=990;m.visible=false;scene.add(m);RINGS.push({m,t:9,r:1})}}
let ringI=0;
function ring(x,y,z,r){const R=RINGS[ringI++%RINGS.length];R.m.position.set(+x,+y+.05,+z);R.t=0;R.r=Math.max(1,+r||3);R.m.visible=true}
function updateRings(dt){for(const R of RINGS){if(R.t>1.4){R.m.visible=false;continue}R.t+=dt;const k=R.t/1.4;R.m.scale.setScalar(.2+k*R.r*.32);R.m.material.opacity=(1-k)*.9}}

/* ---------- rounds ---------- */
function survivorsAlive(){return[MP.id,...MP.players.keys()].filter(id=>id&&id!==monsterId&&!deadSet.has(id))}
function randomSpawn(away,mi=curMap){const W=WALKM[mi]||WALKM[0];
  for(let tries=0;tries<200;tries++){const f=ninfo(W[Math.random()*W.length|0]),x=f.x*S+S/2+(Math.random()-.5)*1.6,z=f.z*S+S/2+(Math.random()-.5)*1.6,y=groundAt(f.l,x,z);
    if(colliders.some(b=>b.l===f.l&&x>b.x0-.7&&x<b.x1+.7&&z>b.z0-.7&&z<b.z1+.7))continue;
    if(away&&tries<150&&away.some(a=>Math.abs(a.y-y)<1&&Math.hypot(a.x-x,a.z-z)<18))continue;
    return{x,y,z,yaw:Math.random()*Math.PI*2-Math.PI}}
  const f=ninfo(W[0]);return{x:f.x*S+S/2,y:LY[f.l],z:f.z*S+S/2,yaw:0};
}
function teleport(p,yw){pos.set(p.x,p.y,p.z);curFloor=levelOf(p.y);vel.x=vel.z=0;hidden=null;camLerp=0;if(yw!==undefined)yaw=yw;if(inVR)vrPending=true;else camera.position.set(pos.x,pos.y+camH,pos.z)}
function setMonsterLook(on){setNight(on);setApeLook(LA,myColor,'',myCreator,myGold);for(const b of[MA,...Object.values(MAK)])b.g.visible=on&&inVR&&b===monBody();if(on)LA.g.visible=false}
function beginPressed(){
  if(game!=='lobby'){mpStatus('A round is already running.');return}
  if(mpOn()&&MP.players.size>0){if(MP.host)hostStart();else{mpSend({t:'begin'});mpStatus('Asking the host to start...')}}
  else mpStatus(mpOn()?'You need at least 2 players to begin. Share your room code with a friend.':'You need at least 2 players to begin. Type a ROOM CODE and press JOIN, and get a friend to join the same code.');
}
function startSolo(){
  clearGore();game='play';soloAI=true;myRole='survivor';deadSet.clear();for(const s of spots){s.restore();s.ripT=-1}
  curMap=myVote>=0?myVote:Math.random()*MAPS.length|0;monKind=0;clearNPCs();const me=randomSpawn(),mon=randomSpawn([me]);teleport(me,me.yaw);
  Object.assign(M,{x:mon.x,y:mon.y,z:mon.z,lift:0,h:mon.yaw,state:'wander',target:null,heard:99,searchT:0,ripSpot:null,windup:0});M.g.position.set(M.x,M.y,M.z);M.g.visible=true;
  mpStatus('Playing alone on '+MAPS[curMap].short+'. The creature is awake.');showFloor(MAPS[curMap].name+'. It is awake. Stay quiet.');
}
function hostStart(){const ids=[MP.id,...MP.players.keys()],mon=nextMonster(ids),mi=pickMap(),spawns={},kind=mon===MP.id?myMon:((MP.players.get(mon)||{}).mon|0);
  const ms=randomSpawn(null,mi);spawns[mon]=ms;const taken=[ms];
  for(const id of ids){if(id===mon)continue;const sp=randomSpawn(taken,mi);spawns[id]=sp;taken.push(sp)}
  for(const k in spawns){const v=spawns[k];spawns[k]={x:+v.x.toFixed(2),y:v.y,z:+v.z.toFixed(2),yaw:+v.yaw.toFixed(2)}}
  mpBroadcast({t:'start',monster:mon,dur:ROUND_LEN,spawns,map:mi,kind,rot:ROT.list,rotI:ROT.i,from:MP.id});startRound(mon,ROUND_LEN,spawns,mi,kind)}
function startRound(mon,dur,spawns,map,kind){
  monKind=Math.max(0,Math.min(4,kind|0));clearNPCs();HOLD.v=null;HOLD.pull=null;MP.endWait=0;curMap=voteOf(map)<0?0:voteOf(map);clearGore();monsterId=mon;game='play';soloAI=false;roundT=dur;deadSet.clear();eliminatedT=0;grabHand=null;
  for(const s of spots){s.restore();s.ripT=-1}
  untear(LA);LA.g.visible=inVR;for(const P of MP.players.values())untear(P.ape);
  myRole=mon===MP.id?'monster':'survivor';
  const sp=(spawns&&spawns[MP.id])||randomSpawn();
  if(myRole==='monster'){teleport(sp,sp.yaw);setMonsterLook(true);flashOn=false;M.g.visible=false;RM.g.visible=false;showFloor(MAPS[curMap].short+': you are '+MONSTERS[monKind].name+'. Red night vision shows the dark. Hunt them.')}
  else{teleport(sp,sp.yaw);setMonsterLook(false);flashOn=true;const P=MP.players.get(mon);showFloor(MAPS[curMap].short+': '+(P?P.name:'Someone')+' is '+MONSTERS[monKind].name+'. Survive '+fmt(dur)+'.')}
  mpStatus('Round running.');
}
function hostCheck(){if(!MP.host||game!=='play'||soloAI)return;const ids=[MP.id,...MP.players.keys()];if(!ids.includes(monsterId)){hostEnd('survivors');return}if(survivorsAlive().length===0){if(MP.endWait>0)return;if(HOLD.v){MP.endWait=10;return}hostEnd('monster')}}
function hostEnd(w){mpBroadcast({t:'end',win:w,from:MP.id});endRound(w)}
function endRound(w){if(game!=='play')return;if(HOLD.v)holdEnd();game='over';overT=7;showFloor(w==='monster'?'The creature got everyone.':'The survivors made it.');rumble(.4,.4,300)}
function toLobby(){
  clearNPCs();monKind=0;HOLD.v=null;HOLD.pull=null;MP.endWait=0;clearGore();game='lobby';myRole='survivor';soloAI=false;deadSet.clear();eliminatedT=0;monsterId='';
  for(const s of spots){s.restore();s.ripT=-1}
  untear(LA);LA.g.visible=inVR;for(const P of MP.players.values())untear(P.ape);
  setMonsterLook(false);flashOn=true;M.g.visible=false;RM.g.visible=false;for(const A of M.arms)A.sh.visible=true;teleport(SPAWN,SPAWN_YAW);
  mpStatus(MP.peer?'Back in the lobby. Vote for a map and press BEGIN GAME.':'Offline. Type a ROOM CODE and press JOIN. A round needs at least 2 players.');showFloor('Back in the lobby.');
}
function cheeseSound(p){if(!ac)return;if(sfx('gore',1,0,null,.7)){sfx('gore',.7,0,null,.95);return}const t0=ac.currentTime,o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(140,t0);o.frequency.exponentialRampToValueAtTime(45,t0+1.4);
  const f=bq('lowpass',600,6);o.connect(f);env(f,.25,.05,1.4,t0).connect(out(.5));o.start(t0);o.stop(t0+1.6);
  const s=src(),f2=bq('bandpass',900,2);s.connect(f2);env(f2,.2,.01,.5,t0).connect(out(.4));s.start(t0,0,.6)}
function eliminate(v,byMe){
  if(game!=='play'||deadSet.has(v))return;deadSet.add(v);
  const gh=grabHand,follow=()=>{if(byMe&&gh)return gh.last;if(byMe){camera.getWorldPosition(fv);camera.getWorldDirection(dT);return fv.addScaledVector(dT,.8)}
    if(M.g.visible){M.head.getWorldPosition(fv);return fv}camera.getWorldPosition(fv);return fv};
  if(v===MP.id){hidden=null;myRole='ghost';eliminatedT=2.8;scream();rumble(1,1,900);screenSplat();if(inVR)tearApart(LA,follow);else{camera.getWorldPosition(fv);bleed(fv.x,fv.y-.4,fv.z,140,3);wallSplatAround(fv)}showFloor('You were torn apart.')}
  else{const P=MP.players.get(v);if(P&&P.init)tearApart(P.ape,follow)}
  if(MP.host)hostCheck();
}
function grabNow(id,h){if(grabCD>0)return;grabCD=1.2;grabHand=h;hapt('left',1,140);hapt('right',1,140);mpSend({t:'grab',victim:id});eliminate(id,true)}
function monsterGrabVR(){
  if(myRole!=='monster'||!inMatch()||monKind!==0){HOLD.gw.left=HOLD.gw.right=false;return}
  const edge={};for(const k of['left','right']){const h=hands[k],g=!!(h&&h.grip&&h.gripIn>.6);edge[k]=g&&!HOLD.gw[k];HOLD.gw[k]=g}
  if(!HOLD.v){if(grabCD>0)return;for(const k of['left','right']){if(!edge[k])continue;const h=hands[k];
      for(const P of allTargets()){if(!P.ape)continue;if(apeGrabPoints(P.ape).some(o=>o.distanceTo(h.last)<.32)){netSend({t:'hold',victim:P.id,hk:k});holdStart(P.id,k);return}}}return}
  const hk=HOLD.hk,fk=hk==='left'?'right':'left',hH=hands[hk],fH=hands[fk];
  if(!hH||!hH.grip||hH.gripIn<.3){sendDrop();return}
  const A=holdApe(HOLD.v);if(!A)return;
  if(!HOLD.pull){if(fH&&edge[fk]){let best=null,bd=.3;for(const[part,p]of partPoints(A)){const d=p.distanceTo(fH.last);if(d<bd){bd=d;best=part}}
      if(best){HOLD.pull={part:best,d0:fH.last.distanceTo(hH.last)};netSend({t:'pull',victim:HOLD.v,part:best});hapt(fk,.6,60)}}}
  else{if(!fH||!fH.grip||fH.gripIn<.3){HOLD.pull=null;netSend({t:'pull',victim:HOLD.v,part:''});return}
    const d=fH.last.distanceTo(hH.last)-HOLD.pull.d0;hapt(fk,Math.min(1,Math.max(.1,d*3)),20);
    if(d>.3){const part=HOLD.pull.part;HOLD.pull=null;netSend({t:'part',victim:HOLD.v,part,fk});ripNow(HOLD.v,part,fk);hapt(fk,1,200);hapt(hk,1,200)}}
}
function monsterRip(s){if(s.ripT>=0)return;const i=spots.indexOf(s);s.ripT=0;ripSound();mpSend({t:'rip',i});
  for(const P of MP.players.values())if(P.st&&P.st.hid===i&&!deadSet.has(P.id)&&!HOLD.v){netSend({t:'hold',victim:P.id,hk:'right'});holdStart(P.id,'right');break}}
function spotPrompt(key){
  if(myRole==='ghost')return'';
  if(myRole==='monster'&&inMatch()&&monKind!==0)return monKind===4?(HOLD.v?(inVR?'Pull the trigger to rip a piece off':key+' or click — rip a piece off · Q — drop them'):(inVR?'Aim your rope hand and pull the trigger to throw the lasso':key+' or click — throw the lasso')):inVR?['','Swing your sword arms through them. Your head blade cuts too','Pull the trigger on your gun hand','Hold the trigger on your flamethrower'][monKind]:['',key+' or click — swing your swords','Click or '+key+' — shoot','Hold click or '+key+' — burn'][monKind];
  if(myRole==='monster'&&inMatch()){if(HOLD.v)return inVR?'Hold on, grab an arm, the head or the legs with your other hand and PULL':key+' — tear off a piece · Q — drop them';
    return nearSpot?key+' — tear it open':inVR?'Squeeze grip on a survivor to pick them up':key+' — pick up a survivor in front of you'}
  return nearSpot?key+' — '+nearSpot.label:'';
}
function mpLine(){
  const mic=VC.mic?(VC.muted?' · mic muted':VC.lvl>.045?' · talking':' · mic on'):'';
  if(game==='play'&&!soloAI){const a=survivorsAlive().length;return fmt(Math.max(0,roundT))+' left · '+a+' survivor'+(a===1?'':'s')+(myRole==='monster'?' · you are the creature':myRole==='ghost'?' · watching':'')+mic}
  if(game==='lobby'&&MP.peer)return'Room '+MP.code+' · '+(MP.players.size+1)+' in the lobby'+mic;
  return mic.slice(3);
}
const mpInfoEl=document.getElementById('mpInfo');
function mpFrame(dt){
  if(MP.peer){MP.hbT=(MP.hbT||0)-dt;if(MP.hbT<=0){MP.hbT=2;
    if(MP.host&&MP.id){const pings={};for(const P of MP.players.values())pings[P.id]=P.ping||0;mpBroadcast({t:'ping',ts:performance.now(),pings,from:MP.id});
      for(const P of [...MP.players.values()])if(P.seen!==undefined&&t-P.seen>12){const c=MP.conns.get(P.id);try{c&&c.close()}catch(e){}mpDrop(P.id)}}
    else if(MP.hostConn&&MP.hostConn.open&&MP.hostSeen!==undefined&&t-MP.hostSeen>12)hostLost();
    termDraw()}}
  termFrame(dt);cosFrame(dt);btnFrame(dt);updateRings(dt);if(grabCD>0)grabCD-=dt;
  for(const s of spots)if(s.ripT>=0&&s.ripT<1.2){s.ripT+=dt;ripAnim(s,Math.min(1,s.ripT/.8))}
  if(eliminatedT>0){eliminatedT-=dt;if(eliminatedT<=0){untear(LA);LA.g.visible=inVR;showFloor('You are a ghost now. Nobody can see you.')}}
  if(game==='over'){overT-=dt;if(overT<=0)toLobby()}
  if(game==='play'&&!soloAI){roundT-=dt;if(MP.host&&roundT<=0)hostEnd('survivors');
    if(myRole==='survivor'&&running&&curNoise>0){mpNoiseT-=dt;if(mpNoiseT<=0){mpNoiseT=.5;hear(curNoise)}}}
  updateRemotes(dt);
  if(game==='play'&&!soloAI&&myRole!=='monster')driveRemoteMonster(dt);
  if(mpOn()){mpSendT-=dt;if(mpSendT<=0){mpSendT=1/15;mpTick()}}
  if(mpInfoEl)mpInfoEl.textContent=mpLine();
}
for(const s of spots)s.ripT=-1;

/* ---------- audio ---------- */
let ac,master,rev,humG,noiseBuf;
function initAudio(){
  if(ac){ac.resume();return}
  try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){return}
  master=ac.createGain();master.gain.value=.9;master.connect(ac.destination);
  rev=ac.createConvolver();const len=ac.sampleRate*3|0,ib=ac.createBuffer(2,len,ac.sampleRate);
  for(let ch=0;ch<2;ch++){const d=ib.getChannelData(ch);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
  rev.buffer=ib;const rg=ac.createGain();rg.gain.value=.45;rev.connect(rg);rg.connect(master);
  noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);{const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
  const dlp=ac.createBiquadFilter();dlp.type='lowpass';dlp.frequency.value=160;dlp.Q.value=4;
  const dg=ac.createGain();dg.gain.value=.06;dlp.connect(dg);dg.connect(master);dg.connect(rev);
  [41.2,41.55,55.1].forEach(f=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.value=f;o.connect(dlp);o.start()});
  const lfo=ac.createOscillator();lfo.frequency.value=.06;const lg=ac.createGain();lg.gain.value=90;lfo.connect(lg);lg.connect(dlp.frequency);lfo.start();
  const n=ac.createBufferSource();n.buffer=noiseBuf;n.loop=true;const bp=ac.createBiquadFilter();bp.type='bandpass';bp.frequency.value=300;bp.Q.value=.6;
  const ng=ac.createGain();ng.gain.value=.03;n.connect(bp);bp.connect(ng);ng.connect(master);n.start();
  const h=ac.createOscillator();h.type='sawtooth';h.frequency.value=120;const hl=ac.createBiquadFilter();hl.type='lowpass';hl.frequency.value=650;
  humG=ac.createGain();humG.gain.value=0;h.connect(hl);hl.connect(humG);humG.connect(master);h.start();
  initMonsterAudio();preloadSamples();
}
let mPan,mBreath,mFilt,staticG,hbT=0,growlT=6;
function initMonsterAudio(){
  mPan=ac.createPanner();mPan.panningModel='HRTF';mPan.distanceModel='inverse';mPan.refDistance=1.5;mPan.rolloffFactor=1.5;mPan.maxDistance=60;
  mPan.connect(master);const w=ac.createGain();w.gain.value=.5;mPan.connect(w);w.connect(rev);
  const n=ac.createBufferSource();n.buffer=noiseBuf;n.loop=true;mFilt=bq('bandpass',520,5);n.connect(mFilt);
  mBreath=ac.createGain();mBreath.gain.value=.2;mFilt.connect(mBreath);mBreath.connect(mPan);n.start();
  const lfo=ac.createOscillator();lfo.frequency.value=.45;const lg=ac.createGain();lg.gain.value=.18;lfo.connect(lg);lg.connect(mBreath.gain);lfo.start();
  const gur=ac.createOscillator();gur.type='sawtooth';gur.frequency.value=48;const gl=bq('lowpass',240,6),gg=ac.createGain();gg.gain.value=.22;gur.connect(gl);gl.connect(gg);gg.connect(mPan);gur.start();
  const v=ac.createOscillator();v.frequency.value=7;const vg=ac.createGain();vg.gain.value=9;v.connect(vg);vg.connect(gur.frequency);v.start();
  const s=ac.createBufferSource();s.buffer=noiseBuf;s.loop=true;const hp=bq('highpass',1600,.7);staticG=ac.createGain();staticG.gain.value=0;s.connect(hp);hp.connect(staticG);staticG.connect(master);s.start();
}
function setP(n,x,y,z){if(n.positionX){n.positionX.value=x;n.positionY.value=y;n.positionZ.value=z}else n.setPosition(x,y,z)}
const fwd=new THREE.Vector3(),cwp=new THREE.Vector3();
function audio3D(){
  if(!mPan)return;const L=ac.listener,c=camera.getWorldPosition(cwp);camera.getWorldDirection(fwd);
  if(L.forwardX){setP(L,c.x,c.y,c.z);L.forwardX.value=fwd.x;L.forwardY.value=fwd.y;L.forwardZ.value=fwd.z;L.upX.value=0;L.upY.value=1;L.upZ.value=0}
  else{L.setPosition(c.x,c.y,c.z);L.setOrientation(fwd.x,fwd.y,fwd.z,0,1,0)}
  setP(mPan,M.x,M.g.visible?M.y+.9:-500,M.z);monFeet();
}
let mfX=null,mfZ=0,mfS=0;
function monFeet(){if(!M.g.visible){mfX=null;return}if(mfX===null){mfX=M.x;mfZ=M.z;return}const d=Math.hypot(M.x-mfX,M.z-mfZ);mfX=M.x;mfZ=M.z;if(d>1.5)return;
  mfS+=d;const stride=monKind===0?.95:1.25;if(mfS<stride)return;mfS=0;monStep(Math.min(1,d*30))}
function monStep(sp){if(!ac||!mPan)return;const r=.9+Math.random()*.2;
  if(monKind===0){// the Hollow: a heavy wet squelch, a meaty slap under it and a low thud
    if(!sfx('hstep',1.5+sp*.5,0,mPan,.8*r)){const t0=ac.currentTime,s=src(),f=bq('lowpass',700,2);s.connect(f);env(f,.9,.01,.25,t0).connect(mPan);s.start(t0,Math.random()*1.5,.3)}
    sfx('gore',.55,0,mPan,.5+Math.random()*.15)}
  else{const l=levelOf(M.y),sf=surfAt(l,M.x,M.z),b=surfSample(sf,l);if(b)playStep(b,1.6,0,.7*r,mPan)}
  const t0=ac.currentTime,k=ac.createOscillator();k.frequency.setValueAtTime(monKind===0?70:85,t0);k.frequency.exponentialRampToValueAtTime(34,t0+.18);env(k,.6,.004,.2,t0).connect(mPan);k.start(t0);k.stop(t0+.25)}
function env(node,peak,a,d,t0){const g=ac.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(peak,t0+a);g.gain.exponentialRampToValueAtTime(.0001,t0+a+d);node.connect(g);return g}
function src(){const s=ac.createBufferSource();s.buffer=noiseBuf;return s}
function bq(type,f,q){const b=ac.createBiquadFilter();b.type=type;b.frequency.value=f;b.Q.value=q;return b}
function out(wet=.6,pan=0){const p=ac.createStereoPanner?ac.createStereoPanner():ac.createGain();if(p.pan)p.pan.value=pan;p.connect(master);const w=ac.createGain();w.gain.value=wet;p.connect(w);w.connect(rev);return p}
function scrape(sp){if(!mPan)return;const t0=ac.currentTime,s=src(),f=bq('bandpass',600+Math.random()*500,1.4);s.connect(f);env(f,.18+sp*.08,.01,.28,t0).connect(mPan);s.start(t0,Math.random()*1.5,.35);
  const k=ac.createOscillator();k.frequency.value=60;env(k,.25,.005,.15,t0).connect(mPan);k.start(t0);k.stop(t0+.25)}
// real recorded sounds (CC0, downloaded into assets/sounds by tools/get_assets.py) play when they're there; otherwise the built-in synth sounds do
function sfx(kind,vol=1,pan=0,dest,rate){if(!ac)return false;const b=sample(kind);if(!b)return false;const s=ac.createBufferSource();s.buffer=b;
  s.playbackRate.value=rate||(.93+Math.random()*.14);const g=ac.createGain();g.gain.value=vol;s.connect(g);g.connect(dest||out(.45,pan));s.start();return true}
function preloadSamples(){if(!ac||!ASSETS.sounds)return;for(const k in ASSETS.sounds)for(const it of ASSETS.sounds[k])if(!it.buf&&!it.dec){it.dec=1;ac.decodeAudioData(it.data.slice(0),b=>it.buf=b,()=>{})}}
function screech(){if(!mPan)return;if(sfx('roar',1.2,0,mPan))return;const t0=ac.currentTime,o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(820,t0);o.frequency.exponentialRampToValueAtTime(330,t0+1.3);
  const v=ac.createOscillator();v.frequency.value=31;const vg=ac.createGain();vg.gain.value=70;v.connect(vg);vg.connect(o.frequency);
  const f=bq('bandpass',1300,1.5);o.connect(f);env(f,.7,.04,1.3,t0).connect(mPan);o.start(t0);v.start(t0);o.stop(t0+1.5);v.stop(t0+1.5);
  const s=src(),hf=bq('highpass',2500,.7);s.connect(hf);env(hf,.3,.02,.9,t0).connect(mPan);s.start(t0,0,1)}
function scream(){if(!ac)return;if(sfx('scream',.9))return;const t0=ac.currentTime;
  [300,415,622,880].forEach((f0,i)=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f0,t0);o.frequency.exponentialRampToValueAtTime(f0*.45,t0+1.5);
    const v=ac.createOscillator();v.frequency.value=23+i*4;const vg=ac.createGain();vg.gain.value=f0*.08;v.connect(vg);vg.connect(o.frequency);
    env(o,.22,.01,1.5,t0).connect(out(.6));o.start(t0);v.start(t0);o.stop(t0+1.7);v.stop(t0+1.7)});
  const s=src();env(s,.5,.005,1.4,t0).connect(out(.4));s.start(t0,0,1.6)}
function thump(p){const t0=ac.currentTime;[0,.17].forEach((d,i)=>{const o=ac.createOscillator();o.frequency.setValueAtTime(62,t0+d);o.frequency.exponentialRampToValueAtTime(32,t0+d+.15);env(o,(.25+p*.6)*(i?.6:1),.01,.18,t0+d).connect(master);o.start(t0+d);o.stop(t0+d+.3)})}
function ripSound(){if(!ac)return;const t0=ac.currentTime;screech();rumble(1,.9,700);sfx('crunch',.9,0,null,.9+Math.random()*.2);sfx('splat',1,0,null,.95);if(sfx('gore',1.1,0,null,.8)){sfx('gore',.8,0,null,1.1);return}
  const s=src(),f=bq('lowpass',1800,.8);s.connect(f);env(f,.7,.005,.7,t0).connect(out(.8));s.start(t0,0,.9);
  [420,1130,1870,2650].forEach((fr,i)=>{const o=ac.createOscillator();o.frequency.value=fr*(0.97+Math.random()*.06);env(o,.12/(i+1),.003,1.2,t0+.02).connect(out(.9));o.start(t0);o.stop(t0+1.4)});
  const k=ac.createOscillator();k.frequency.setValueAtTime(90,t0);k.frequency.exponentialRampToValueAtTime(35,t0+.6);env(k,.6,.003,.7,t0).connect(master);k.start(t0);k.stop(t0+.8)}
function goreSound(p){if(!ac)return;const big=Math.random()<.35;if(big)sfx('splat',.8,0,null,.9+Math.random()*.2);if(sfx('gore',.9,0,null,.85+Math.random()*.3))return;const t0=ac.currentTime,o=out(.7,0);
  for(let i=0;i<5;i++){const s=src(),f=bq('bandpass',300+Math.random()*600,1.5);s.connect(f);env(f,.35,.01,.25+Math.random()*.3,t0+i*.09).connect(o);s.start(t0+i*.09,Math.random(),.6)}
  for(let i=0;i<4;i++){const s=src(),f=bq('highpass',2500,.7);s.connect(f);env(f,.4,.001,.05,t0+.05+i*.11).connect(o);s.start(t0+.05+i*.11,Math.random(),.08)}
  const k=ac.createOscillator();k.frequency.setValueAtTime(110,t0);k.frequency.exponentialRampToValueAtTime(40,t0+.6);env(k,.45,.01,.6,t0).connect(o);k.start(t0);k.stop(t0+.8)}
let snapT=0;function snapSound(){if(!ac||t-snapT<.05)return;snapT=t;if(sfx('crunch',.8,(Math.random()-.5),null,.9+Math.random()*.3))return;if(sfx('snap',.7,(Math.random()-.5)))return;const t0=ac.currentTime,s=src(),f=bq('bandpass',900+Math.random()*900,3);s.connect(f);env(f,.18,.002,.12,t0).connect(out(.4,(Math.random()-.5)));s.start(t0,Math.random(),.15)}
function doorCreak(){if(!ac)return;if(sfx('door',.7))return;const t0=ac.currentTime,o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(320,t0);o.frequency.linearRampToValueAtTime(240,t0+.5);
  const f=bq('bandpass',1100,9);o.connect(f);env(f,.08,.05,.5,t0).connect(out(.3));o.start(t0);o.stop(t0+.7)}
// footsteps: a heel strike then a toe roll, shaped by the surface you are on (tile, school lino, wet concrete, carpet). Real recordings are used if downloaded.
const SURFSND=[{f:2600,q:.9,body:90,click:.5,tail:.07},{f:3200,q:1.1,body:110,click:.6,tail:.05,squeak:.08},{f:1500,q:.8,body:80,click:.3,tail:.09},{f:650,q:.7,body:70,click:.05,tail:.04},{f:1900,q:1,body:95,click:.35,tail:.05,squeak:.05},{f:900,q:.6,body:55,click:.04,tail:.14},{f:1600,q:.8,body:80,click:.45,tail:.12},{f:2300,q:1,body:100,click:.5,tail:.08},{f:2000,q:.9,body:90,click:.42,tail:.05}];
const surfSnd=()=>SURFSND[themeOf(levelOf(pos.y))]||SURFSND[0];
// surface under a point, for footsteps and hand taps: 0 hospital 1 school 2 drains 3 lobby 4 sandbox 5 fields 6 caves 7 warehouse 8 city
const SURFK=[['tile','tile'],['tile','tile'],['conc','conc'],['wood','carpet'],['conc','conc'],['grass','mud'],['stone','gravel'],['conc','metal'],['conc','conc']];
function surfAt(l,x,z){const c=at(l,Math.floor(x/S),Math.floor(z/S));if(c==='w')return'water';const k=SURFK[themeOf(l)]||SURFK[0];return k[c===','?1:0]}
// a real recorded step for a surface (falls back to the map's old step, then to nothing)
function surfSample(surf,l){return sample('st'+surf)||(surf==='carpet'?sample('stwood'):null)||sample('step'+themeOf(l))}
function playStep(buf,gain,pan,rate,dest,lp){const s=ac.createBufferSource();s.buffer=buf;s.playbackRate.value=rate;const g=ac.createGain();g.gain.value=gain;let n=s;
  if(lp){const f=bq('lowpass',lp,.7);s.connect(f);n=f}n.connect(g);g.connect(dest||out(.35,pan));s.start();return s}
let stepAlt=0;
function sample(kind){const L=ASSETS.sounds&&ASSETS.sounds[kind];if(!L||!L.length||!ac)return null;const k=L[Math.random()*L.length|0];if(!k.buf&&!k.dec){k.dec=1;ac.decodeAudioData(k.data.slice(0),b=>k.buf=b,()=>{})}return k.buf||null}
function playSample(buf,gain,pan,rate){const s=ac.createBufferSource();s.buffer=buf;s.playbackRate.value=rate;const g=ac.createGain();g.gain.value=gain;s.connect(g);g.connect(out(.35,pan));s.start()}
function footstep(hard,soft){
  if(!ac)return;const T=surfSnd(),t0=ac.currentTime,v=(hard?1:soft?.35:.65)*(.85+Math.random()*.3),pan=(stepAlt^=1)?-.12:.12;
  const l0=levelOf(pos.y),sf=surfAt(l0,pos.x,pos.z),smp=sf==='water'?(sample('stwater')||sample('splash')):surfSample(sf,l0);
  if(smp)playStep(smp,v*(sf==='carpet'?.5:.9),pan,.92+Math.random()*.16,null,sf==='carpet'?900:0);
  else{
    // heel: a soft low thump plus a short bright click
    const k=ac.createOscillator();k.frequency.setValueAtTime(T.body*(1+Math.random()*.15),t0);k.frequency.exponentialRampToValueAtTime(T.body*.55,t0+.08);env(k,.22*v,.003,.09,t0).connect(out(.25,pan));k.start(t0);k.stop(t0+.12);
    if(T.click>0){const c=src(),f=bq('bandpass',T.f*(.85+Math.random()*.3),T.q);c.connect(f);env(f,.25*v*T.click,.001,T.tail,t0).connect(out(.4,pan));c.start(t0,Math.random()*1.5,.12)}
    const sc=src(),f2=bq('lowpass',T.f*.45,.7);sc.connect(f2);env(f2,.12*v,.004,.06,t0).connect(out(.3,pan));sc.start(t0,Math.random()*1.5,.1);
    // toe: quieter, a little later
    const t1=t0+.07+Math.random()*.03,c2=src(),f3=bq('bandpass',T.f*1.2,T.q);c2.connect(f3);env(f3,.1*v*Math.max(.2,T.click),.002,.05,t1).connect(out(.35,pan));c2.start(t1,Math.random()*1.5,.08);
    if(T.squeak&&Math.random()<T.squeak){const o=ac.createOscillator();o.frequency.setValueAtTime(2200+Math.random()*900,t0+.05);o.frequency.linearRampToValueAtTime(3100,t0+.13);env(o,.03*v,.01,.08,t0+.05).connect(out(.3,pan));o.start(t0+.05);o.stop(t0+.2)}}
  if(onWater()){const s3=src(),f4=bq('lowpass',1100+Math.random()*600,1.2);s3.connect(f4);env(f4,.38*v,.006,.3,t0).connect(out(.5,pan));s3.start(t0,Math.random()*1.5,.4);
    const s4=src(),f5=bq('bandpass',2600,3);s4.connect(f5);env(f5,.08*v,.04,.25,t0+.05).connect(out(.5,pan));s4.start(t0+.05,Math.random()*1.5,.35)}
  if(hard)rumble(0,.1,35);
}
function lightPop(){if(!ac)return;const t0=ac.currentTime,s=src(),f=bq('highpass',1400,.8);s.connect(f);env(f,.22,.002,.3,t0).connect(out(.8));s.start(t0,0,.4)}
const EVENTS={
  bang(){const t0=ac.currentTime,o=out(1.2,Math.random()*2-1),s=src(),f=bq('lowpass',380,1);s.connect(f);env(f,.35,.005,1.1,t0).connect(o);s.start(t0,0,1.3);
    const k=ac.createOscillator();k.frequency.setValueAtTime(70,t0);k.frequency.exponentialRampToValueAtTime(38,t0+1.2);env(k,.4,.005,1.3,t0).connect(o);k.start(t0);k.stop(t0+1.5);rumble(.9,.4,450)},
  creak(){const t0=ac.currentTime,o=out(1,Math.random()*2-1),k=ac.createOscillator();k.type='sawtooth';k.frequency.setValueAtTime(230,t0);k.frequency.linearRampToValueAtTime(140,t0+1.6);
    const v=ac.createOscillator();v.frequency.value=17;const vg=ac.createGain();vg.gain.value=22;v.connect(vg);vg.connect(k.frequency);
    const f=bq('bandpass',950,7);k.connect(f);env(f,.12,.25,1.4,t0).connect(o);k.start(t0);v.start(t0);k.stop(t0+2);v.stop(t0+2)},
  whisper(){const t0=ac.currentTime,o=out(.8,Math.random()<.5?-.9:.9),s=src(),f=bq('bandpass',2400,3);s.connect(f);
    const am=ac.createGain();am.gain.value=0;f.connect(am);const l=ac.createOscillator();l.type='square';l.frequency.value=6.5;const lg=ac.createGain();lg.gain.value=.5;l.connect(lg);lg.connect(am.gain);
    env(am,.12,.6,2.2,t0).connect(o);s.start(t0,0,3);l.start(t0);l.stop(t0+3)},
  drip(){const t0=ac.currentTime,o=out(1.1,Math.random()*2-1);for(let i=0;i<4;i++){const k=ac.createOscillator();k.frequency.setValueAtTime(1400+Math.random()*600,t0+i*.7);k.frequency.exponentialRampToValueAtTime(500,t0+i*.7+.06);env(k,.06,.002,.08,t0+i*.7).connect(o);k.start(t0+i*.7);k.stop(t0+i*.7+.15)}},
  blackout(){const pl=levelOf(pos.y),c=lights.filter(L=>L.l===pl&&!L.broken&&!L.dead);if(!c.length)return;
    let best=c[0],bd=1e9;c.forEach(L=>{const d=Math.hypot(L.x-pos.x,L.z-pos.z);if(d<bd){bd=d;best=L}});
    best.dead=3+Math.random()*5;lightPop();rumble(.2,.6,140)}
};
const EV=Object.keys(EVENTS);let evT=10;

/* ---------- player ---------- */
const pos=new THREE.Vector3(SPAWN.x,SPAWN.y,SPAWN.z),vel={x:0,z:0};
const SPAWN_YAW=.1;let yaw=SPAWN_YAW,pitch=0,bob=0,lastStep=0,stam=1,running=false,locked=false,everLocked=false,t=0;
let crouch=false,hidden=null,nearSpot=null,camH=1.62,camLerp=0,curNoise=0,survive=0,dying=0,fxP=0,curFloor=-1;
camera.position.set(pos.x,pos.y+1.62,pos.z);
function collide(p,l,R=.35){const fr=LV[l]&&LV[l].custom?labFloor(p.x,p.z):0;
  for(let it=0;it<2;it++){
    const gx=Math.floor(p.x/S),gz=Math.floor(p.z/S),boxes=[];
    for(let dz=-1;dz<=1;dz++)for(let dx=-1;dx<=1;dx++)if(isWall(l,gx+dx,gz+dz))boxes.push({x0:(gx+dx)*S,x1:(gx+dx+1)*S,z0:(gz+dz)*S,z1:(gz+dz+1)*S});
    for(const b of colliders)if(b.l===l&&!((b.y||0)>fr+1.2)&&b.h>fr+.25&&p.x>b.x0-2&&p.x<b.x1+2&&p.z>b.z0-2&&p.z<b.z1+2)boxes.push(b);
    for(const b of boxes){
      const cx=Math.max(b.x0,Math.min(p.x,b.x1)),cz=Math.max(b.z0,Math.min(p.z,b.z1)),dx=p.x-cx,dz=p.z-cz,d2=dx*dx+dz*dz;
      if(d2<R*R){const d=Math.sqrt(d2);if(d>1e-5){p.x+=dx/d*(R-d);p.z+=dz/d*(R-d)}else{p.x+=R}}
    }
  }
}
Object.assign(M,{x:MSPAWN.x,y:MSPAWN.y,z:MSPAWN.z,h:Math.PI});M.g.position.set(M.x,M.y,M.z);M.g.visible=false;

/* ---------- input ---------- */
const keys={};
addEventListener('keydown',e=>{keys[e.code]=true;if(e.code==='KeyG'&&!e.repeat)poopKey();if(running&&['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Space'].includes(e.code))e.preventDefault();
  if(!running||e.repeat)return;if(e.code==='KeyF')toggleFlash();if(e.code==='KeyC')toggleCrouch();if(e.code==='KeyE')interact();if(e.code==='KeyM')micToggle();if(e.code==='KeyQ'&&myRole==='monster'&&HOLD.v)sendDrop()});
function toggleCrouch(){if(hidden)return;crouch=!crouch;crouchBtn.classList.toggle('on',crouch)}
function interact(){
  if(!inVR&&TERM.aim){termPress(TERM.aim);return}
  if(!inVR&&COS.aim){equipCos(COS.aim);return}
  if(!inVR&&BTN.aim){pressBtn(BTN.aim);return}
  if(!inVR&&labInteract())return;
  if(myRole==='ghost'||eliminatedT>0)return;
  if(myRole==='monster'&&inMatch()){
    if(monKind!==0&&!inVR){if(monKind!==3)monsterAttack();return}
    if(HOLD.v&&!inVR){deskRip();return}
    if(!inVR&&!HOLD.v){let best=null,bd=1.8;camera.getWorldDirection(fv);for(const P of allTargets()){if(!P.st||!P.init||P.id===monsterId||deadSet.has(P.id)||P.st.dead||P.st.hid>=0)continue;const dx=P.hp.x-pos.x,dz=P.hp.z-pos.z,d=Math.hypot(dx,dz);if(d<bd&&Math.abs(P.hp.y-pos.y)<2.2&&(dx*fv.x+dz*fv.z)/(d||1)>.4){bd=d;best=P}}if(best){netSend({t:'hold',victim:best.id,hk:'right'});holdStart(best.id,'right');return}}
    if(nearSpot)monsterRip(nearSpot);return}
  if(hidden){if(M.state==='rip')return;const s=hidden;hidden=null;pos.set(s.ex,s.y,s.ez);collide(pos,s.l);camLerp=.45;doorCreak();curNoise=0;
    if(inVR){placeHead(pos.x,s.y+GT.REST+.05,pos.z);V.set(0,0,0);vhist.length=0;for(const k in hands)hands[k].inited=false}
    if(M.state==='hunt'){M.state='chase';M.heard=0;M.chaseX=pos.x;M.chaseY=pos.y;M.chaseZ=pos.z;M.repath=0}else hear(5);return}
  if(!nearSpot)return;const s=nearSpot;hear(5);doorCreak();
  const seen=M.state==='chase'&&M.heard<2&&Math.hypot(M.x-pos.x,M.z-pos.z)<18&&Math.abs(M.y-pos.y)<2;
  hidden=s;pos.set(s.x,s.y,s.z);yaw=s.yaw;pitch=s.kind==='bed'?.05:0;vel.x=vel.z=0;crouch=false;crouchBtn.classList.remove('on');camLerp=.5;
  if(inVR){rig.rotation.y+=s.yaw-headYaw();placeHead(s.cx,s.y+s.camY,s.cz)}
  if(seen){M.state='hunt';M.ripSpot=s;setTarget(s.ex,s.y,s.ez)}
}
addEventListener('keyup',e=>keys[e.code]=false);
addEventListener('blur',()=>{for(const k in keys)keys[k]=false});
let mdown=false;
canvas.addEventListener('mousedown',()=>{mdown=true;if(running&&!locked&&!isTouch)tryLock();else if(running&&locked&&isMonLocal()&&monKind!==0&&monKind!==3)monsterAttack()});
addEventListener('mouseup',()=>mdown=false);
addEventListener('mousemove',e=>{if(!running||isTouch)return;if(locked||mdown){yaw-=e.movementX*.0022;pitch-=e.movementY*.0022;pitch=Math.max(-1.45,Math.min(1.45,pitch))}});
function tryLock(){try{const p=canvas.requestPointerLock();if(p&&p.catch)p.catch(()=>noLock())}catch(e){noLock()}}
function noLock(){hint.textContent='Click and drag to look · WASD walk · Shift run · C crouch · E hide · F flashlight';showHint()}
document.addEventListener('pointerlockchange',()=>{locked=document.pointerLockElement===canvas;if(locked)everLocked=true;else if(running&&everLocked)pause()});
document.addEventListener('pointerlockerror',noLock);
function toggleFlash(){if(myRole==='monster'&&game==='play')return;flashOn=!flashOn;if(ac){const t0=ac.currentTime,s=src(),f=bq('bandpass',2500,4);s.connect(f);env(f,.2,.001,.04,t0).connect(out(.2));s.start(t0,0,.06)}}

/* touch */
const stickEl=document.getElementById('stick'),knob=document.getElementById('knob'),flashBtn=document.getElementById('flashBtn'),crouchBtn=document.getElementById('crouchBtn'),hideBtn=document.getElementById('hideBtn');
let stick=null,look=null,tIn={x:0,z:0,run:false};
if(isTouch){
  flashBtn.style.display='block';crouchBtn.style.display='block';
  document.getElementById('keys').innerHTML='<span>left thumb</span><span>walk (push far to run)</span><span>right thumb</span><span>look around</span><span>crouch</span><span>it can barely hear you</span><span>hide</span><span>lockers and beds</span><span>light</span><span>flashlight</span>';
  document.getElementById('hint').textContent='Left side to walk · right side to look';
  const tap=(el,fn)=>el.addEventListener('touchstart',e=>{e.stopPropagation();e.preventDefault();if(running)fn()},{passive:false});
  tap(flashBtn,toggleFlash);tap(crouchBtn,toggleCrouch);tap(hideBtn,interact);
  canvas.addEventListener('touchstart',e=>{e.preventDefault();for(const tc of e.changedTouches){
    if(tc.clientX<innerWidth/2&&!stick){stick={id:tc.identifier,ox:tc.clientX,oy:tc.clientY};stickEl.style.display='block';stickEl.style.left=tc.clientX+'px';stickEl.style.top=tc.clientY+'px';knob.style.transform=''}
    else if(!look)look={id:tc.identifier,x:tc.clientX,y:tc.clientY}}},{passive:false});
  canvas.addEventListener('touchmove',e=>{e.preventDefault();for(const tc of e.changedTouches){
    if(stick&&tc.identifier===stick.id){let dx=(tc.clientX-stick.ox)/50,dy=(tc.clientY-stick.oy)/50;const m=Math.hypot(dx,dy);if(m>1.4){dx*=1.4/m;dy*=1.4/m}
      knob.style.transform=`translate(${dx*32}px,${dy*32}px)`;tIn.x=Math.max(-1,Math.min(1,dx));tIn.z=Math.max(-1,Math.min(1,-dy));tIn.run=m>1.25&&dy<0}
    else if(look&&tc.identifier===look.id){yaw-=(tc.clientX-look.x)*.006;pitch-=(tc.clientY-look.y)*.006;pitch=Math.max(-1.45,Math.min(1.45,pitch));look.x=tc.clientX;look.y=tc.clientY}}},{passive:false});
  const end=e=>{for(const tc of e.changedTouches){if(stick&&tc.identifier===stick.id){stick=null;stickEl.style.display='none';tIn={x:0,z:0,run:false}}if(look&&tc.identifier===look.id)look=null}};
  canvas.addEventListener('touchend',end);canvas.addEventListener('touchcancel',end);
}

/* ---------- start / pause / death ---------- */
const start=document.getElementById('start'),hud=document.getElementById('hud'),hint=document.getElementById('hint'),go=document.getElementById('go'),stamEl=document.getElementById('stam'),stamI=document.getElementById('stamI');
let hintT;function showHint(){hint.style.opacity=1;clearTimeout(hintT);hintT=setTimeout(()=>hint.style.opacity=0,9000)}
const titleEl=document.getElementById('title'),subEl=document.getElementById('sub'),promptEl=document.getElementById('prompt'),redEl=document.getElementById('red'),noiseBars=[...document.querySelectorAll('#noise i')],noiseL=document.getElementById('noiseL'),floorEl=document.getElementById('floorName');
let floorT;function showFloor(n){vrFloorT=3.5;floorEl.textContent=n;floorEl.style.opacity=1;clearTimeout(floorT);floorT=setTimeout(()=>floorEl.style.opacity=0,3500)}
let menuOpen=true,needReset=false,padConnected=false,vrMenuLast='';
function menu(title,sub,b){vrMenuSub=b+' — press A';titleEl.textContent=title;subEl.textContent=sub;go.textContent=b+(padConnected?' (A)':'');start.classList.remove('hide');menuOpen=true;hud.classList.remove('on')}
function begin(fromPad){
  if(dying>0)return;if(needReset){reset();needReset=false}
  try{initAudio()}catch(e){hushErr('audio: '+((e&&e.message)||e))}running=true;menuOpen=false;start.classList.add('hide');hud.classList.add('on');showHint();curFloor=-1;if(inVR)vrPending=true;
  if(!isTouch&&!fromPad)tryLock();if(ac)master.gain.setTargetAtTime(.9,ac.currentTime,.3);
}
go.addEventListener('click',()=>{try{begin(false)}catch(e){hushErr('start: '+((e&&e.message)||e))}});
{const mb=document.getElementById('mic'),gb=document.getElementById('gfx');
 if(mb)mb.addEventListener('click',()=>{initAudio();micToggle()});
 const gfxUI=()=>{if(gb)gb.textContent='Graphics: '+(QUALITY.high?'high':'low')};gfxUI();
 if(gb)gb.addEventListener('click',()=>{QUALITY.high=!QUALITY.high;try{localStorage.setItem('ward9-gfx',QUALITY.high?'high':'low')}catch(e){}
   renderer.setPixelRatio(Math.min(devicePixelRatio,QUALITY.high?1.5:1.1));renderer.setSize(innerWidth,innerHeight);flash.castShadow=QUALITY.high&&!inVR;gfxUI()})}
function pause(){if(document.pointerLockElement)document.exitPointerLock();running=false;menu('HUSH','You stopped moving. It did not.','Resume');if(ac)master.gain.setTargetAtTime(.15,ac.currentTime,.3)}
const fmt=s=>`${s/60|0}:${String(s%60|0).padStart(2,'0')}`;
function die(){
  if(dying>0)return;running=false;dying=1.7;hidden=null;scream();rumble(1,1,1100);setTimeout(()=>{if(dying>0){screenSplat();camera.getWorldPosition(fv);bleed(fv.x,fv.y-.3,fv.z,160,3.2);wallSplatAround(fv);goreSound(fv);
    if(inVR)tearApart(LA,()=>{M.head.getWorldPosition(dT);return dT})}},650);
  if(document.pointerLockElement)document.exitPointerLock();hud.classList.remove('on');
}
const hp=new THREE.Vector3();
function updateDeath(dt){
  if(inVR){camera.getWorldPosition(hw);yaw=headYaw();pos.x=hw.x;pos.z=hw.z}
  dying-=dt;if(LA.tear)updateTear(LA,dt);const f={x:-Math.sin(yaw),z:-Math.cos(yaw)},k=Math.min(1,(1.7-dying)*4);
  M.x=pos.x+f.x*(1.6-k*.85);M.z=pos.z+f.z*(1.6-k*.85);M.y=pos.y;M.h=Math.atan2(-f.x,-f.z);M.state='chase';
  M.lift=inVR?k*Math.max(0,Math.min(.6,hw.y-pos.y-1.35)):.22*k;animMonster(dt,3);M.hT={x:-.2,y:0,z:(Math.random()-.5)*.3};M.mouth.scale.y=.3+Math.random()*.06;
  M.head.getWorldPosition(hp);
  if(!inVR){camera.position.set(pos.x+(Math.random()-.5)*.05,pos.y+camH+(Math.random()-.5)*.05,pos.z);camera.lookAt(hp)}
  if(dying<=0){needReset=true;vrMenuLast=`You lasted ${fmt(survive)}.`;menu('It heard you.',`You lasted ${fmt(survive)} in ${MAPS[curMap].name}. It found you ${LV[levelOf(pos.y)].where}.`,'Back to the lobby');if(ac)master.gain.setTargetAtTime(.3,ac.currentTime,.5)}
}
function reset(){
  if(MP.host&&soloAI)mpSend({t:'lobby'});game='lobby';soloAI=false;myRole='survivor';M.g.visible=false;mpStatus(MP.peer?'Back in the lobby.':'Offline. Type a ROOM CODE and press JOIN. A round needs at least 2 players.');
  pos.set(SPAWN.x,SPAWN.y,SPAWN.z);yaw=SPAWN_YAW;pitch=0;vel.x=vel.z=0;stam=1;crouch=false;crouchBtn.classList.remove('on');hidden=null;camH=1.62;survive=0;curNoise=0;
  Object.assign(M,{x:MSPAWN.x,y:MSPAWN.y,z:MSPAWN.z,lift:0,h:Math.PI,state:'wander',target:null,heard:99,searchT:0,ripSpot:null,windup:0});pNode=-1;evT=10;
  spots.forEach(s=>s.restore());untear(LA);clearGore();
}
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight)});

/* ---------- gamepad ---------- */
let padPrev=[],padSt=null;
const PAD_HINT='Left stick walk · right stick look · L3/LB/LT run · B crouch · A hide · Y flashlight';
function readPad(){const ps=navigator.getGamepads?navigator.getGamepads():[];for(const p of ps||[])if(p&&p.connected)return p;return null}
const dzn=v=>Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84;
const btn=(p,i)=>!!(p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.4));
function rumble(s,w,ms){try{if(inVR){const ss=renderer.xr.getSession();if(ss)for(const src of ss.inputSources){const ha=src.gamepad&&src.gamepad.hapticActuators&&src.gamepad.hapticActuators[0];if(ha&&ha.pulse)ha.pulse(Math.min(1,Math.max(s,w)),ms)}return}const a=readPad()?.vibrationActuator;if(a&&a.playEffect)a.playEffect('dual-rumble',{duration:ms,strongMagnitude:s,weakMagnitude:w}).catch(()=>{})}catch(e){}}
let padRun=false;
function pollPad(){
  let p;try{p=readPad()}catch(e){p=null}
  if(!p){padSt=null;return}
  const edge=i=>btn(p,i)&&!padPrev[i];
  if(running){if(edge(3)||edge(5))toggleFlash();if(edge(9))pause();if(edge(10))padRun=!padRun;if(edge(0))interact();if(edge(1))toggleCrouch()}
  else if(menuOpen&&(edge(0)||edge(9)))begin(true);
  padPrev=p.buttons.map((b,i)=>btn(p,i));
  const mx=dzn(p.axes[0]||0),mz=-dzn(p.axes[1]||0);
  if(Math.hypot(mx,mz)<.2)padRun=false;
  padSt={mx,mz,lx:dzn(p.axes[2]||0),ly:dzn(p.axes[3]||0),run:padRun||btn(p,4)||btn(p,6)};
}
function padUI(){
  padConnected=true;hint.textContent=PAD_HINT;showHint();
  document.getElementById('keys').innerHTML='<span>left stick</span><span>walk</span><span>right stick</span><span>look around</span><span>L3 / LB / LT</span><span>run (it hears everything)</span><span>B</span><span>crouch (it can barely hear you)</span><span>A</span><span>hide in lockers and under beds</span><span>Y / RB</span><span>flashlight</span><span>Start</span><span>pause</span>';
  if(!running)go.textContent=go.textContent.replace(/ \(A\)$/,'')+' (A)';
}
addEventListener('gamepadconnected',padUI);
if(readPad())padUI();

/* ---------- grain & fear effects ---------- */
const gc=document.getElementById('grain'),gx=gc.getContext('2d'),gimg=gx.createImageData(gc.width,gc.height);
function grain(){const d=gimg.data;for(let i=0;i<d.length;i+=4){const v=Math.random()*255;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}gx.putImageData(gimg,0,0);
  if(fxP>.2){const n=fxP*9|0;for(let i=0;i<n;i++){const y=Math.random()*gc.height,h=1+Math.random()*fxP*7;gx.fillStyle=Math.random()<.5?`rgba(255,40,30,${.3+fxP*.5})`:`rgba(0,0,0,${.5+fxP*.4})`;gx.fillRect(0,y,gc.width,h)}}}
let lastFx=-1;
function applyFx(dt){
  let p=0;
  if(dying>0||eliminatedT>0)p=1;
  else if(!M.g.visible)p=0;
  else{let d=Math.hypot(pos.x-M.x,pos.z-M.z,(pos.y-M.y)*1.5);if(Math.abs(pos.y-M.y)>2)d+=5;
    p=Math.pow(Math.max(0,Math.min(1,(15-d)/13)),1.4);if(M.state==='chase')p=Math.max(p,.22);if(M.state==='hunt')p=Math.max(p,.45);if(M.state==='rip')p=Math.max(p,.9)}
  fxP+=(p-fxP)*Math.min(1,dt*3);
  if(Math.abs(fxP-lastFx)>.01){lastFx=fxP;redEl.style.opacity=Math.min(1,fxP*1.15);gc.style.opacity=.11+fxP*.5;
    canvas.style.filter=fxP>.02?`sepia(${fxP*.9}) saturate(${1+fxP*4}) hue-rotate(${-28*fxP}deg) contrast(${1+fxP*.35})`:'none'}
  if(inVR){vrRed.material.opacity=Math.min(1,fxP*1.2);vrStatic.material.opacity=fxP*.4;nTex.offset.set(Math.random(),Math.random())}
  if(staticG){staticG.gain.setTargetAtTime(Math.pow(fxP,2)*.16*(running||dying>0?1:.2),ac.currentTime,.1);
    hbT-=dt;if(fxP>.08&&hbT<=0&&(running||dying>0)){thump(fxP);hbT=60/(55+fxP*110)}}
}

/* ---------- loop ---------- */
let last=performance.now(),fc=0;
const tp=new THREE.Vector3();
function moveCam(dt,x,y,z){tp.set(x,y,z);if(camLerp>0){camLerp-=dt;camera.position.lerp(tp,Math.min(1,dt*9))}else camera.position.copy(tp)}
function setNoise(level){const names=['silent','quiet','loud','very loud'];noiseL.textContent=names[level];noiseBars.forEach((b,i)=>{b.className=i<=level&&level>0?(level===3?'hot':'on'):''})}
function updateHidden(dt){
  const s=hidden;let dy=yaw-s.yaw;dy=Math.atan2(Math.sin(dy),Math.cos(dy));yaw=s.yaw+Math.max(-.95,Math.min(.95,dy));
  pitch=s.kind==='bed'?Math.max(-.15,Math.min(.3,pitch)):Math.max(-.45,Math.min(.45,pitch));
  moveCam(dt,s.cx,s.y+s.camY+Math.sin(t*1.5)*.006,s.cz);camera.rotation.set(pitch,yaw,0);
  curNoise=0;setNoise(0);stam=Math.min(1,stam+.12*dt);stamEl.style.opacity=stam<.99?1:0;stamI.style.width=(stam*100)+'%';
  promptEl.textContent=isTouch?'':(padConnected?'A':'E')+' — leave';promptEl.style.opacity=1;hideBtn.textContent='leave';hideBtn.style.display=isTouch?'block':'none';
}
function findSpot(pl){nearSpot=null;let bd=1.25;
  for(const s of spots){if(s.l!==pl||Math.abs(pos.y-s.y)>.6)continue;const d=Math.min(Math.hypot(pos.x-s.ex,pos.z-s.ez),Math.hypot(pos.x-s.x,pos.z-s.z)-.5);if(d<bd){bd=d;nearSpot=s}}}
function updateHiddenVR(dt){
  const s=hidden;placeHead(s.cx,s.y+s.camY,s.cz);yaw=headYaw();V.set(0,0,0);vhist.length=0;
  for(const h of Object.values(hands))if(h.grip){ctrlPos(h,tA);h.last.copy(tA);h.prev.copy(tA);h.touch=false}
  drawPlayer(dt);
  curNoise=0;setNoise(0);stam=Math.min(1,stam+.12*dt);vrPrompt='A — leave';
}
function updateVR(dt){
  if(vrPending){vrPending=false;vrPlace()}
  camera.getWorldPosition(hw);yaw=headYaw();
  if(skipPV){lastHw.copy(hw);skipPV=false}
  const st=xrSt||{mx:0,mz:0,turn:0,run:false};
  {const tv=dzn(st.turn);if(tv){turnRig(-tv*Math.abs(tv)*TURN_SPEED*dt);camera.getWorldPosition(hw);yaw=headYaw();lastHw.copy(hw)}}
  let ix=st.mx,iz=st.mz;const len=Math.hypot(ix,iz);if(len>1){ix/=len;iz/=len}
  const physCrouch=camera.position.y<1.1,low=crouch||physCrouch;
  const wantRun=st.run&&iz>0;if(wantRun&&crouch&&stam>.1)crouch=false;
  const sprint=wantRun&&stam>.02&&!low;
  stam=Math.max(0,Math.min(1,stam+(sprint?-.22:.12)*dt));
  const speed=sprint?4.8:low?1.1:2.4,fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);
  const tx=(fx*iz+rx*ix)*speed,tz=(fz*iz+rz*ix)*speed,k=Math.min(1,dt*14);
  vel.x+=(tx-vel.x)*k;vel.z+=(tz-vel.z)*k;
  pos.x=hw.x+vel.x*dt;pos.z=hw.z+vel.z*dt;collide(pos,levelOf(pos.y));
  rig.position.x+=pos.x-hw.x;rig.position.z+=pos.z-hw.z;
  pos.y+=(groundAt(levelOf(pos.y),pos.x,pos.z)-pos.y)*Math.min(1,dt*14);
  rig.position.y+=((pos.y-(crouch?.55:0))-rig.position.y)*Math.min(1,dt*8);
  const pv=Math.hypot(hw.x-lastHw.x,hw.z-lastHw.z)/Math.max(dt,1e-3);lastHw.set(pos.x,hw.y,pos.z);physV+=(Math.min(pv,5)-physV)*Math.min(1,dt*6);
  const sp=Math.max(Math.hypot(vel.x,vel.z),physV>.35?physV:0);
  bob+=sp*dt*2.7;const step=Math.floor(bob/Math.PI);if(step!==lastStep){lastStep=step;if(sp>.4)footstep(sprint,low)}
  const lvl=sp>.4?(low?1:sprint?3:2):0;curNoise=[0,3.5,11,26][lvl]*(lvl?wetK():1);setNoise(Math.min(3,lvl+(lvl&&onWater()?1:0)));
  findSpot(levelOf(pos.y));vrPrompt=nearSpot?'A — '+nearSpot.label:'';
}
function update(dt){
  survive+=dt;
  let ix=tIn.x,iz=tIn.z;
  if(padSt&&!inVR){ix+=padSt.mx;iz+=padSt.mz;
    yaw-=padSt.lx*Math.abs(padSt.lx)*3.2*dt;pitch-=padSt.ly*Math.abs(padSt.ly)*2.4*dt;pitch=Math.max(-1.45,Math.min(1.45,pitch))}
  {const n=nodeAt(pos.y,pos.x,pos.z);if(n!==pNode){pNode=n;distP=bfs(n)}}
  const pl=levelOf(pos.y);if(pl!==curFloor&&Math.abs(pos.y-LY[pl])<.2){curFloor=pl;showFloor(LV[pl].name)}
  if(ac){evT-=dt;if(evT<=0){evT=12+Math.random()*26;EVENTS[EV[Math.random()*EV.length|0]]()}}
  if(hidden){inVR?updateHiddenVR(dt):updateHidden(dt);return}
  if(inVR){updateGT(dt);return}
  if(keys.KeyW||keys.ArrowUp)iz+=1;if(keys.KeyS||keys.ArrowDown)iz-=1;if(keys.KeyA||keys.ArrowLeft)ix-=1;if(keys.KeyD||keys.ArrowRight)ix+=1;
  const len=Math.hypot(ix,iz);if(len>1){ix/=len;iz/=len}
  const wantRun=(keys.ShiftLeft||keys.ShiftRight||tIn.run||(padSt&&padSt.run))&&iz>0;
  if(wantRun&&crouch&&stam>.1){crouch=false;crouchBtn.classList.remove('on')}
  const sprint=wantRun&&stam>.02&&!crouch;
  stam=Math.max(0,Math.min(1,stam+(sprint?-.22:.12)*dt));
  stamI.style.width=(stam*100)+'%';stamEl.style.opacity=stam<.99?1:0;
  const speed=(sprint?4.3:crouch?1.0:2.1)*(myRole==='monster'&&game==='play'?1.5:1),fx=-Math.sin(yaw),fz=-Math.cos(yaw),rx=Math.cos(yaw),rz=-Math.sin(yaw);
  const tx=(fx*iz+rx*ix)*speed,tz=(fz*iz+rz*ix)*speed,k=Math.min(1,dt*9);
  vel.x+=(tx-vel.x)*k;vel.z+=(tz-vel.z)*k;
  pos.x+=vel.x*dt;pos.z+=vel.z*dt;collide(pos,levelOf(pos.y));
  pos.y+=(groundAt(levelOf(pos.y),pos.x,pos.z)-pos.y)*Math.min(1,dt*14);
  const sp=Math.hypot(vel.x,vel.z),amt=reduce?0:Math.min(sp/2.1,1.4);
  bob+=sp*dt*2.7;
  const step=Math.floor(bob/Math.PI);if(step!==lastStep){lastStep=step;if(sp>.4)footstep(sprint,crouch)}
  camH+=((crouch?.95:1.62)-camH)*Math.min(1,dt*8);
  const shake=reduce?0:Math.pow(fxP,2)*.025;
  moveCam(dt,pos.x+Math.cos(bob)*.025*amt*rx+(Math.random()-.5)*shake,pos.y+camH+Math.abs(Math.sin(bob))*.055*amt-.03*amt+(Math.random()-.5)*shake,pos.z+Math.cos(bob)*.025*amt*rz);
  camera.rotation.set(pitch,yaw,reduce?0:Math.sin(bob)*.006*amt);
  const lvl=sp>.4?(crouch?1:sprint?3:2):0;curNoise=[0,3.5,11,26][lvl]*(lvl?wetK():1);setNoise(Math.min(3,lvl+(lvl&&onWater()?1:0)));
  findSpot(pl);
  const kk=padConnected?'A':'E',pt=TERM.aim?kk+' — press '+(TERM.aim.label||TERM.aim.id):COS.aim?kk+' — wear: '+COSL[COS.aim.type][COS.aim.i][0].toLowerCase():BTN.aim?kk+' — '+BTN.aim.label.toLowerCase():LABHINT||spotPrompt(kk);
  if(pt&&!isTouch){promptEl.textContent=pt;promptEl.style.opacity=1}else promptEl.style.opacity=0;
  hideBtn.style.display=isTouch&&(nearSpot||TERM.aim||COS.aim||BTN.aim||(myRole==='monster'&&game==='play'))?'block':'none';hideBtn.textContent=TERM.aim?'press':myRole==='monster'?'grab':'hide';
}
function updateLights(dt){
  atmo(dt);
  let hum=0;const ml=levelOf(M.y);
  for(const L of lights){
    const fk=THL(L.l).flick;L.cd-=dt;if(L.cd<=0&&(fk>0||L.broken)){L.burst=.05+Math.random()*(L.broken?.5:.6);L.cd=L.broken?.4+Math.random()*3.5:(3+Math.random()*14)/Math.max(.05,fk)}
    let on=L.broken?0:1;
    if(L.burst>0){L.burst-=dt;on=L.broken?(Math.random()<.45?1:.05):(Math.random()<.5?.04:1)}
    if(M.g.visible&&L.l===ml){const dm=Math.hypot(L.x-M.x,L.z-M.z);if(dm<9){const q=1-dm/9;on*=Math.random()<q*.35?.03:1-q*.8}}
    if(L.dead>0){L.dead-=dt;on=0}
    L.v+=(on-L.v)*Math.min(1,dt*45);
    L.fix.emissiveIntensity=L.v*1.7;if(L.fix.userData.fx){L.fix.userData.fx[0].material.opacity=L.v*.6;const bm=L.fix.userData.fx[1];if(bm){const on=QUALITY.high&&!inVR&&L.v>.05;bm.visible=on;if(on)bm.material.opacity=L.v*.07}}
    if(L.l===levelOf(pos.y)){const d=Math.hypot(L.x-pos.x,L.z-pos.z);hum+=L.v/(1+d*d*.25)}
  }
  poolT-=dt;if(poolT<=0){poolT=.25;assignPool()}
  for(const s of POOL)s.p.intensity=s.f?s.f.v*s.f.base*(.95+.05*Math.sin(t*110+s.f.ph)):0;
  if(humG)humG.gain.setTargetAtTime(Math.min(.05,hum*.03)*(running?1:.2),ac.currentTime,.05);
  flashDip-=dt;if(flashDip<-6&&Math.random()<dt*.15)flashDip=.15+Math.random()*.4;
  const fTarget=flashOn?(flashDip>0?(Math.random()<.5?.15:1):1):0;
  flashV+=(fTarget-flashV)*Math.min(1,dt*30);flash.intensity=flashV*3.4*(hidden?.25:1);torch.userData.lens.material.color.setRGB(.15+flashV*.85,.14+flashV*.8,.12+flashV*.7);
  const p=dgeo.attributes.position.array;
  for(let i=0;i<DN;i++){let x=p[i*3],y=p[i*3+1],z=p[i*3+2];x+=Math.sin(t*.3+i)*.002;y-=.0015;z+=Math.cos(t*.27+i)*.002;
    if(y<-7)y+=14;p[i*3]=x;p[i*3+1]=y;p[i*3+2]=z}
  dgeo.attributes.position.needsUpdate=true;dust.position.set(Math.round(pos.x/14)*14,pos.y+1.5,Math.round(pos.z/14)*14);
  for(const l in CAVEF)if(G[l].visible||Math.abs(LY[l]-pos.y)<4)ensureCave(+l);
  G.forEach((g,l)=>g.visible=tallL(l)?pos.y>LY[l]-FH*.98&&pos.y<LY[l]+CEIL(l)+6:Math.abs(LY[l]-pos.y)<FH*.98);
}
function frame(now){
  const dt=Math.min(.05,Math.max(0,(now-last)/1000));last=now;t+=dt;
  if(inVR)pollXR();else pollPad();
  if(running){update(dt);if(game==='play'&&soloAI&&!(MBOOM.t>0))updateMonster(dt)}
  else if(dying>0)updateDeath(dt);
  else if(!needReset&&!inVR)camera.rotation.set(pitch+Math.sin(t*.4)*.02,yaw+Math.sin(t*.25)*.05,0);
  mpFrame(dt);vcFrame(dt);updateBlood(dt);updatePieces(dt);monsterWeapons(dt);updateFire(dt);updateBurns(dt);updateNPCs(dt);musicTick(dt);
  // the last survivor is dead but still in the creature's hands: the round ends when it lets go (or after 10 seconds)
  if(MP.endWait>0){MP.endWait-=dt;if(MP.endWait<=0||!HOLD.v){MP.endWait=0;if(MP.host&&game==='play')hostEnd('monster')}}
  if(HOLD.v===MP.id&&myRole!=='ghost'&&inMatch()){monHand(HOLD.hk,_mh);if(inVR){placeHead(_mh.x,_mh.y+.34,_mh.z);V.set(0,0,0)}else{pos.set(_mh.x,_mh.y+.34-restH(),_mh.z);vel.x=vel.z=0;camera.position.set(_mh.x,_mh.y+.34,_mh.z)}}if(!M.g.visible)skinMonster();
  try{poopFrame(dt)}catch(e){if(!window.__poopErr){window.__poopErr=1;console.warn('HUSH: golden poop',e)}}
  splatT-=dt;{const o=Math.max(0,Math.min(1,splatT/2.5));const el=document.getElementById('splat');if(el)el.style.opacity=inVR?0:o*.92;vrSplatM.material.opacity=o*.9;vrSplatM.visible=inVR&&o>0}
  updateLights(dt);applyFx(dt);if(ac)audio3D();
  if(inVR){vrFloorT-=dt;vrHUD(menuOpen?titleEl.textContent:vrFloorT>0?floorEl.textContent:'',menuOpen?(needReset?vrMenuLast+' ':'')+vrMenuSub:(vrPrompt||mpLine()))}
  else if(!reduce&&(fc++&1)===0)grain();
  try{labFrame(dt)}catch(e){if(!window.__labErr){window.__labErr=1;console.warn('HUSH: lab',e)}}
  try{mirrorFrame(dt)}catch(e){}
  renderer.render(scene,camera);
}
/* ====================================================================================================
   THE LAB LOBBY — the hidden underground lab, built in Blender (assets/extra/lobby.glb + js/lobbydata.js).
   Spawn room, wardrobe (down the stairs), containment (up the stairs), the lounge with chess and arm wrestling,
   and the BioScience wing where every player farms their own plot.
   ==================================================================================================== */
const LBY=LY[LOBBY_L]+1.6,BP=(bx,by,bz=0)=>new THREE.Vector3(LOX+bx,LBY+bz,LOZ-by),LABL=G[LOBBY_L];
let LABHINT='';
const LAB={ok:false,doors:[],door:0,CP:{},root:null};
const labMe=()=>MP.id||'me',onLab=()=>levelOf(pos.y)===LOBBY_L&&game==='lobby';
function labBeep(f,d=.08,v=.12,type='square',when=0){if(!ac)return;const t0=ac.currentTime+when,o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);g.gain.setValueAtTime(v,t0);g.gain.exponentialRampToValueAtTime(.0008,t0+d);o.connect(g).connect(out(.15));o.start(t0);o.stop(t0+d+.02)}
const labTune=(notes,step=.09,v=.1)=>notes.forEach((f,i)=>labBeep(f,step*1.4,v,'triangle',i*step));
// a sprite with text that can be redrawn
function labLabel(w,h,px=512){const ph=Math.round(px*h/w),[c,g]=mk(px,ph),t=tex(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
  const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false}));sp.scale.set(w,h,1);
  return{sp,c,g,t,W:px,H:ph,draw(lines,o={}){g.clearRect(0,0,px,ph);g.fillStyle=o.bg||'rgba(8,14,18,.82)';g.fillRect(0,0,px,ph);g.strokeStyle=o.edge||'#3ad0c8';g.lineWidth=4;g.strokeRect(2,2,px-4,ph-4);
    g.textAlign='center';const n=lines.length,lh=ph/(n+.35);lines.forEach((L,i)=>{const s=typeof L==='string'?{t:L}:L,fs=s.f||lh*(i===0?.66:.52);g.font=(s.b===false?'':'bold ')+Math.round(fs)+'px "Courier New", monospace';g.fillStyle=s.c||(i===0?'#e8fffc':'#a8d8d0');g.fillText(s.t,px/2,lh*(i+.82)+lh*.12,px-16)});t.needsUpdate=true}}}
// a flat screen (a plane facing dir) with a redrawable canvas
function labScreen(p,dirY,w,h,px=512){const ph=Math.round(px*h/w),[c,g]=mk(px,ph),t=tex(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,toneMapped:false}));m.position.copy(p);m.rotation.y=dirY;LABL.add(m);return{m,c,g,t,W:px,H:ph}}
// a round push pad (touch it in VR, look + E on a computer). dir is the way it faces.
const _labUp=new THREE.Vector3(0,1,0);
function labPad(p,dir,label,sub,col,fn,lw=.5){const g=new THREE.Group();g.position.copy(p);LABL.add(g);const mat=M_(col,.4,.1,{emissive:col,emissiveIntensity:.5});
  const pad=new THREE.Mesh(new THREE.CylinderGeometry(.065,.075,.04,20),mat);pad.quaternion.setFromUnitVectors(_labUp,dir);g.add(pad);
  const L=labLabel(lw,lw*.34,384);L.sp.position.set(0,.16,0).addScaledVector(dir,.04);g.add(L.sp);
  const B={l:LOBBY_L,p:p.clone().addScaledVector(dir,.03),g,mat,fn,label,col,lab:L.sp,L};B.set=(a,b,c2)=>{B.label=a;L.draw([a,b||''],{edge:c2||'#'+new THREE.Color(col).getHexString()})};B.set(label,sub);BTN.list.push(B);return B}
// floor tile and wall panel textures (the model's UVs are in metres)
function labTex(kind){const[c,g]=mk(256,256),r=rng(kind==='floor'?11:12);
  if(kind==='floor'){g.fillStyle='#e6e9ec';g.fillRect(0,0,256,256);for(let i=0;i<2600;i++){g.fillStyle=`rgba(110,120,130,${r()*.06})`;g.fillRect(r()*256,r()*256,2,2)}
    g.strokeStyle='#aab3bb';g.lineWidth=3;for(const v of[1,128,255]){g.beginPath();g.moveTo(v,0);g.lineTo(v,256);g.stroke();g.beginPath();g.moveTo(0,v);g.lineTo(256,v);g.stroke()}}
  else if(kind==='wall'){g.fillStyle='#eef1f3';g.fillRect(0,0,256,256);for(let i=0;i<1400;i++){g.fillStyle=`rgba(120,130,140,${r()*.04})`;g.fillRect(r()*256,r()*256,2,2)}
    g.strokeStyle='#c4ccd2';g.lineWidth=3;g.strokeRect(1.5,1.5,253,253);g.fillStyle='#b8c0c6';for(const[x,y]of[[10,10],[246,10],[10,246],[246,246]]){g.beginPath();g.arc(x,y,3,0,7);g.fill()}}
  else{g.fillStyle='#dfe3e6';g.fillRect(0,0,256,256);g.strokeStyle='#c2c8cc';g.lineWidth=2;g.strokeRect(1,1,254,254);for(let i=0;i<500;i++){g.fillStyle=`rgba(90,100,110,${r()*.08})`;g.fillRect(r()*256,r()*256,1.5,1.5)}}
  const t=tex(c);t.repeat.set(kind==='floor'?1/1.2:1/1.2,kind==='floor'?1/1.2:1/1.2);return t}
// the merged meshes are stored 16-bit; pieces need plain floats so they can be scaled and moved freely
function labDeq(mesh){const s=mesh.scale.x,P=mesh.geometry.attributes.position,N=mesh.geometry.attributes.normal,n=P.count,pa=new Float32Array(n*3),na=new Float32Array(n*3),nk=N&&N.array instanceof Int8Array?1/127:1;
  for(let i=0;i<n;i++){pa[i*3]=P.getX(i)*s;pa[i*3+1]=P.getY(i)*s;pa[i*3+2]=P.getZ(i)*s;if(N){na[i*3]=N.getX(i)*nk;na[i*3+1]=N.getY(i)*nk;na[i*3+2]=N.getZ(i)*nk}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pa,3));g.setAttribute('normal',new THREE.BufferAttribute(na,3));if(mesh.geometry.index)g.setIndex(mesh.geometry.index.clone());if(!N)g.computeVertexNormals();g.computeBoundingSphere();return g}
function labUse(scene){try{
  const root=scene;root.position.set(LOX,LBY,LOZ);LABL.add(root);LAB.root=root;
  const T={floor:labTex('floor'),wall:labTex('wall'),ceil:labTex('ceil')},rm=[];
  root.traverse(o=>{if(!o.isMesh)return;const n=o.name||'',m=o.material,mn=m&&m.name||'';
    if(n.startsWith('CP_')){LAB.CP[n.slice(3,4)]=labDeq(o);rm.push(o);return}
    o.matrixAutoUpdate=false;o.updateMatrix();
    if(mn==='Lab_FloorTile'){m.map=T.floor;m.roughness=.35;m.metalness=0;m.color.setHex(0xffffff)}
    else if(mn==='Lab_WallPanel'){m.map=T.wall;m.roughness=.6;m.color.setHex(0xffffff)}
    else if(mn==='Lab_Ceiling'){m.map=T.ceil;m.color.setHex(0xffffff)}
    else if(mn==='Lab_Glass'){m.transparent=true;m.opacity=.16;m.depthWrite=false;m.roughness=.05;m.metalness=.1}
    else if(/Water|Liquid/.test(mn)){m.transparent=true;m.opacity=.6;m.depthWrite=false}
    if(m&&m.emissive&&m.emissive.getHex()>0){m.emissiveIntensity=1.25;m.toneMapped=false}
    if(n.startsWith('DOOR_SlideDoor_')){o.matrixAutoUpdate=true;LAB.doors.push({o,z0:o.position.z,s:n.endsWith('_L')?1:-1})}});
  for(const o of rm)o.parent.remove(o);
  LAB.ok=true;chessBuild()}catch(e){console.warn('HUSH: lab model',e)}}
{const pre=window.HUSH_ASSETS&&HUSH_ASSETS.models&&HUSH_ASSETS.models['x:lobby'];if(pre)setTimeout(()=>labUse(pre),0);
 else if(THREE.GLTFLoader&&location.protocol!=='file:')new THREE.GLTFLoader().load('assets/extra/lobby.glb',g=>labUse(g.scene),undefined,()=>console.warn('HUSH: lobby.glb missing'))}
// ceiling lights for the light pool (spawn, wardrobe, containment, lounge, BioScience, airlock, corridor)
for(const[bx,by,bz]of[[-5,-5,2.9],[5,-5,2.9],[-5,5,2.9],[5,5,2.9],[14,-6,2.9],[26,-6,2.9],[14,6,2.9],[26,6,2.9],[0,-20,4.4],[0,-30,4.4],[-7,-26,4.4],[7,-26,4.4],
  [-9,14,2.9],[-1,14,2.9],[-9,20,2.9],[-1,20,2.9],[-50,10,5.8],[-38,10,5.8],[-26,10,5.8],[-50,-10,5.8],[-38,-10,5.8],[-26,-10,5.8],[-44,0,5.8],[-24,0,5.8],[-12,0,2.6],[0,-12.5,3.9]]){
  const p=BP(bx,by,bz);lights.push({l:LOBBY_L,x:p.x,y:p.y,z:p.z,fix:new THREE.MeshBasicMaterial(),base:2.1,v:1,cd:1e9,burst:0,dead:0,broken:false,ph:Math.random()*9,col:0xfff4e6})}
// the neon HUSH sign over the terminal
{const[c,g]=mk(512,160);g.textAlign='center';g.font='bold 112px "Courier New", monospace';g.shadowColor='#1ad8c8';g.shadowBlur=26;g.fillStyle='#6af8ec';for(let i=0;i<3;i++)g.fillText('HUSH',256,118);g.shadowBlur=0;g.fillStyle='#e8fffc';g.fillText('HUSH',256,118);
 const m=new THREE.Mesh(new THREE.PlaneGeometry(2.2,.7),new THREE.MeshBasicMaterial({map:tex(c),transparent:true,toneMapped:false,depthWrite:false}));m.position.set(TERM.x,TERM.y+2.5,TERM.z+.02);LABL.add(m)}
// the sliding door into BioScience opens for anyone near it
const LABDOOR=BP(-10.25,0,0);
function labDoors(dt){let near=Math.hypot(pos.x-LABDOOR.x,pos.z-LABDOOR.z)<3.2&&levelOf(pos.y)===LOBBY_L;
  if(!near)for(const P of MP.players.values())if(P.init&&Math.abs(P.hp.y-LBY-1)<2.5&&Math.hypot(P.hp.x-LABDOOR.x,P.hp.z-LABDOOR.z)<3.2){near=true;break}
  const w=near?1:0,o=LAB.door;LAB.door+=(w-LAB.door)*Math.min(1,dt*4);if(Math.abs(LAB.door-o)>.001||!LAB.dinit){LAB.dinit=true;for(const D of LAB.doors)D.o.position.z=D.z0+D.s*(-.55+1.05*LAB.door)}
  if(near&&o<.05&&LAB.door>=.05&&ac)sfx('door',.25)||labBeep(220,.25,.04,'sawtooth');
  for(const b of LABDOORC){if(!b.full){b.full=true;if(b.z0<LOZ){b.z1=LOZ+.02}else{b.z0=LOZ-.02}}b.h=LAB.door>.55?-1:4.3}}

/* ---------------------------------------------- CHESS ---------------------------------------------- */
const CHS={tx:LOX-5,tz:LOZ-16.8,y:LBY+.797,q:.08};
const sqPos=(i,v=new THREE.Vector3())=>v.set(CHS.tx+(-3.5+(i&7))*CHS.q,CHS.y,CHS.tz-(-3.5+(i>>3))*CHS.q);
const posSq=(x,z)=>{const f=Math.floor((x-CHS.tx)/CHS.q+4),r=Math.floor(-(z-CHS.tz)/CHS.q+4);return f>=0&&f<8&&r>=0&&r<8?r*8+f:-1};
const isWc=c=>c>='A'&&c<='Z',KN=[[1,2],[2,1],[-1,2],[-2,1],[1,-2],[2,-1],[-1,-2],[-2,-1]],KG=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]],RD=KG.slice(0,4),BD=KG.slice(4);
const chNew=g=>({b:('RNBQKBNR'+'PPPPPPPP'+'.'.repeat(32)+'pppppppp'+'rnbqkbnr').split(''),w:true,cs:'KQkq',ep:-1,hm:0,n:0,g:g||0,last:[-1,-1],over:''});
function chAttacked(b,i,byW){const f=i&7,r=i>>3,pr=byW?r-1:r+1,P=byW?'P':'p';
  if(pr>=0&&pr<8)for(const df of[-1,1]){const x=f+df;if(x>=0&&x<8&&b[pr*8+x]===P)return true}
  const N=byW?'N':'n',K=byW?'K':'k',R=byW?'R':'r',B=byW?'B':'b',Q=byW?'Q':'q';
  for(const[dx,dy]of KN){const x=f+dx,y=r+dy;if(x>=0&&x<8&&y>=0&&y<8&&b[y*8+x]===N)return true}
  for(const[dx,dy]of KG){const x=f+dx,y=r+dy;if(x>=0&&x<8&&y>=0&&y<8&&b[y*8+x]===K)return true}
  for(const[dx,dy]of RD){let x=f+dx,y=r+dy;while(x>=0&&x<8&&y>=0&&y<8){const c=b[y*8+x];if(c!=='.'){if(c===R||c===Q)return true;break}x+=dx;y+=dy}}
  for(const[dx,dy]of BD){let x=f+dx,y=r+dy;while(x>=0&&x<8&&y>=0&&y<8){const c=b[y*8+x];if(c!=='.'){if(c===B||c===Q)return true;break}x+=dx;y+=dy}}
  return false}
function chPseudo(S,i){const b=S.b,c=b[i];if(c==='.')return[];const w=isWc(c),f=i&7,r=i>>3,out=[],p=c.toUpperCase();
  const add=(x,y)=>{if(x<0||x>7||y<0||y>7)return false;const j=y*8+x,t=b[j];if(t==='.'){out.push(j);return true}if(isWc(t)!==w)out.push(j);return false};
  if(p==='P'){const d=w?1:-1,y=r+d;if(y>=0&&y<8){if(b[y*8+f]==='.'){out.push(y*8+f);if(r===(w?1:6)&&b[(r+2*d)*8+f]==='.')out.push((r+2*d)*8+f)}
      for(const df of[-1,1]){const x=f+df;if(x<0||x>7)continue;const j=y*8+x,t=b[j];if((t!=='.'&&isWc(t)!==w)||j===S.ep)out.push(j)}}}
  else if(p==='N')for(const[dx,dy]of KN)add(f+dx,r+dy);
  else if(p==='K'){for(const[dx,dy]of KG)add(f+dx,r+dy);const home=w?4:60;
    if(i===home&&!chAttacked(b,i,!w)){const R=w?'R':'r';
      if(S.cs.includes(w?'K':'k')&&b[home+1]==='.'&&b[home+2]==='.'&&b[home+3]===R&&!chAttacked(b,home+1,!w)&&!chAttacked(b,home+2,!w))out.push(home+2);
      if(S.cs.includes(w?'Q':'q')&&b[home-1]==='.'&&b[home-2]==='.'&&b[home-3]==='.'&&b[home-4]===R&&!chAttacked(b,home-1,!w)&&!chAttacked(b,home-2,!w))out.push(home-2)}}
  else{for(const[dx,dy]of(p==='R'?RD:p==='B'?BD:KG)){let x=f+dx,y=r+dy;while(add(x,y)){x+=dx;y+=dy}}}
  return out}
function chApply(S,a,z){const b=S.b.slice(),c=b[a],w=isWc(c),p=c.toUpperCase();let cap=b[z];b[z]=c;b[a]='.';
  if(p==='P'&&z===S.ep&&cap==='.'){const k=z+(w?-8:8);cap=b[k];b[k]='.'}
  if(p==='P'&&((z>>3)===7||(z>>3)===0))b[z]=w?'Q':'q';
  if(p==='K'&&Math.abs(z-a)===2){if(z>a){b[a+1]=b[a+3];b[a+3]='.'}else{b[a-1]=b[a-4];b[a-4]='.'}}
  let cs=S.cs;if(p==='K')cs=cs.replace(w?/[KQ]/g:/[kq]/g,'');for(const[sq,ch]of[[0,'Q'],[7,'K'],[56,'q'],[63,'k']])if(a===sq||z===sq)cs=cs.replace(ch,'');
  return{b,w:!w,cs,ep:p==='P'&&Math.abs(z-a)===16?(a+z)/2:-1,hm:(p==='P'||cap!=='.')?0:S.hm+1,n:S.n+1,g:S.g,last:[a,z],over:''}}
function chLegal(S,i){const c=S.b[i];if(c==='.'||isWc(c)!==S.w)return[];return chPseudo(S,i).filter(z=>{const N=chApply(S,i,z);return!chAttacked(N.b,N.b.indexOf(S.w?'K':'k'),!S.w)})}
function chAll(S){const L=[];for(let i=0;i<64;i++){const c=S.b[i];if(c!=='.'&&isWc(c)===S.w)for(const z of chLegal(S,i))L.push([i,z])}return L}
const chCheck=S=>chAttacked(S.b,S.b.indexOf(S.w?'K':'k'),!S.w);
function chStatus(S){if(!chAll(S).length)return chCheck(S)?(S.w?'black':'white'):'stale';if(S.hm>=100)return'fifty';
  const pc=S.b.filter(c=>c!=='.'&&c!=='K'&&c!=='k');if(!pc.length||(pc.length===1&&/[NBnb]/.test(pc[0])))return'material';return''}
// the bot: a small alpha-beta search (3 plies on a computer, 2 on a headset)
const PVAL={P:100,N:320,B:330,R:500,Q:900,K:0};
function chEval(b){let s=0;for(let i=0;i<64;i++){const c=b[i];if(c==='.')continue;const u=c.toUpperCase(),w=isWc(c),f=i&7,r=i>>3,rr=w?r:7-r,cen=3.5-Math.max(Math.abs(f-3.5),Math.abs(r-3.5));
  let v=PVAL[u];if(u==='P')v+=rr*7+(f>1&&f<6?rr*3:0);else if(u==='N'||u==='B')v+=cen*11;else if(u==='Q')v+=cen*3;else if(u==='R')v+=rr===6?18:0;else v+=(rr===0?14:0)-cen*7;s+=w?v:-v}return s}
function chSearch(S,d,al,be){if(d===0)return(S.w?1:-1)*chEval(S.b);const L=chAll(S);if(!L.length)return chCheck(S)?-99999-d:0;
  L.sort((x,y)=>(S.b[y[1]]!=='.'?PVAL[S.b[y[1]].toUpperCase()]:0)-(S.b[x[1]]!=='.'?PVAL[S.b[x[1]].toUpperCase()]:0));
  let best=-1e9;for(const[a,z]of L){const v=-chSearch(chApply(S,a,z),d-1,-be,-al);if(v>best)best=v;if(v>al)al=v;if(al>=be)break}return best}
function chBotMove(S){const L=chAll(S),d=window.HUSH_BOOT&&HUSH_BOOT.quest?2:3;let best=null,bv=-1e9;
  for(const[a,z]of L){const v=-chSearch(chApply(S,a,z),d-1,-1e9,1e9)+Math.random()*14;if(v>bv){bv=v;best=[a,z]}}return best}
// state, shared over the network: board + whose seat is whose (+ the creator's bot)
const CHG={S:chNew(0),seat:['',''],bot:-1,botOwner:'',sel:-1,legal:[],hover:-1,held:null,pcs:[],board:null,lab:null,dirty:true,botT:0,overT:0,seatT:0,sendT:0,pads:{}};
const CHM={w:M_(0xf0e6d2,.28,0),b:M_(0x1a1614,.25,.05)},chSeatPos=[BP(-5,15.75),BP(-5,17.85)];
function chessBuild(){if(CHG.board)return;
  const[c]=mk(512,512),t=tex(c);t.wrapS=t.wrapT=THREE.ClampToEdgeWrapping;CHG.board={c,t};
  const m=new THREE.Mesh(new THREE.PlaneGeometry(CHS.q*8,CHS.q*8),new THREE.MeshStandardMaterial({map:t,roughness:.35}));m.rotation.x=-Math.PI/2;m.position.set(CHS.tx,CHS.y-.002,CHS.tz);LABL.add(m);
  CHG.lab=labLabel(.95,.3);CHG.lab.sp.position.set(CHS.tx,CHS.y+1.3,CHS.tz);LABL.add(CHG.lab.sp);
  CHG.pads.reset=labPad(BP(-5+.4,16.8-.42,.81),_labUp,'NEW GAME','',0x3aa0d0,()=>chessReset(),.3);
  labCreator();chessSync(true)}
function chessPieceMesh(c){const g=LAB.CP[c.toUpperCase()];if(!g)return null;const m=new THREE.Mesh(g,isWc(c)?CHM.w:CHM.b);if(!isWc(c)&&c==='n')m.rotation.y=Math.PI;m.userData.c=c;LABL.add(m);return m}
// put meshes where the board says, sliding the ones that moved; captured pieces line up beside the board
function chessSync(snap){if(!CHG.board)return;const b=CHG.S.b,used=new Set(),list=[];
  for(const P of CHG.pcs){if(P.sq>=0&&b[P.sq]===P.c&&!used.has(P.sq)){used.add(P.sq);list.push(P);P.keep=true}else P.keep=false}
  const free=CHG.pcs.filter(P=>!P.keep);
  for(let i=0;i<64;i++){const c=b[i];if(c==='.'||used.has(i))continue;let k=free.findIndex(P=>P.c===c&&P.sq>=0);if(k<0)k=free.findIndex(P=>P.c===c);
    let P;if(k>=0){P=free.splice(k,1)[0]}else{const pk=free.findIndex(P=>isWc(P.c)===isWc(c)&&P.c.toUpperCase()==='P');if(pk>=0){P=free.splice(pk,1)[0];P.m.geometry=LAB.CP[c.toUpperCase()];P.c=c}else{const m=chessPieceMesh(c);if(!m)continue;P={m,c,sq:-1};P.m.position.copy(sqPos(i))}}
    P.sq=i;P.to=sqPos(i).clone();if(snap)P.m.position.copy(P.to);list.push(P);used.add(i)}
  let cw=0,cb=0;for(const P of free){const w=isWc(P.c),k=w?cw++:cb++;P.sq=-1;P.to=new THREE.Vector3(CHS.tx+(w?1:-1)*(.43+(k>>3)*.075),CHS.y-.017,CHS.tz-(-.28+(k&7)*.08));P.cap=true;if(snap)P.m.position.copy(P.to);list.push(P)}
  for(const P of list){if(P.sq>=0)P.cap=false;P.m.scale.setScalar(P.cap?.78:1)}
  CHG.pcs=list;CHG.dirty=true}
const chName=i=>{const id=CHG.seat[i];if(!id)return CHG.bot===i?'BOT':'(empty)';if(id==='BOT')return'BOT';if(id===labMe())return myName;const P=MP.players.get(id);return P?P.name:'?'};
const chSeatValid=i=>{const id=CHG.seat[i];return id&&(id==='BOT'||id===labMe()||MP.players.has(id))};
const chMySeat=()=>CHG.seat[0]===labMe()?0:CHG.seat[1]===labMe()?1:-1;
function chessDraw(){if(!CHG.board)return;const g=CHG.board.c.getContext('2d'),S=CHG.S,Q=64,ck=chCheck(S)?S.b.indexOf(S.w?'K':'k'):-1;
  for(let i=0;i<64;i++){const f=i&7,r=i>>3,x=f*Q,y=(7-r)*Q;g.fillStyle=(f+r)%2?'#ead8b2':'#7c4c2a';g.fillRect(x,y,Q,Q);
    if(i===S.last[0]||i===S.last[1]){g.fillStyle='rgba(255,220,60,.38)';g.fillRect(x,y,Q,Q)}
    if(i===ck){g.fillStyle='rgba(255,40,30,.6)';g.fillRect(x,y,Q,Q)}
    if(i===CHG.sel){g.fillStyle='rgba(60,150,255,.5)';g.fillRect(x,y,Q,Q)}
    if(CHG.legal.includes(i)){if(i===CHG.hover){g.fillStyle='rgba(255,150,30,.85)';g.fillRect(x+3,y+3,Q-6,Q-6)}else{g.fillStyle='rgba(40,200,90,.75)';g.beginPath();g.arc(x+Q/2,y+Q/2,S.b[i]!=='.'?Q*.44:Q*.17,0,7);if(S.b[i]!=='.'){g.lineWidth=6;g.strokeStyle='rgba(40,200,90,.85)';g.stroke()}else g.fill()}}
    else if(i===CHG.hover&&CHG.sel<0&&!CHG.held){g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x,y,Q,Q)}}
  g.font='bold 13px monospace';g.fillStyle='rgba(30,20,10,.7)';for(let f=0;f<8;f++)g.fillText('abcdefgh'[f],f*Q+3,509);for(let r=0;r<8;r++)g.fillText(String(r+1),3,(7-r)*Q+14);
  CHG.board.t.needsUpdate=true;
  const ov=S.over,turn=S.w?'WHITE':'BLACK',ms=chMySeat();let st;
  if(ov==='white'||ov==='black')st={t:'CHECKMATE! '+(ov==='white'?chName(0):chName(1))+' WINS',c:'#ffd24a'};else if(ov)st={t:'DRAW ('+({stale:'stalemate',fifty:'50 moves',material:'not enough pieces'}[ov])+')',c:'#ffd24a'};
  else st={t:(chCheck(S)?'CHECK! ':'')+turn+' TO MOVE'+(ms>=0&&(ms===0)===S.w?' (YOU)':''),c:chCheck(S)?'#ff6a5a':'#a8f0e0'};
  CHG.lab.draw([{t:'CHESS'},{t:'WHITE '+chName(0)+'  vs  BLACK '+chName(1),c:'#e8e8e8'},st,{t:ms<0?'sit in a chair to play':inVR?'trigger: pick up a piece':'E: pick a piece, E: place it',c:'#80a8a0'}]);CHG.dirty=false}
function chessSend(){if(mpOn())mpSend({t:'chess',S:CHG.S,seat:CHG.seat,bot:CHG.bot,bo:CHG.botOwner})}
function chessMove(a,z){const S=CHG.S,c=S.b[a],cap=S.b[z]!=='.'||(c.toUpperCase()==='P'&&z===S.ep);const N=chApply(S,a,z);N.over=chStatus(N);CHG.S=N;CHG.sel=-1;CHG.legal=[];chessSync(false);chessSend();
  labBeep(cap?320:520,.07,.1,'triangle');if(N.over)labTune(N.over==='white'||N.over==='black'?[523,659,784,1046]:[440,415,392],.12);else if(chCheck(N))labBeep(880,.15,.1,'square',.08)}
function chessReset(){const ms=chMySeat();if(ms<0&&!CHG.S.over&&CHG.S.n>0){showFloor('Only a player in a chair can start a new game.');return}CHG.S=chNew((CHG.S.g||0)+1);CHG.sel=-1;CHG.legal=[];CHG.held=null;chessSync(false);chessSend();labTune([392,523],.1)}
function chessFrame(dt){if(!CHG.board)return;const S=CHG.S,me=labMe(),here=onLab();
  // seats: stand at a chair to take it, walk away to leave it
  for(let i=0;i<2;i++){if(CHG.seat[i]&&!chSeatValid(i)){CHG.seat[i]='';CHG.dirty=true}}
  if(here){const ms=chMySeat();for(let i=0;i<2;i++){const d=Math.hypot(pos.x-chSeatPos[i].x,pos.z-chSeatPos[i].z);
      if(ms<0&&d<.75&&!CHG.seat[i]&&CHG.bot!==i){CHG.seat[i]=me;CHG.dirty=true;chessSend();labBeep(660,.06,.08,'triangle');showFloor('You play '+(i===0?'WHITE':'BLACK')+'. '+(inVR?'Use the trigger to pick up a piece.':'Look at a piece and press E.'))}
      if(ms===i&&d>1.6){CHG.seat[i]='';CHG.sel=-1;CHG.legal=[];CHG.held=null;CHG.dirty=true;chessSend()}}}
  else{const ms=chMySeat();if(ms>=0){CHG.seat[ms]='';CHG.dirty=true;chessSend()}}
  if(CHG.bot>=0&&CHG.botOwner&&CHG.botOwner!==me&&!MP.players.has(CHG.botOwner)){for(let i=0;i<2;i++)if(CHG.seat[i]==='BOT')CHG.seat[i]='';CHG.bot=-1;CHG.botOwner='';CHG.dirty=true}
  // the creator's bot plays its seat
  if(CHG.bot>=0&&CHG.botOwner===me&&!S.over&&(CHG.bot===0)===S.w){CHG.botT+=dt;if(CHG.botT>1.1){CHG.botT=0;const mv=chBotMove(S);if(mv)chessMove(mv[0],mv[1])}}else CHG.botT=0;
  const ms=chMySeat(),myTurn=ms>=0&&!S.over&&(ms===0)===S.w;let hov=-1;
  if(myTurn&&inVR){for(const k of['left','right']){const h=hands[k];if(!h||!h.grip)continue;const tr=h.trigIn||0,was=h._chT||0;h._chT=tr;
      if(!CHG.held&&tr>.7&&was<=.7){let best=-1,bd=.1;for(const P of CHG.pcs){if(P.sq<0||isWc(P.c)!==S.w)continue;const d=Math.hypot(h.last.x-P.m.position.x,h.last.y-(P.m.position.y+.05),h.last.z-P.m.position.z);if(d<bd){bd=d;best=P.sq}}
        if(best>=0){CHG.held={k,sq:best,P:CHG.pcs.find(P=>P.sq===best)};CHG.sel=best;CHG.legal=chLegal(S,best);hapt(k,.5,30);CHG.dirty=true}}
      if(CHG.held&&CHG.held.k===k){const P=CHG.held.P;P.m.position.set(h.last.x,Math.max(CHS.y,h.last.y-.06),h.last.z);P.to=null;
        hov=h.last.y<CHS.y+.4?posSq(h.last.x,h.last.z):-1;if(hov!==CHG.hover&&CHG.legal.includes(hov))hapt(k,.25,15);
        if(tr<.4){const z=hov,a=CHG.held.sq;CHG.held=null;if(CHG.legal.includes(z))chessMove(a,z);else{CHG.sel=-1;CHG.legal=[];P.to=sqPos(a).clone();CHG.dirty=true}}}}}
  else if(!inVR&&here&&ms>=0){camera.getWorldPosition(_mv1);camera.getWorldDirection(_mv2);if(_mv2.y<-.05){const k=(CHS.y-_mv1.y)/_mv2.y,x=_mv1.x+_mv2.x*k,z=_mv1.z+_mv2.z*k;if(k<3)hov=posSq(x,z)}}
  if(CHG.held&&!myTurn){CHG.held=null;CHG.sel=-1;CHG.legal=[];chessSync(false)}
  if(hov!==CHG.hover){CHG.hover=hov;CHG.dirty=true}
  for(const P of CHG.pcs)if(P.to)P.m.position.lerp(P.to,Math.min(1,dt*12));
  if(S.over){CHG.overT+=dt;if(CHG.overT>25&&ms>=0)chessReset()}else CHG.overT=0;
  CHG.sendT-=dt;if(CHG.sendT<=0){CHG.sendT=4;if(ms>=0||CHG.botOwner===me)chessSend()}
  if(CHG.dirty)chessDraw();
  if(here&&ms>=0&&!inVR&&CHG.hover>=0)LABHINT=(padConnected?'A':'E')+' — '+(CHG.sel>=0&&CHG.legal.includes(CHG.hover)?'move here':S.b[CHG.hover]!=='.'&&isWc(S.b[CHG.hover])===S.w&&myTurn?'pick this piece':'cancel');}
function chessKey(){const ms=chMySeat();if(ms<0||CHG.hover<0)return false;const S=CHG.S;if(S.over||(ms===0)!==S.w){showFloor(S.over?'The game is over. Press NEW GAME.':'Wait for your turn.');return true}
  const i=CHG.hover;if(CHG.sel>=0&&CHG.legal.includes(i)){chessMove(CHG.sel,i);return true}
  if(S.b[i]!=='.'&&isWc(S.b[i])===S.w){CHG.sel=i;CHG.legal=chLegal(S,i);CHG.dirty=true;labBeep(700,.04,.06,'triangle');return true}
  CHG.sel=-1;CHG.legal=[];CHG.dirty=true;return true}
function chessMsg(m){const S=m.S;if(!S||!Array.isArray(S.b)||S.b.length!==64)return;S.b=S.b.map(c=>/^[PNBRQKpnbrqk.]$/.test(c)?c:'.');
  const L=CHG.S,newer=(S.g|0)>(L.g|0)||((S.g|0)===(L.g|0)&&(S.n|0)>(L.n|0));
  if(newer){const moved=(S.n|0)===(L.n|0)+1;CHG.S={b:S.b,w:!!S.w,cs:String(S.cs||''),ep:S.ep|0,hm:S.hm|0,n:S.n|0,g:S.g|0,last:Array.isArray(S.last)?S.last.map(v=>v|0):[-1,-1],over:String(S.over||'')};
    CHG.sel=-1;CHG.legal=[];if(CHG.held)CHG.held=null;chessSync(!moved);if(moved&&onLab()&&Math.hypot(pos.x-CHS.tx,pos.z-CHS.tz)<8)labBeep(520,.07,.08,'triangle')}
  if(Array.isArray(m.seat)){const me=labMe();for(let i=0;i<2;i++){const id=String(m.seat[i]||'');if(CHG.seat[i]===me&&id!==me)continue;if(id===me&&CHG.seat[i]!==me)continue;CHG.seat[i]=id}}
  if(m.bo!==labMe()){CHG.bot=m.bot|0;CHG.botOwner=String(m.bo||'');if(CHG.bot<0)CHG.botOwner=''}CHG.dirty=true}

/* ------------------------------------------- ARM WRESTLING ------------------------------------------- */
const AWT=BP(-1,19,1.03),AWS=[BP(-1.85,19),BP(-.15,19)],AWC=['#2ae0c8','#ff4a3a'];
const AW={ph:'idle',A:0,sc:[0,0],side:['',''],ready:[0,0],bot:-1,botOwner:'',pt:0,win:-1,auth:'',seen:0,sendT:0,
  my:{ang:0,spd:2.8,zc:1.2,zw:1,hits:0,cool:0,prev:0},bt:{ang:0,spd:2.8,zc:2,zw:1,hits:0,aim:0,cool:0},dial:[],arms:null,board:null,lights:[],pads:{}};
{// two dials back to back over the table: each faces its player. Hidden until a match starts.
 const mk1=(s)=>{const g=new THREE.Group();g.position.set(AWT.x+s*.012,LBY+1.88,AWT.z);g.rotation.y=s<0?-Math.PI/2:Math.PI/2;LABL.add(g);
   const back=new THREE.Mesh(new THREE.CircleGeometry(.235,48),new THREE.MeshBasicMaterial({color:0x081420,transparent:true,opacity:.82,toneMapped:false}));g.add(back);
   const ring=new THREE.Mesh(new THREE.RingGeometry(.17,.205,64),new THREE.MeshBasicMaterial({color:s<0?0x2ae0c8:0xff5a48,toneMapped:false}));ring.position.z=.002;g.add(ring);
   const zone=new THREE.Mesh(new THREE.RingGeometry(.162,.214,32,1,0,1),new THREE.MeshBasicMaterial({color:0xffffff,toneMapped:false}));zone.position.z=.004;g.add(zone);
   const nd=new THREE.Group();nd.position.z=.006;g.add(nd);const nm=new THREE.Mesh(new THREE.PlaneGeometry(.016,.215),new THREE.MeshBasicMaterial({color:0xff2a1a,toneMapped:false}));nm.position.y=.1;nd.add(nm);
   const hub=new THREE.Mesh(new THREE.CircleGeometry(.024,20),new THREE.MeshBasicMaterial({color:0xff2a1a,toneMapped:false}));hub.position.z=.008;g.add(hub);
   const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:haloT,color:s<0?0x2ae0c8:0xff5a48,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.4}));halo.scale.set(.75,.75,1);halo.position.z=-.01;g.add(halo);
   const txt=labLabel(.42,.12,256);txt.sp.position.set(0,.3,.01);g.add(txt.sp);g.visible=false;return{g,zone,nd,ring,txt,zk:''}};
 AW.dial=[mk1(-1),mk1(1)];
 // the two forearms locked over the table, tilting as the fight goes
 const ag=new THREE.Group();LABL.add(ag);const cg=new THREE.CylinderGeometry(.045,.055,1,14);cg.translate(0,.5,0);
 const a0=new THREE.Mesh(cg,M_(0x2ab8a8,.6)),a1=new THREE.Mesh(cg,M_(0xd8402e,.6)),fist=new THREE.Mesh(SPH0,M_(0xc8a080,.7));fist.scale.set(.075,.08,.07);ag.add(a0,a1,fist);ag.visible=false;AW.arms={ag,a:[a0,a1],fist};
 AW.board=labScreen(BP(2.74,19.3,2.05),-Math.PI/2,2.3,.62,768);
 for(let s=0;s<2;s++)for(let k=0;k<2;k++){const m=new THREE.Mesh(SPH0,M_(0x222222,.4,0,{emissive:s?0xff3a2a:0x2ae0c8,emissiveIntensity:0}));m.scale.setScalar(.022);m.position.copy(BP(-1+(s?.42:-.42),19+(k-.5)*.1,1.0));LABL.add(m);AW.lights.push(m)}}
const awName=i=>{const id=AW.side[i];if(!id)return AW.bot===i?'BOT':'---';if(id==='BOT')return'BOT';if(id===labMe())return myName;const P=MP.players.get(id);return P?P.name:'?'};
function awSpots(){// who stands on each ring (everyone works this out the same way)
  const s=['',''],me=labMe(),near=(x,z,i)=>Math.hypot(x-AWS[i].x,z-AWS[i].z)<.55;
  for(let i=0;i<2;i++){if(onLab()&&near(pos.x,pos.z,i))s[i]=me;else for(const P of MP.players.values())if(P.init&&Math.abs(P.hp.y-LBY-1)<2&&near(P.hp.x,P.hp.z,i)){s[i]=P.id;break}}
  for(let i=0;i<2;i++)if(!s[i]&&AW.bot===i)s[i]='BOT';return s}
const awAuth=s=>s[0]&&s[0]!=='BOT'?s[0]:s[1]&&s[1]!=='BOT'?s[1]:'';
function awNewDial(D,first){D.spd=first?2.6+Math.random()*.4:Math.min(9,D.spd*1.13);D.zw=first?1.05:Math.max(.2,D.zw*.86);D.zc=Math.random()*Math.PI*2;if(first){D.hits=0;D.ang=Math.random()*6}}
function awSend(){if(mpOn())mpSend({t:'aw',ph:AW.ph,A:+AW.A.toFixed(3),sc:AW.sc,side:AW.side,ready:AW.ready,bot:AW.bot,bo:AW.botOwner,pt:+AW.pt.toFixed(2),win:AW.win})}
function awEvent(i,e){// only the authority runs this
  if(e==='ready'){if(AW.ph==='ready'){AW.ready[i]=1;labBeep(600,.06,.07,'triangle')}return}
  if(AW.ph!=='play')return;const d=e==='hit'?.2:-.08;AW.A+=i===0?-d:d;
  if(Math.abs(AW.A)>=1){const w=AW.A<0?0:1;AW.sc[w]++;AW.win=w;AW.ph=AW.sc[w]>=2?'done':'round';AW.pt=AW.ph==='done'?6:2.6;awFx(AW.ph==='done'?'win':'round')}awSend()}
function awFx(k){if(k==='round')labTune([523,659],.1);else if(k==='win')labTune([523,659,784,1046,784,1046],.11);else if(k==='go')labBeep(1046,.25,.1,'square');else if(k==='tick')labBeep(660,.08,.08,'square')}
function awPress(){// my trigger / E while on a ring
  const i=AW.side[0]===labMe()?0:AW.side[1]===labMe()?1:-1;if(i<0)return false;const amA=AW.auth===labMe();
  if(AW.ph==='ready'){if(amA)awEvent(i,'ready');else mpSend({t:'awe',s:i,e:'ready'});AW.ready[i]=1;return true}
  if(AW.ph==='play'){const D=AW.my;if(D.cool>0)return true;D.cool=.22;const a=((D.ang-D.zc)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI,hit=Math.abs(a)<=D.zw/2;
    if(hit){D.hits++;awNewDial(D,false);labBeep(990,.07,.1,'square');for(const k of['left','right'])hapt(k,.7,40)}else{labBeep(130,.18,.12,'sawtooth');for(const k of['left','right'])hapt(k,.3,120);AW.dial[i].shake=.25}
    if(amA)awEvent(i,hit?'hit':'miss');else mpSend({t:'awe',s:i,e:hit?'hit':'miss'});return true}
  return i>=0}
function awFrame(dt){const me=labMe(),here=onLab();
  const s=awSpots(),auth=awAuth(s);
  if(auth===me){AW.auth=me;// I run the match
    const changed=s[0]!==AW.side[0]||s[1]!==AW.side[1];
    if(changed){const busy=['ready','count','play','round'].includes(AW.ph);AW.side=s;if(busy&&(!s[0]||!s[1])){AW.ph='idle';AW.A=0;AW.sc=[0,0];showFloor('The arm wrestle was called off.')}AW.ready=[0,0];if(AW.ph!=='done'&&!busy)AW.ph=s[0]&&s[1]?'ready':'idle';awSend()}
    if(AW.ph==='idle'&&s[0]&&s[1]){AW.ph='ready';AW.ready=[0,0];awSend()}
    if(AW.ph==='ready'){for(let i=0;i<2;i++)if(AW.side[i]==='BOT')AW.ready[i]=1;if(AW.ready[0]&&AW.ready[1]){AW.ph='count';AW.pt=3;AW.A=0;AW.win=-1;awSend()}}
    else if(AW.ph==='count'){const o=Math.ceil(AW.pt);AW.pt-=dt;if(Math.ceil(AW.pt)!==o&&AW.pt>0)awFx('tick');if(AW.pt<=0){AW.ph='play';AW.A=0;awFx('go');awSend()}}
    else if(AW.ph==='round'){AW.pt-=dt;if(AW.pt<=0){AW.ph='count';AW.pt=3;AW.A=0;AW.win=-1;awSend()}}
    else if(AW.ph==='done'){AW.pt-=dt;if(AW.pt<=0){AW.ph=AW.side[0]&&AW.side[1]?'ready':'idle';AW.sc=[0,0];AW.A=0;AW.win=-1;AW.ready=[0,0];awSend()}}
    // the creator's bot
    const bi=AW.side.indexOf('BOT');if(bi>=0&&AW.ph==='play'){const B=AW.bt;B.ang+=B.spd*dt;B.cool-=dt;
      const a=((B.ang-B.zc-B.aim)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI;
      if(B.cool<=0&&Math.abs(a)<.08){B.cool=.4;const r=((B.ang-B.zc)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI,hit=Math.abs(r)<=B.zw/2;
        if(hit){B.hits++;awNewDial(B,false)}awEvent(bi,hit?'hit':'miss');B.aim=(Math.random()-.5)*(.25+B.hits*.07)}}
    AW.sendT-=dt;if(AW.sendT<=0&&AW.ph!=='idle'){AW.sendT=2;awSend()}}
  else{if(AW.auth===me)AW.auth='';if(!auth&&AW.ph!=='idle'&&t-AW.seen>3){AW.ph='idle';AW.side=s}if(AW.ph==='idle')AW.side=s}
  const myI=AW.side[0]===me?0:AW.side[1]===me?1:-1;
  // a new round resets the dials
  if(AW.ph==='count'&&AW._lp!=='count'){awNewDial(AW.my,true);awNewDial(AW.bt,true);AW.bt.aim=(Math.random()-.5)*.25}AW._lp=AW.ph;
  // my trigger (VR)
  if(inVR&&myI>=0){for(const k of['left','right']){const h=hands[k];if(!h)continue;const tr=h.trigIn||0,was=h._awT||0;h._awT=tr;if(tr>.7&&was<=.7)awPress()}}
  AW.my.cool-=dt;if(AW.ph==='play')AW.my.ang+=AW.my.spd*dt;
  // dials: only during a match
  const live=['count','play','round'].includes(AW.ph);
  AW.dial.forEach((D,i)=>{D.g.visible=live;if(!live)return;const st=AW.side[i]==='BOT'?AW.bt:AW.side[i]===me?AW.my:null;
    if(st){const zk=st.zc.toFixed(2)+st.zw.toFixed(2);if(zk!==D.zk){D.zk=zk;D.zone.geometry.dispose();D.zone.geometry=new THREE.RingGeometry(.162,.214,24,1,Math.PI/2-st.zc-st.zw/2,st.zw)}D.nd.rotation.z=-st.ang;D.zone.visible=true}
    else{D.nd.rotation.z=-t*3.1;D.zone.visible=false}
    D.shake=Math.max(0,(D.shake||0)-dt);D.g.position.y=LBY+1.88+(D.shake>0?Math.sin(t*90)*.01:0);
    const msg=AW.ph==='count'?String(Math.max(1,Math.ceil(AW.pt))):AW.ph==='round'?(AW.win===i?'ROUND!':'...'):(st===AW.my?'TRIGGER IN WHITE':'');
    if(msg!==D.msg){D.msg=msg;D.txt.draw([msg],{bg:'rgba(0,0,0,0)',edge:'rgba(0,0,0,0)'})}});
  // arms
  const AR=AW.arms;AR.ag.visible=live;if(live){AW.vA=(AW.vA||0)+(AW.A-(AW.vA||0))*Math.min(1,dt*10);const th=AW.vA*1.15,cx=AWT.x-Math.sin(th)*.3,cy=AWT.y+.06+Math.cos(th)*.3,cz=AWT.z;
    AR.fist.position.set(cx,cy,cz);[-1,1].forEach((sd,i)=>{const ex=AWT.x+sd*.26,ey=AWT.y+.08,m=AR.a[i];m.position.set(ex,ey,cz);_mv3.set(cx-ex,cy-ey,0);const L=_mv3.length();m.scale.set(1,L,1);m.quaternion.setFromUnitVectors(_labUp,_mv3.normalize())})}
  AW.lights.forEach((m,k)=>{const s=k>>1,n=k&1;m.material.emissiveIntensity=AW.sc[s]>n?1.6:.05});
  // scoreboard
  const key=AW.ph+'|'+AW.sc+'|'+AW.side+'|'+AW.ready+'|'+(AW.ph==='count'?Math.ceil(AW.pt):'')+'|'+AW.win;if(key!==AW.bk){AW.bk=key;const B=AW.board,g=B.g;g.fillStyle='#061016';g.fillRect(0,0,B.W,B.H);g.strokeStyle='#3ad0c8';g.lineWidth=6;g.strokeRect(3,3,B.W-6,B.H-6);
    g.textAlign='center';g.font='bold 40px "Courier New", monospace';g.fillStyle='#e8fffc';g.fillText('ARM WRESTLE',B.W/2,48);
    g.font='bold 34px "Courier New", monospace';g.fillStyle=AWC[0];g.textAlign='left';g.fillText(awName(0),24,104,280);g.textAlign='right';g.fillStyle=AWC[1];g.fillText(awName(1),B.W-24,104,280);
    g.textAlign='center';g.fillStyle='#ffffff';g.font='bold 52px "Courier New", monospace';g.fillText(AW.sc[0]+' - '+AW.sc[1],B.W/2,112);
    const st=AW.ph==='idle'?(AW.side[0]||AW.side[1]?'waiting for a challenger':'stand on a ring to play'):AW.ph==='ready'?(inVR?'both press TRIGGER to start':'both press E / TRIGGER to start')+'  '+(AW.ready[0]?'✓':'·')+' '+(AW.ready[1]?'✓':'·'):
      AW.ph==='count'?'get ready... '+Math.max(1,Math.ceil(AW.pt)):AW.ph==='play'?'hit the trigger when the needle is in the white!':AW.ph==='round'?awName(AW.win)+' takes the round':awName(AW.win)+' WINS!';
    g.font='26px "Courier New", monospace';g.fillStyle='#a8f0e0';g.fillText(st,B.W/2,170,B.W-30);B.t.needsUpdate=true}
  if(here&&myI>=0&&!inVR&&(AW.ph==='ready'||AW.ph==='play'))LABHINT=(padConnected?'A':'E')+(AW.ph==='ready'?' — ready':' — hit!')}
function awMsg(m){if(m.t==='awe'){if(AW.auth===labMe()){const i=m.s|0;if(AW.side[i]&&AW.side[i]===m.from)awEvent(i,m.e==='hit'?'hit':m.e==='miss'?'miss':'ready')}return}
  if(m.from===labMe()||AW.auth===labMe())return;AW.seen=t;const p=String(m.ph||'idle');if(!['idle','ready','count','play','round','done'].includes(p))return;
  if(p==='round'&&AW.ph!=='round')awFx('round');if(p==='done'&&AW.ph!=='done')awFx('win');if(p==='play'&&AW.ph==='count')awFx('go');
  AW.ph=p;AW.A=Math.max(-1.2,Math.min(1.2,+m.A||0));AW.sc=Array.isArray(m.sc)?[m.sc[0]|0,m.sc[1]|0]:[0,0];AW.side=Array.isArray(m.side)?[String(m.side[0]||''),String(m.side[1]||'')]:['',''];
  AW.ready=Array.isArray(m.ready)?[m.ready[0]|0,m.ready[1]|0]:[0,0];AW.bot=m.bot|0;AW.botOwner=String(m.bo||'');AW.pt=+m.pt||0;AW.win=m.win|0}

/* -------------------------------------------- FARMING -------------------------------------------- */
// every player has a plot in the BioScience wing. What grows there is saved on this device.
const CROPS=[{n:'LETTUCE',lv:1,cost:4,t:75,sell:10},{n:'CARROT',lv:2,cost:8,t:120,sell:20},{n:'TOMATO',lv:3,cost:15,t:200,sell:38},{n:'PUMPKIN',lv:4,cost:26,t:320,sell:70},{n:'GLOWBERRY',lv:6,cost:50,t:520,sell:150}];
const lvCost=lv=>Math.round(25*Math.pow(lv,1.7)),WMAX=150,FARMK='hush-farm';
let FM={c:25,lv:1,tank:100,fert:0,sel:0,seeds:[2,0,0,0,0],bask:[],sq:Array(24).fill(null),ts:Date.now(),sold:0};
try{const o=JSON.parse(localStorage.getItem(FARMK)||'null');if(o&&Array.isArray(o.sq)&&o.sq.length===24){FM=Object.assign(FM,o);FM.seeds=(o.seeds||[]).concat([0,0,0,0,0]).slice(0,5).map(v=>Math.max(0,v|0));FM.bask=(o.bask||[]).filter(k=>CROPS[k]).slice(0,12);
  const el=Math.min(86400*3,Math.max(0,(Date.now()-(o.ts||Date.now()))/1000));for(const q of FM.sq)if(q&&CROPS[q.k]){const gt=Math.min(el,q.w||0);q.g=Math.min(1,(q.g||0)+gt/CROPS[q.k].t*(q.f?2:1));q.w=Math.max(0,(q.w||0)-el)}}}catch(e){}
let farmSaveT=0,farmDirty=true,farmSendT=0;const farmSave=()=>{FM.ts=Date.now();try{localStorage.setItem(FARMK,JSON.stringify(FM))}catch(e){}};
const PLOTS=(LABD&&LABD.plots||[]).map(([px,py,rz],i)=>({i,px,py,rz,c:Math.cos(rz),s:Math.sin(rz),own:'',st:null,mesh:Array(24).fill(null),mk:Array(24).fill(''),sign:null,water:null}));
const plotW=(P,lx,ly,lz=0)=>BP(P.px+P.c*lx-P.s*ly,P.py+P.s*lx+P.c*ly,lz);
function plotLocal(P,x,z){const bx=x-LOX-P.px,by=LOZ-z-P.py;return[P.c*bx+P.s*by,-P.s*bx+P.c*by]}
const SQL=q=>{const b=q>>3,r=(q>>1)&3,c=q&1;return[-2.2+2.2*b+(c-.5)*.7,(r-1.5)*.7]};
function plotSquareAt(P,x,z){const[lx,ly]=plotLocal(P,x,z);for(let q=0;q<24;q++){const[a,b]=SQL(q);if(Math.abs(lx-a)<.35&&Math.abs(ly-b)<.35)return q}return-1}
// soil squares for every plot (one instanced mesh, coloured dry / wet)
const SOIL=(()=>{const[c,g]=mk(128,128),r=rng(77);g.fillStyle='#7a5a40';g.fillRect(0,0,128,128);for(let i=0;i<900;i++){const v=r();g.fillStyle=v<.5?`rgba(40,26,16,${r()*.5})`:`rgba(150,120,90,${r()*.35})`;g.beginPath();g.arc(r()*128,r()*128,.6+r()*2.2,0,7);g.fill()}
  g.strokeStyle='rgba(30,20,12,.55)';g.lineWidth=5;g.strokeRect(2,2,124,124);
  const geo=new THREE.PlaneGeometry(.68,.68);geo.rotateX(-Math.PI/2);const im=new THREE.InstancedMesh(geo,new THREE.MeshStandardMaterial({map:tex(c),roughness:1}),PLOTS.length*24);
  const d=new THREE.Object3D();PLOTS.forEach((P,pi)=>{for(let q=0;q<24;q++){const[a,b]=SQL(q);d.position.copy(plotW(P,a,b,.626));d.rotation.set(0,-P.rz,0);d.updateMatrix();im.setMatrixAt(pi*24+q,d.matrix);im.setColorAt(pi*24+q,new THREE.Color(0xd8c0a8))}});
  im.instanceMatrix.needsUpdate=true;LABL.add(im);return im})();
// crop models: one mesh per plant with vertex colours; the fruit is a second mesh that swells as it ripens
function geoBuild(parts){const P=[],N=[],C=[],col=new THREE.Color();for(const[g0,hex,mx]of parts){const g=g0.index?g0.toNonIndexed():g0;if(mx)g.applyMatrix4(mx);g.computeVertexNormals();col.setHex(hex);const p=g.attributes.position,n=g.attributes.normal;
    for(let i=0;i<p.count;i++){P.push(p.getX(i),p.getY(i),p.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));C.push(col.r,col.g,col.b)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.computeBoundingSphere();return g}
const CMX=(x,y,z,sx=1,sy=1,sz=1,rx=0,ry=0,rz=0)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),new THREE.Vector3(sx,sy,sz));
const CGEO=(()=>{const S=(r,w=10,h=8)=>new THREE.SphereGeometry(r,w,h),Co=(r,h,s=8)=>new THREE.ConeGeometry(r,h,s),Cy=(a,b,h,s=8)=>new THREE.CylinderGeometry(a,b,h,s),out=[];
  const leaves=(n,r,h,hex,sp)=>{const L=[];for(let i=0;i<n;i++){const a=i/n*6.283;L.push([S(r,8,6),i%2?hex:new THREE.Color(hex).multiplyScalar(.82).getHex(),CMX(Math.cos(a)*sp,h,Math.sin(a)*sp,1,.45,.7,0,-a,.5)])}return L};
  // lettuce
  out.push({leaf:geoBuild([...leaves(8,.085,.05,0x5ab43a,.07),[S(.07,10,8),0x9ae070,CMX(0,.07,0,1,.8,1)]]),fruit:null,item:geoBuild([...leaves(6,.06,.0,0x5ab43a,.04),[S(.05),0x9ae070,CMX(0,.03,0)]])});
  // carrot
  out.push({leaf:geoBuild([...Array.from({length:7},(_,i)=>[Co(.018,.22,5),0x3a9a2a,CMX(Math.cos(i)*.02,.12,Math.sin(i)*.02,1,1,1,Math.cos(i*2.1)*.35,0,Math.sin(i*2.1)*.35)])]),
    fruit:geoBuild([[Cy(.035,.03,.04,10),0xf08a2a,CMX(0,.0,0)]]),item:geoBuild([[Co(.032,.2,10),0xf08a2a,CMX(0,-.06,0,1,1,1,Math.PI)],...Array.from({length:4},(_,i)=>[Co(.012,.12,5),0x3a9a2a,CMX(Math.cos(i*1.6)*.01,.08,Math.sin(i*1.6)*.01,1,1,1,Math.cos(i*1.6)*.3,0,Math.sin(i*1.6)*.3)])])});
  // tomato
  out.push({leaf:geoBuild([[new THREE.BoxGeometry(.015,.55,.015),0x8a6a3a,CMX(0,.27,0)],...[.15,.28,.4].flatMap((h,j)=>leaves(4,.06,h,0x3e8a2e,.06+j*.005))]),
    fruit:geoBuild([[S(.04),0xe0342a,CMX(.07,.2,.02)],[S(.035),0xd83024,CMX(-.06,.3,-.04)],[S(.04),0xe8402e,CMX(.02,.38,.07)],[S(.033),0xd02a20,CMX(-.04,.16,.06)]]),item:geoBuild([[S(.06),0xe0342a,null],[Co(.03,.02,6),0x3e8a2e,CMX(0,.055,0)]])});
  // pumpkin
  out.push({leaf:geoBuild([...leaves(5,.12,.04,0x3e8a2e,.18),[Cy(.012,.012,.2,6),0x4a7a2a,CMX(0,.08,0,1,1,1,0,0,.9)]]),
    fruit:geoBuild([...Array.from({length:8},(_,i)=>[S(.12,10,8),0xf2902a,CMX(Math.cos(i*.785)*.06,.1,Math.sin(i*.785)*.06,.55,.8,.95,0,-i*.785,0)]),[Cy(.015,.02,.06,6),0x5a6a2a,CMX(0,.2,0)]]),
    item:geoBuild([...Array.from({length:8},(_,i)=>[S(.08,10,8),0xf2902a,CMX(Math.cos(i*.785)*.04,0,Math.sin(i*.785)*.04,.55,.8,.95,0,-i*.785,0)]),[Cy(.01,.014,.05,6),0x5a6a2a,CMX(0,.07,0)]])});
  // glowberry (the strange one)
  out.push({leaf:geoBuild([...leaves(7,.1,.12,0x2a4a3a,.1),...leaves(5,.08,.26,0x234036,.07)]),
    fruit:geoBuild(Array.from({length:9},(_,i)=>[S(.028),0xc060ff,CMX(Math.cos(i*2.4)*.13,.14+(i%3)*.08,Math.sin(i*2.4)*.13)])),item:geoBuild(Array.from({length:6},(_,i)=>[S(.026),0xc060ff,CMX(Math.cos(i*1.1)*.035,(i%2)*.03,Math.sin(i*1.1)*.035)]))});
  return out})();
const mCrop=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.7}),mGlow=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.4,emissive:0x8a2ad8,emissiveIntensity:.7});
const cropMat=k=>k===4?mGlow:mCrop;
// per plot: a water column in the tank, a sign, and the watering can on its cable
const mTankW=new THREE.MeshStandardMaterial({color:0x3a8ad8,transparent:true,opacity:.55,roughness:.1,depthWrite:false});
PLOTS.forEach(P=>{const tw=new THREE.Mesh(new THREE.BoxGeometry(.76,1,.76),mTankW);tw.position.copy(plotW(P,2.95,2.9,.47));tw.rotation.y=-P.rz;LABL.add(tw);P.water=tw;
  const sg=labScreen(plotW(P,-3.1,-3.552,1.55),-P.rz,.8,.4,384);P.sign=sg;
  P.can=null});
const CAN={P:null,held:null,shelf:new THREE.Vector3(),pos:new THREE.Vector3(),q:new THREE.Quaternion(),home:true,g:null,line:null,drops:null,pour:0};
{const g=new THREE.Group(),mG=M_(0x3aa04a,.45,.1),mS=M_(0xb8c0c6,.3,.8);cyl(.1,.11,.24,mG,0,.12,0,g,18);cyl(.1,.1,.012,mS,0,.245,0,g,18);
 const sp=cyl(.016,.024,.3,mG,.16,.18,0,g,10);sp.rotation.z=-1.0;const rose=cyl(.04,.022,.04,mS,.29,.27,0,g,12);rose.rotation.z=-1.0;
 const hd=new THREE.Mesh(new THREE.TorusGeometry(.09,.014,8,20,Math.PI),mG);hd.position.set(-.02,.24,0);g.add(hd);g.scale.setScalar(.9);LABL.add(g);g.visible=false;CAN.g=g;
 const lg=new THREE.BufferGeometry().setFromPoints(Array.from({length:16},()=>new THREE.Vector3()));CAN.line=new THREE.Line(lg,new THREE.LineBasicMaterial({color:0x202428}));CAN.line.frustumCulled=false;LABL.add(CAN.line);CAN.line.visible=false;
 const N=60,dp=new Float32Array(N*3),dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));CAN.drops=new THREE.Points(dg,new THREE.PointsMaterial({color:0x8ac8ff,size:.025,transparent:true,opacity:.85}));CAN.drops.frustumCulled=false;LABL.add(CAN.drops);CAN.dv=Array.from({length:N},()=>({p:new THREE.Vector3(0,-99,0),v:new THREE.Vector3(),life:0}))}
PLOTS.forEach(P=>{const c=CAN.g.clone();c.visible=true;c.position.copy(plotW(P,3.03,-2.35,.64));c.rotation.set(0,-P.rz,0);LABL.add(c);P.can=c});
const HELD={left:null,right:null};   // a crop held in each hand (VR)
const mItem=k=>{const m=new THREE.Mesh(CGEO[k].item,cropMat(k));LABL.add(m);return m};
function farmIds(){return[labMe(),...MP.players.keys()].sort()}
function myPlot(){const i=farmIds().indexOf(labMe());return PLOTS[Math.max(0,i)%Math.max(1,PLOTS.length)]}
function farmToast(s){showFloor(s)}
function farmPlant(q){const k=FM.sel;if(!(FM.seeds[k]>0)){const any=FM.seeds.findIndex(v=>v>0);if(any<0){farmToast('No seeds. Buy some at the SEED machine by the door.');return false}FM.sel=any}
  const k2=FM.sel;FM.seeds[k2]--;const f=FM.fert>0?1:0;if(f)FM.fert--;FM.sq[q]={k:k2,g:0,w:0,f};farmDirty=true;labBeep(380,.07,.07,'triangle');farmToast('Planted '+CROPS[k2].n.toLowerCase()+(f?' (fertilised: grows twice as fast)':'')+'. Water it!');return true}
function farmHarvest(q){const s=FM.sq[q];if(!s||s.g<1)return-1;FM.sq[q]=null;farmDirty=true;labTune([660,880],.06,.08);return s.k}
function farmBasket(k){if(FM.bask.length>=12){farmToast('Your basket is full (12). Sell at the GRINDER.');return false}FM.bask.push(k);farmDirty=true;return true}
function farmSell(list,why){if(!list.length){farmToast('Nothing to sell. Pick ripe crops first.');return}let c=0;for(const k of list)c+=CROPS[k].sell;FM.c+=c;FM.sold+=list.length;farmDirty=true;
  FMX.sold=c;FMX.soldT=3;labTune([523,659,784],.07,.09);grindFx();farmToast('Sold '+list.length+' crop'+(list.length>1?'s':'')+' for '+c+' coins'+(why||'')+'.')}
function farmCompost(list){if(!list.length){farmToast('Nothing to compost.');return}FM.fert+=list.length;farmDirty=true;labBeep(200,.3,.06,'sawtooth');farmToast('Composted '+list.length+'. Fertiliser: '+FM.fert+' (your next plantings grow twice as fast).')}
const FMX={sold:0,soldT:0,grind:0};
const GRIND=BP(-17,-6.45,2.12),COMPOST=BP(-38,-4.6,1.05);
function grindFx(){FMX.grind=1.2;if(ac){labBeep(90,.9,.08,'sawtooth');labBeep(140,.7,.05,'square',.1)}}
// machines: pads + screens
const SEEDP=[];
{const sel=k=>()=>{const C=CROPS[k];if(FM.lv<C.lv){farmToast(C.n+' unlocks at level '+C.lv+'. Buy levels at the LEVEL terminal.');labBeep(150,.2,.08,'sawtooth');return}
   if(FM.c<C.cost){farmToast('Not enough coins ('+C.cost+' needed). Sell crops at the grinder.');labBeep(150,.2,.08,'sawtooth');return}
   FM.c-=C.cost;FM.seeds[k]++;FM.sel=k;farmDirty=true;labBeep(780,.06,.08,'triangle');farmToast('Bought 1 '+C.n.toLowerCase()+' seed ('+FM.seeds[k]+' in your pouch).')};
 const fwd=new THREE.Vector3(0,0,1);CROPS.forEach((C,k)=>SEEDP.push(labPad(BP(-17.6+k*.3,5.82,.55),fwd,C.n,'',0x4ab05a,sel(k),.3)))}
const SELLB=labPad(BP(-17.45,-5.8,.75),new THREE.Vector3(0,0,-1),'SELL BASKET','',0xe0a030,()=>{const L=FM.bask.splice(0);farmSell(L,' (basket)')},.5);
const WATERB=labPad(BP(-37.55,3.86,.95),new THREE.Vector3(0,0,1),'FILL MY TANK','15 coins',0x3a8ad8,()=>{if(FM.tank>=99){farmToast('Your tank is already full.');return}if(FM.c<15){farmToast('Filling the tank costs 15 coins.');return}FM.c-=15;FM.tank=100;farmDirty=true;labTune([300,400,500],.08,.07);farmToast('Your plot tank is full again.')},.5);
const LEVELB=labPad(BP(-30,-.15,1.19),_labUp,'BUY LEVEL','',0xb070e0,()=>{const c=lvCost(FM.lv);if(FM.c<c){farmToast('Level '+(FM.lv+1)+' costs '+c+' coins.');return}FM.c-=c;FM.lv++;farmDirty=true;labTune([523,659,784,1046],.1,.1);
  const un=CROPS.filter(C=>C.lv===FM.lv);farmToast('LEVEL '+FM.lv+'!'+(un.length?' Unlocked '+un.map(C=>C.n).join(', ')+'.':''));profileChanged()},.5);
LEVELB.L.sp.position.set(0,.07,.16);
const COMPB=labPad(BP(-38,-4.1,.8),new THREE.Vector3(0,0,-1),'COMPOST BASKET','',0x8a6a3a,()=>{const L=FM.bask.splice(0);farmCompost(L)},.5);
const LVSCR=labScreen(BP(-30,.1,1.55),0,.98,.58,512),SLSCR=labScreen(BP(-16.75,-5.8,1.05),Math.PI,.58,.28,384),WSCR=labScreen(BP(-38.5,3.89,1.55),0,.5,.34,384);
SLSCR.m.position.z+=0;WSCR.m.rotation.y=0;LVSCR.m.rotation.y=0;
function farmScreens(){const g=LVSCR.g,W=LVSCR.W,H=LVSCR.H;g.fillStyle='#071a14';g.fillRect(0,0,W,H);g.textAlign='left';g.fillStyle='#7dffb0';g.font='bold 30px "Courier New", monospace';g.fillText('BIOSCIENCE · '+myName,16,38,W-30);
  g.font='24px "Courier New", monospace';g.fillStyle='#c8ffe0';g.fillText('LEVEL '+FM.lv+'     COINS '+FM.c,16,78);g.fillText('NEXT LEVEL: '+lvCost(FM.lv)+' coins',16,110);
  g.fillStyle='#8ad8a8';g.font='20px "Courier New", monospace';CROPS.forEach((C,k)=>{g.fillStyle=FM.lv>=C.lv?'#8ad8a8':'#4a6a58';g.fillText((FM.lv>=C.lv?'  ':'🔒')+C.n.padEnd(10)+' seed '+String(C.cost).padStart(3)+'c  sells '+String(C.sell).padStart(3)+'c  '+(FM.lv>=C.lv?'':'LV '+C.lv),16,146+k*26,W-24)});
  g.fillStyle='#e8d27a';g.fillText('BASKET '+FM.bask.length+'/12   FERTILISER '+FM.fert+'   SOLD '+FM.sold,16,H-16,W-24);LVSCR.t.needsUpdate=true;
  {const g2=SLSCR.g;g2.fillStyle='#1a1206';g2.fillRect(0,0,SLSCR.W,SLSCR.H);g2.textAlign='center';g2.fillStyle=FMX.soldT>0?'#ffe07a':'#e0b060';g2.font='bold 34px "Courier New", monospace';g2.fillText(FMX.soldT>0?'+'+FMX.sold+' COINS':'DROP CROPS',SLSCR.W/2,62);g2.font='22px "Courier New", monospace';g2.fillText(FMX.soldT>0?'thank you':'in the hopper above',SLSCR.W/2,110);g2.fillText('basket: '+FM.bask.length,SLSCR.W/2,150);SLSCR.t.needsUpdate=true}
  {const g3=WSCR.g,P=myPlot();g3.fillStyle='#04121e';g3.fillRect(0,0,WSCR.W,WSCR.H);g3.textAlign='center';g3.fillStyle='#8ac8ff';g3.font='bold 30px "Courier New", monospace';g3.fillText('PLOT '+(P?P.i+1:1)+' TANK',WSCR.W/2,48);
   g3.fillStyle='#1a3a5a';g3.fillRect(40,80,WSCR.W-80,50);g3.fillStyle='#3a9aff';g3.fillRect(40,80,(WSCR.W-80)*FM.tank/100,50);g3.fillStyle='#ffffff';g3.font='bold 28px "Courier New", monospace';g3.fillText(Math.round(FM.tank)+'%',WSCR.W/2,116);
   g3.fillStyle='#8ac8ff';g3.font='22px "Courier New", monospace';g3.fillText('refill: 15 coins',WSCR.W/2,170);WSCR.t.needsUpdate=true}
  SEEDP.forEach((B,k)=>{const C=CROPS[k],key=FM.lv>=C.lv?C.cost+'c x'+FM.seeds[k]:'LV '+C.lv;if(B._k!==key){B._k=key;B.set(C.n,key,FM.lv>=C.lv?(FM.sel===k?'#ffe07a':'#4ab05a'):'#555')}});
  const lk='LV '+FM.lv+' → '+lvCost(FM.lv)+'c';if(LEVELB._k!==lk){LEVELB._k=lk;LEVELB.set('BUY LEVEL',lk)}
  const sk=FM.bask.length+'';if(SELLB._k!==sk){SELLB._k=sk;SELLB.set('SELL BASKET',FM.bask.length+' crops');COMPB.set('COMPOST BASKET',FM.bask.length+' crops')}}
// draw one plot (soil colour, plants, sign, tank) from a state
const _sc=new THREE.Color(),_ic=new THREE.Color();
function plotDraw(P,st,name,lv,tank){for(let q=0;q<24;q++){const s=st&&st[q],k=s?s.k:-1,g=s?Math.min(1,s.g||0):0,wet=s?(s.w||0)>0:false;
    _sc.setHex(wet?0x6a4c38:0xd8c0a8);if(s&&!wet&&g<1)_sc.setHex(0xe0c8a0);SOIL.setColorAt(P.i*24+q,_sc);
    const key=k<0?'':k+':'+(g>=1?'R':Math.round(g*20));if(key===P.mk[q])continue;P.mk[q]=key;
    let M=P.mesh[q];if(k<0){if(M){LABL.remove(M.g);P.mesh[q]=null}continue}
    if(!M||M.k!==k){if(M)LABL.remove(M.g);const gg=new THREE.Group(),lf=new THREE.Mesh(CGEO[k].leaf,mCrop);gg.add(lf);let fr=null;if(CGEO[k].fruit){fr=new THREE.Mesh(CGEO[k].fruit,cropMat(k));gg.add(fr)}else if(k===0)lf.material=mCrop;
      const[a,b]=SQL(q);gg.position.copy(plotW(P,a,b,.63));gg.rotation.y=-P.rz+(q*1.7);LABL.add(gg);M=P.mesh[q]={g:gg,lf,fr,k}}
    const s1=.22+.78*g;M.lf.scale.setScalar(s1);if(M.fr){M.fr.visible=g>.55;M.fr.scale.setScalar(Math.max(.05,(g-.55)/.45))}M.ripe=g>=1}
  SOIL.instanceColor.needsUpdate=true;P.water.scale.y=Math.max(.01,1.36*(tank??0)/100);P.water.position.y=LBY+.47+P.water.scale.y/2;
  const sk=(name||'')+'|'+lv+'|'+Math.round(tank||0)+'|'+(P.own===labMe()?FM.seeds+'|'+FM.sel+'|'+FM.bask.length:'');if(sk!==P.sk){P.sk=sk;const g2=P.sign.g,W=P.sign.W,H=P.sign.H;g2.fillStyle=name?'#071a14':'#14181a';g2.fillRect(0,0,W,H);g2.textAlign='center';
    g2.fillStyle=name?'#7dffb0':'#5a6a66';g2.font='bold 34px "Courier New", monospace';g2.fillText(name?name.toUpperCase():'PLOT '+(P.i+1)+' · FREE',W/2,44,W-20);
    if(name){g2.font='22px "Courier New", monospace';g2.fillStyle='#c8ffe0';g2.fillText('LV '+lv+'   TANK '+Math.round(tank)+'%',W/2,84);
      if(P.own===labMe()){const k=FM.sel;g2.fillStyle='#e8d27a';g2.fillText('SEED '+CROPS[k].n+' x'+FM.seeds[k]+'  BASKET '+FM.bask.length,W/2,118,W-16);g2.fillStyle='#8ad8a8';g2.font='18px "Courier New", monospace';g2.fillText('fert '+FM.fert+'  coins '+FM.c,W/2,148)}}
    P.sign.t.needsUpdate=true}}
function farmMsg(m){if(m.from===labMe())return;const P=PLOTS[m.pi|0];if(!P||!Array.isArray(m.q))return;const st=m.q.slice(0,24).map(v=>Array.isArray(v)&&CROPS[v[0]|0]?{k:v[0]|0,g:Math.max(0,Math.min(1,(v[1]|0)/100)),w:v[2]?1:0}:null);
  P.remote={id:m.from,name:cleanName(m.nm),lv:Math.max(1,m.lv|0),tank:Math.max(0,Math.min(100,+m.tank||0)),st,seen:t}}
function farmSend(){const P=myPlot();if(!mpOn()||!P)return;mpSend({t:'farm',pi:P.i,nm:myName,lv:FM.lv,tank:Math.round(FM.tank),q:FM.sq.map(s=>s?[s.k,Math.round(Math.min(1,s.g)*100),s.w>0?1:0]:0)})}
// the watering can: grab it with GRIP, tip it over the soil. It is on a cable and can't leave the plot.
const _cq=new THREE.Quaternion(),_lcv=new THREE.Vector3(),_lcv2=new THREE.Vector3(),CANOFF=new THREE.Quaternion().setFromEuler(new THREE.Euler(0,Math.PI/2,0));
function canFrame(dt,P){const shelf=plotW(P,3.03,-2.35,.64),reel=plotW(P,3.17,-2.29,.9);CAN.g.visible=true;CAN.on=true;for(const Q of PLOTS)if(Q.can)Q.can.visible=Q!==P;
  if(CAN.P!==P){CAN.P=P;CAN.home=true;CAN.held=null}
  if(inVR&&!CAN.held){for(const k of['left','right']){const h=hands[k];if(!h||!h.grip)continue;if((h.gripIn||0)>.7&&!(h._cg>.7)&&h.last.distanceTo(_lcv.copy(CAN.g.position).add(_lcv2.set(0,.15,0)))<.2&&!HELD[k]){CAN.held=k;CAN.home=false;hapt(k,.5,40)}h._cg=h.gripIn||0}}
  if(CAN.held){const h=hands[CAN.held];if(!h||(h.gripIn||0)<.4){CAN.held=null;CAN.home=true}else{h.grip.getWorldQuaternion(_cq);CAN.g.quaternion.copy(_cq).multiply(CANOFF);CAN.g.position.copy(h.last).add(_lcv.set(0,-.17,0).applyQuaternion(CAN.g.quaternion));h._cg=h.gripIn;
      if(CAN.g.position.distanceTo(reel)>3.9){CAN.held=null;CAN.home=true;hapt('left',.6,80);hapt('right',.6,80);farmToast('The can is on a cable: it stays on your plot.')}}}
  if(CAN.home){CAN.g.position.lerp(shelf,Math.min(1,dt*8));CAN.g.quaternion.slerp(_cq.setFromEuler(new THREE.Euler(0,-P.rz,0)),Math.min(1,dt*8))}
  // cable: a sagging line from the reel to the handle
  const a=reel,b=_lcv.copy(CAN.g.position).add(_lcv2.set(0,.2,0)),pts=CAN.line.geometry.attributes.position,L=a.distanceTo(b),sag=Math.max(0,3.9-L)*.12;
  for(let i=0;i<16;i++){const u=i/15;pts.setXYZ(i,a.x+(b.x-a.x)*u,a.y+(b.y-a.y)*u-sag*4*u*(1-u),a.z+(b.z-a.z)*u)}pts.needsUpdate=true;CAN.line.visible=true;
  // pouring: the spout points down
  _lcv2.set(1,0,0).applyQuaternion(CAN.g.quaternion);const tipped=_lcv2.y<-.3&&CAN.held;CAN.pour=tipped&&FM.tank>0?Math.min(1,(-_lcv2.y-.3)*2.5):0;
  if(tipped&&FM.tank<=0&&!CAN.warned){CAN.warned=true;farmToast('Your tank is empty. Fill it at the WATER machine.')}if(!tipped)CAN.warned=false;
  CAN.g.updateMatrixWorld();const rose=_lcv.set(.29,.27,0).applyMatrix4(CAN.g.matrixWorld);
  if(CAN.pour>0){FM.tank=Math.max(0,FM.tank-dt*3.2*CAN.pour);const q=plotSquareAt(P,rose.x,rose.z);if(q>=0&&FM.sq[q]&&rose.y<LBY+.63+1.2){const s=FM.sq[q],ow=s.w;s.w=Math.min(WMAX,s.w+dt*60*CAN.pour);if(ow<=0&&s.w>0)farmDirty=true}farmDirty=farmDirty||Math.random()<dt*2}
  // droplets
  const dp=CAN.drops.geometry.attributes.position;CAN.dv.forEach((d,i)=>{if(d.life<=0&&CAN.pour>0&&Math.random()<CAN.pour*.5){d.p.copy(rose);d.v.set((Math.random()-.5)*.4,-.2,(Math.random()-.5)*.4).addScaledVector(_lcv2,.8);d.life=1.2}
    if(d.life>0){d.life-=dt;d.v.y-=9*dt;d.p.addScaledVector(d.v,dt);if(d.p.y<LBY+.62)d.life=0}dp.setXYZ(i,d.p.x,d.life>0?d.p.y:-999,d.p.z)});dp.needsUpdate=true}
function farmFrame(dt){const me=labMe(),ids=farmIds();
  // grow my own plants (real time; also saved with a timestamp, so they keep growing while you are away)
  for(const s of FM.sq){if(!s)continue;if(s.w>0&&s.g<1){s.g=Math.min(1,s.g+dt/CROPS[s.k].t*(s.f?2:1));if(s.g>=1)farmDirty=true}s.w=Math.max(0,s.w-dt)}
  // who owns which plot: sorted player ids, the same on every machine
  PLOTS.forEach((P,i)=>{const id=ids[i]||'';P.own=id;if(id===me)plotDraw(P,FM.sq,myName,FM.lv,FM.tank);else if(id&&P.remote&&P.remote.id===id)plotDraw(P,P.remote.st,P.remote.name,P.remote.lv,P.remote.tank);else if(id){const Q=MP.players.get(id);plotDraw(P,null,Q?Q.name:'...',1,100)}else plotDraw(P,null,'',1,0)});
  const mine=myPlot(),here=onLab();
  CAN.on=false;if(here&&mine&&Math.abs(pos.x-LOX-mine.px)<30)canFrame(dt,mine);if(!CAN.on&&CAN.g.visible){CAN.g.visible=false;CAN.line.visible=false;CAN.held=null;CAN.home=true;CAN.P=null;for(const Q of PLOTS)if(Q.can)Q.can.visible=true}
  // VR hands: trigger on empty soil plants, on a ripe plant picks it; let go over the grinder to sell, over the compost bin to compost
  if(here&&inVR&&mine){for(const k of['left','right']){const h=hands[k];if(!h||!h.grip)continue;const tr=h.trigIn||0,was=h._fmT||0;h._fmT=tr;
      if(HELD[k]){const it=HELD[k];h.grip.getWorldQuaternion(_cq);it.m.position.copy(h.last).add(_lcv.set(0,-.05,-.04).applyQuaternion(_cq));it.m.quaternion.copy(_cq);
        if(tr<.4){LABL.remove(it.m);HELD[k]=null;if(h.last.distanceTo(GRIND)<.6)farmSell([it.k],' (grinder)');else if(h.last.distanceTo(COMPOST)<.65)farmCompost([it.k]);else if(farmBasket(it.k))farmToast(CROPS[it.k].n.toLowerCase()+' put in your basket ('+FM.bask.length+'/12). Sell the basket at the grinder.')}}
      else if(tr>.7&&was<=.7&&CAN.held!==k){const q=plotSquareAt(mine,h.last.x,h.last.z);if(q>=0&&h.last.y<LBY+.63+.5){const s=FM.sq[q];
          if(!s){if(h.last.y<LBY+.63+.2&&farmPlant(q))hapt(k,.4,40)}else if(s.g>=1){const kk=farmHarvest(q);if(kk>=0){HELD[k]={k:kk,m:mItem(kk)};hapt(k,.7,60)}}else farmToast(CROPS[s.k].n.toLowerCase()+': '+Math.round(s.g*100)+'% grown'+(s.w>0?'':' — needs water!'))}}}}
  // desktop: aim at your soil
  FM.aim=-1;if(here&&!inVR&&mine){camera.getWorldPosition(_mv1);camera.getWorldDirection(_mv2);if(_mv2.y<-.05){const k=(LBY+.63-_mv1.y)/_mv2.y;if(k<3.6){const q=plotSquareAt(mine,_mv1.x+_mv2.x*k,_mv1.z+_mv2.z*k);if(q>=0){FM.aim=q;const s=FM.sq[q],kk=padConnected?'A':'E';
      LABHINT=kk+' — '+(!s?'plant '+CROPS[FM.sel].n.toLowerCase()+' ('+FM.seeds[FM.sel]+' seeds)':s.g>=1?'pick the '+CROPS[s.k].n.toLowerCase():'water it ('+Math.round(s.g*100)+'% grown, tank '+Math.round(FM.tank)+'%)')}}}}
  // ripe plants bob, the grinder shakes
  PLOTS.forEach(P=>P.mesh.forEach(M=>{if(M&&M.ripe&&M.fr)M.fr.position.y=Math.sin(t*3+M.g.position.x)*.01}));
  FMX.soldT-=dt;FMX.grind-=dt;
  farmSaveT-=dt;if(farmDirty){farmScreens();if(farmSaveT<=0){farmSave();farmSaveT=2}}farmSendT-=dt;if((farmDirty&&farmSendT<=0)||farmSendT<-8){farmSendT=1.5;farmSend()}farmDirty=false}
function farmKey(){const mine=myPlot();if(!mine||FM.aim<0)return false;const q=FM.aim,s=FM.sq[q];
  if(!s){farmPlant(q);return true}
  if(s.g>=1){const k=farmHarvest(q);if(k>=0&&farmBasket(k))farmToast('Picked a '+CROPS[k].n.toLowerCase()+' ('+FM.bask.length+'/12 in your basket). Sell it at the grinder.');return true}
  if(FM.tank<5){farmToast('Your tank is empty. Fill it at the WATER machine.');return true}FM.tank-=5;s.w=WMAX;farmDirty=true;labBeep(300,.2,.05,'sine');farmToast('Watered. It grows while the soil is wet.');return true}

/* --------------------------------------- creator: bots for chess and arm wrestling --------------------------------------- */
function labCreator(){if(!myCreator||LAB.crDone||!CHG.board)return;LAB.crDone=true;
  CHG.pads.bot=labPad(BP(-5-.4,16.8-.42,.81),_labUp,'★ BOT','creator',0xf2c44a,()=>{if(!myCreator)return;
    if(CHG.bot>=0){CHG.bot=-1;CHG.botOwner='';for(let i=0;i<2;i++)if(CHG.seat[i]==='BOT')CHG.seat[i]='';showFloor('Chess bot off.')}
    else{const ms=chMySeat(),free=ms===0?1:ms===1?0:!CHG.seat[1]?1:!CHG.seat[0]?0:-1;if(free<0){showFloor('Both seats are taken.');return}CHG.bot=free;CHG.botOwner=labMe();CHG.seat[free]='BOT';showFloor('The bot plays '+(free?'BLACK':'WHITE')+'. Sit in the other chair.')}
    CHG.dirty=true;chessSend()},.3);
  AW.pads.bot=labPad(BP(-1,18.55,1.04),_labUp,'★ BOT','creator',0xf2c44a,()=>{if(!myCreator)return;
    if(AW.bot>=0){AW.bot=-1;AW.botOwner='';showFloor('Arm wrestle bot off.')}else{const mine=awSpots().indexOf(labMe());if(mine<0){showFloor('Stand on a ring first, then turn the bot on.');return}AW.bot=1-mine;AW.botOwner=labMe();showFloor('The bot takes the other ring. Press TRIGGER / E when ready.')}},.3)}

/* -------------------------------------------- wiring -------------------------------------------- */
function labInteract(){if(!onLab())return false;if(chessKey())return true;if(AW.side.includes(labMe())&&awPress())return true;if(farmKey())return true;return false}
function labMsg(m){try{if(m.t==='chess')chessMsg(m);else if(m.t==='aw'||m.t==='awe')awMsg(m);else if(m.t==='farm')farmMsg(m)}catch(e){console.warn('HUSH: lab msg',e)}}
function labFrame(dt){LABHINT='';labDoors(dt);chessFrame(dt);awFrame(dt);farmFrame(dt);if(inVR&&LABHINT)vrPrompt=LABHINT}

if(reduce)grain();
assignPool();termDraw();
renderer.setAnimationLoop(frame);
}
