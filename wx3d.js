/* Nền 3D (Three.js) cho VibeChat. Nạp sau wechat.js. */
(()=>{
const s=document.createElement('script');
s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
s.onload=()=>{try{start()}catch(e){console.warn('Không bật được 3D',e)}};
document.head.appendChild(s);

function start(){
  const cv=document.createElement('canvas');
  cv.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:0;pointer-events:none';
  const gl=new THREE.WebGLRenderer({canvas:cv,alpha:true,antialias:true});
  gl.setPixelRatio(Math.min(devicePixelRatio||1,1.5));
  const css=document.createElement('style');
  css.textContent='#pageChat .header,#chatBox,#fireBar,#replyBar,#imgStage,#pageChat .chat-footer,#pageAuth .glass-card{position:relative;z-index:1}#chatBox{background:transparent!important}';
  document.head.appendChild(css);

  const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(45,1,.1,100);
  cam.position.z=14;
  scene.add(new THREE.AmbientLight(0xffffff,.75));
  const sun=new THREE.DirectionalLight(0xffffff,.55);sun.position.set(3,5,8);scene.add(sun);

  /* Hình bong bóng chat có đuôi và ba chấm */
  const p=new THREE.Shape();
  p.moveTo(-.7,.7);p.lineTo(.7,.7);p.quadraticCurveTo(1.1,.7,1.1,.3);p.lineTo(1.1,-.3);
  p.quadraticCurveTo(1.1,-.7,.7,-.7);p.lineTo(-.2,-.7);p.lineTo(-.75,-1.1);p.lineTo(-.65,-.7);
  p.quadraticCurveTo(-1.1,-.7,-1.1,-.3);p.lineTo(-1.1,.3);p.quadraticCurveTo(-1.1,.7,-.7,.7);
  const geo=new THREE.ExtrudeGeometry(p,{depth:.35,bevelEnabled:true,bevelSize:.1,bevelThickness:.12,bevelSegments:3});
  geo.center();
  const dot=new THREE.SphereGeometry(.13,12,12),white=new THREE.MeshLambertMaterial({color:0xffffff});
  const items=[];
  for(let i=0;i<9;i++){
    const g=new THREE.Group(),green=i%3!==2;
    g.add(new THREE.Mesh(geo,new THREE.MeshLambertMaterial({color:green?0x07c160:0xffffff,transparent:true,opacity:.6})));
    [-.45,0,.45].forEach(x=>{const d=new THREE.Mesh(dot,green?white:new THREE.MeshLambertMaterial({color:0x999999}));d.position.set(x,.05,.3);g.add(d)});
    g.position.set((i%3-1)*3+(Math.random()-.5)*1.5,Math.random()*14-7,-Math.random()*6);
    g.scale.setScalar(.45+Math.random()*.5);
    g.userData={v:.004+Math.random()*.008,a:Math.random()*6.28};
    scene.add(g);items.push(g);
  }

  let mx=0,my=0;
  addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5},{passive:true});
  const size=()=>{const h=cv.parentElement;if(!h||!h.clientWidth)return;gl.setSize(h.clientWidth,h.clientHeight,false);cam.aspect=h.clientWidth/h.clientHeight;cam.updateProjectionMatrix()};
  const pages=[$('pageAuth'),$('pageChat')];
  const attach=()=>{const h=pages.find(x=>x.classList.contains('active'));if(h&&cv.parentElement!==h){h.prepend(cv);size()}};
  const mo=new MutationObserver(attach);pages.forEach(x=>mo.observe(x,{attributes:true,attributeFilter:['class']}));
  addEventListener('resize',size);attach();

  const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  let last=0;
  (function loop(t){
    requestAnimationFrame(loop);
    if(t-last<33||document.hidden||!cv.parentElement||!cv.parentElement.classList.contains('active'))return;
    last=t||0;
    if(!still){
      for(const g of items){
        const u=g.userData;u.a+=.01;
        g.position.y+=u.v;if(g.position.y>8)g.position.y=-8;
        g.rotation.y=Math.sin(u.a)*.7;g.rotation.z=Math.sin(u.a*.6)*.15;
      }
      cam.position.x+=(mx*2-cam.position.x)*.05;cam.position.y+=(-my*1.5-cam.position.y)*.05;
      cam.lookAt(0,0,0);
    }
    gl.render(scene,cam);
  })(0);
}
})();
