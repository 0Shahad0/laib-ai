import {useAssistantContext} from '../assistant/context'
import {useEffect,useRef,useState} from 'react'
import * as THREE from 'three'

export function ARChest({onReveal,disabled=false}){
 const [supported,setSupported]=useState(false),[active,setActive]=useState(false),[message,setMessage]=useState('')
 useAssistantContext('ar',{supported,active,hasError:Boolean(message)});const sessionRef=useRef(null),alive=useRef(true),busy=useRef(false),reveal=useRef(onReveal)
 reveal.current=onReveal
 useEffect(()=>{alive.current=true;let cancelled=false;navigator.xr?.isSessionSupported('immersive-ar').then(v=>{if(!cancelled)setSupported(v)}).catch(()=>{});return()=>{cancelled=true;alive.current=false;sessionRef.current?.end().catch(()=>{})}},[])
 async function start(){
 if(busy.current)return;busy.current=true;setMessage('')
 let session,renderer,source,scene,overlay,finished=false,cleanupDone=false
 function cleanup(){if(cleanupDone)return;cleanupDone=true;source?.cancel();renderer?.setAnimationLoop(null);scene?.traverse(o=>{o.geometry?.dispose();if(o.material){for(const m of [].concat(o.material))m.dispose()}});renderer?.dispose();renderer?.domElement.remove();overlay?.remove();sessionRef.current=null;busy.current=false;if(alive.current){setActive(false);if(finished)reveal.current()}}
 try{
 overlay=document.createElement('div');overlay.className='laib-ar-overlay';overlay.style.cssText='position:fixed;inset:0;z-index:9999;pointer-events:none;display:flex;flex-direction:column;justify-content:space-between;padding:24px;color:white';const hint=document.createElement('p');hint.textContent='حرّك الجوال ببطء حتى تجد سطحًا مناسبًا، ثم اضغط لتثبيت الصندوق.';hint.style.cssText='background:#101722dd;border-radius:12px;padding:12px;text-align:center';const exit=document.createElement('button');exit.textContent='خروج من AR';exit.style.cssText='pointer-events:auto;align-self:center;background:#101722;color:white;padding:12px 24px;border-radius:12px';overlay.append(hint,exit);document.body.append(overlay);overlay.addEventListener('beforexrselect',e=>{if(e.target===exit)e.preventDefault()})
 session=await navigator.xr.requestSession('immersive-ar',{requiredFeatures:['hit-test'],optionalFeatures:['dom-overlay'],domOverlay:{root:overlay}})
 if(!alive.current){await session.end();cleanup();return}
 sessionRef.current=session;session.addEventListener('end',cleanup,{once:true});exit.onclick=()=>session.end();setActive(true)
 renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.xr.enabled=true;renderer.xr.setReferenceSpaceType('local');await renderer.xr.setSession(session)
 if(cleanupDone)return
 scene=new THREE.Scene();const camera=new THREE.PerspectiveCamera();scene.add(new THREE.HemisphereLight(0xffffff,0x443322,2.5));const light=new THREE.DirectionalLight(0xffe5b0,2);light.position.set(1,3,2);scene.add(light)
 const wood=new THREE.MeshStandardMaterial({color:0x51301b,roughness:.65}),gold=new THREE.MeshStandardMaterial({color:0xfbbf24,metalness:.6,roughness:.35}),glow=new THREE.MeshStandardMaterial({color:0xffdc75,emissive:0xfbbf24,emissiveIntensity:1.4})
 const chest=new THREE.Group();chest.visible=false;scene.add(chest)
 function box(w,h,d,x,y,z,mat,group=chest){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);group.add(m);return m}
 box(.45,.17,.28,0,.085,0,wood);for(const x of [-.17,.17])box(.035,.18,.29,x,.09,0,gold);box(.46,.025,.29,0,.015,0,gold);box(.46,.025,.29,0,.165,0,gold);box(.075,.07,.018,0,.145,.15,gold)
 const lid=new THREE.Group();lid.position.set(0,.17,-.14);chest.add(lid);box(.46,.075,.29,0,.035,.14,wood,lid);for(const x of [-.17,.17])box(.035,.08,.30,x,.035,.14,gold,lid)
 const jewels=new THREE.Group();chest.add(jewels);jewels.visible=false;for(let i=0;i<5;i++){const m=new THREE.Mesh(new THREE.OctahedronGeometry(.035),glow);m.position.set((i-2)*.065,.19,0);jewels.add(m)}
 const ring=new THREE.Mesh(new THREE.RingGeometry(.075,.09,32),new THREE.MeshBasicMaterial({color:0xc4f82a,side:THREE.DoubleSide}));ring.rotation.x=-Math.PI/2;const reticle=new THREE.Group();reticle.add(ring);reticle.matrixAutoUpdate=false;reticle.visible=false;scene.add(reticle)
 const viewer=await session.requestReferenceSpace('viewer');if(cleanupDone)return;source=await session.requestHitTestSource({space:viewer});if(cleanupDone){source.cancel();return}
 let placed=false,opened=false,openTime=0
 session.addEventListener('select',()=>{if(!placed&&reticle.visible){chest.position.setFromMatrixPosition(reticle.matrix);chest.visible=true;placed=true;reticle.visible=false;hint.textContent='اقترب من الصندوق واضغط مرة أخرى لفتحه.'}else if(placed&&!opened){opened=true;openTime=performance.now();jewels.visible=true;hint.textContent='اكتشفت الكنز!'}})
 renderer.setAnimationLoop((time,frame)=>{if(cleanupDone)return;if(!placed&&frame){const ref=renderer.xr.getReferenceSpace();const hit=frame.getHitTestResults(source)[0];const pose=hit&&ref?hit.getPose(ref):null;reticle.visible=Boolean(pose);if(pose)reticle.matrix.fromArray(pose.transform.matrix)}if(opened){const t=Math.min(1,(performance.now()-openTime)/750);lid.rotation.x=-1.65*(1-Math.pow(1-t,3));if(performance.now()-openTime>1300&&!finished){finished=true;session.end().catch(()=>{finished=false;setMessage('تعذّر إنهاء جلسة الواقع المعزز.')})}}renderer.render(scene,camera)})
 }catch(e){if(session){try{await session.end()}catch{}}cleanup();if(alive.current)setMessage('تعذّر تشغيل الواقع المعزز. تابعي بالصندوق ثلاثي الأبعاد.')}
 }
 return <div className="text-center">{supported?<button className="button button-secondary" disabled={disabled||active} onClick={start}>{active?'الواقع المعزز يعمل':'ضع الصندوق في المكان · AR'}</button>:<p className="small-note">الواقع المعزز يتطلب جهازًا ومتصفحًا يدعمان WebXR. العرض ثلاثي الأبعاد متاح دائمًا.</p>}{message&&<p role="status" className="small-note">{message}</p>}</div>
}
