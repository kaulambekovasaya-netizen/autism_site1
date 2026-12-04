const progress=document.getElementById('progress');
window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;progress.style.width=(max>0?scrollY/max*100:0)+'%'});
document.getElementById('menu').addEventListener('click',()=>document.getElementById('nav').classList.toggle('open'));
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
document.querySelectorAll('.toggle').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.toggle,.brain-panel').forEach(x=>x.classList.remove('active'));btn.classList.add('active');document.getElementById(btn.dataset.panel).classList.add('active')}));
try{
 const THREE=await import('three');
 const host=document.getElementById('brain3d');host.innerHTML='';
 const scene=new THREE.Scene();scene.fog=new THREE.Fog(0x10202d,5,13);
 const camera=new THREE.PerspectiveCamera(40,host.clientWidth/host.clientHeight,.1,100);camera.position.set(0,0,6.5);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;host.appendChild(renderer.domElement);
 scene.add(new THREE.AmbientLight(0x9edbd6,2));
 const key=new THREE.PointLight(0x8ce6d3,45);key.position.set(3,3,4);scene.add(key);
 const rim=new THREE.PointLight(0x879cff,30);rim.position.set(-3,-2,1);scene.add(rim);
 const group=new THREE.Group();scene.add(group);
 const mat=new THREE.MeshStandardMaterial({color:0x83cfc6,roughness:.42,metalness:.12,emissive:0x123e43,emissiveIntensity:.3});
 const brain=new THREE.Mesh(new THREE.IcosahedronGeometry(1.45,5),mat);brain.scale.set(1.12,.83,.78);group.add(brain);
 // A central groove and branching gyri-like curves make the model illustrative, not anatomical.
 const grooveMat=new THREE.MeshStandardMaterial({color:0x193c49,roughness:.65,metalness:.05});
 const groove=new THREE.Mesh(new THREE.TorusGeometry(.69,.025,8,100),grooveMat);groove.scale.set(.22,1.2,.95);groove.position.set(0,.05,.67);group.add(groove);
 const curveMat=new THREE.MeshStandardMaterial({color:0xb3fff0,emissive:0x1c756c,emissiveIntensity:.65});
 for(let i=0;i<22;i++){
  const pts=[];const x=(Math.random()-.5)*2.35,y=(Math.random()-.5)*1.55,z=Math.sqrt(Math.max(.05,1-(x/1.7)**2-(y/1.25)**2))*.9;
  for(let j=0;j<18;j++){const t=j/17;pts.push(new THREE.Vector3(x+Math.sin(t*8+i)*.08,y+(t-.5)*.5,z+Math.cos(t*7+i)*.06))}
  const curve=new THREE.CatmullRomCurve3(pts);const tube=new THREE.Mesh(new THREE.TubeGeometry(curve,32,.012,5,false),curveMat);group.add(tube);
 }
 const points=new THREE.Group();for(let i=0;i<100;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(.018,8,8),new THREE.MeshBasicMaterial({color:i%3?0x8ce6d3:0x9fb6ff}));p.position.set((Math.random()-.5)*3.2,(Math.random()-.5)*2.1,(Math.random()-.5)*1.8);points.add(p)}group.add(points);
 let down=false,lastX=0,lastY=0,rotX=0,rotY=0;
 host.addEventListener('pointerdown',e=>{down=true;lastX=e.clientX;lastY=e.clientY;host.setPointerCapture(e.pointerId)});
 host.addEventListener('pointerup',()=>down=false);host.addEventListener('pointermove',e=>{if(!down)return;rotY+=(e.clientX-lastX)*.008;rotX+=(e.clientY-lastY)*.008;lastX=e.clientX;lastY=e.clientY});
 const resize=()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight)};new ResizeObserver(resize).observe(host);
 function animate(){requestAnimationFrame(animate);if(!down)rotY+=.002;group.rotation.y=rotY;group.rotation.x=rotX+Math.sin(Date.now()*.0005)*.05;renderer.render(scene,camera)}animate();
}catch(e){document.getElementById('brain3d').innerHTML='<div class="brain-fallback">🧠</div>';}
