'use client';
import {useEffect,useRef,useState,type RefObject} from 'react';
import {Canvas,useFrame} from '@react-three/fiber';
import {Runner,Box,M} from './scene';
import {heroes} from './data';
type K='train'|'low'|'high'|'coin'|'magnet'|'shield';
const fresh=()=>({lane:1,act:'',t:0,over:false,tick:0,dist:0,coins:0,next:25,id:0,magnet:0,shield:false,items:[] as {id:number,lane:number,z:number,k:K}[]});
type S=ReturnType<typeof fresh>;

function World({g,h,paused,hud,end}:{g:RefObject<S>,h:number,paused:boolean,hud:RefObject<HTMLParagraphElement|null>,end:()=>void}){
 const [,draw]=useState(0);
 useFrame(({camera},delta)=>{const s=g.current!,dt=Math.min(delta,.05);
  camera.position.x+=((s.lane-1)*1.4-camera.position.x)*Math.min(1,dt*6);
  if(paused||s.over)return;
  const v=Math.min(24,11+s.dist/60);s.dist+=v*dt;s.tick++;
  if(s.t>0){s.t-=dt*18;if(s.t<=0){s.t=0;s.act=''}}
  s.magnet=Math.max(0,s.magnet-dt);
  const add=(k:K,lane:number,z:number)=>s.items.push({id:s.id++,k,lane,z});
  if(s.dist>s.next){s.next+=18;const free=Math.floor(Math.random()*3),others=[0,1,2].filter(l=>l!==free);
   others.forEach((l,i)=>{if(i===0||s.dist>150)add((['train','low','high'] as const)[Math.floor(Math.random()*3)],l,-60)});
   for(let i=0;i<5;i++)add('coin',free,-56-i*1.8);
   if(Math.random()<.12)add(Math.random()<.5?'magnet':'shield',free,-66)}
  s.items=s.items.filter(o=>{o.z+=v*dt;
   const coin=o.k==='coin',near=Math.abs(o.z)<(o.k==='train'?3.6:.7);
   if(coin&&s.magnet&&o.z>-8&&o.z<1){s.coins++;return false}
   if(near&&o.lane===s.lane){
    if(coin){s.coins++;return false}
    if(o.k==='magnet'){s.magnet=8;return false}
    if(o.k==='shield'){s.shield=true;return false}
    const dodged=(o.k==='low'&&s.act==='jump')||(o.k==='high'&&s.act==='slide');
    if(!dodged){if(s.shield){s.shield=false;return false}s.over=true;end()}}
   return o.z<8});
  if(hud.current)hud.current.textContent=`${Math.floor(s.dist)} m · ${s.coins} coins${s.shield?' · SHIELD':''}${s.magnet?' · MAGNET':''}`;
  draw(n=>n+1)});
 const s=g.current!,scroll=s.dist%6;
 return <>
  <color attach="background" args={['#86cdf2']}/><fog attach="fog" args={['#86cdf2',30,62]}/>
  <hemisphereLight args={['#ffffff','#5b4a3a',1.8]}/><directionalLight position={[5,10,4]} intensity={2} castShadow/>
  <Box s={[7.4,.2,80]} c="#6b5a4c" p={[0,-.1,-30]}/>
  {[-2.9,-1.5,-.7,.7,1.5,2.9].map(x=><Box key={x} s={[.09,.06,80]} c="#cfd4d8" p={[x,.04,-30]}/>)}
  {Array.from({length:12},(_,i)=>{const z=6-i*6+scroll,n=i+Math.floor(s.dist/6)*-1;return <group key={i}>
   {[-2.2,0,2.2].map(x=><Box key={x} s={[1.8,.04,.4]} c="#43372e" p={[x,.01,z]}/>)}
   {[-6.5,6.5].map((x,j)=>{const m=Math.abs(n*2+j);return <Box key={x} s={[3,3+m%3*1.7,4.5]} c={['#e4704a','#2f9e96','#f2bc45','#8a6fc4'][m%4]} p={[x,1.5+m%3*.85,z]}/>})}</group>})}
  {s.items.map(o=>{const x=(o.lane-1)*2.2,z=o.z;
   if(o.k==='coin'||o.k==='magnet'||o.k==='shield')return <mesh key={o.id} position={[x,1,z]} rotation={[0,s.tick*.12,0]}>{o.k==='coin'?<cylinderGeometry args={[.32,.32,.09,24]}/>:<octahedronGeometry args={[.5]}/>}<M c={o.k==='coin'?'#ffcc18':o.k==='magnet'?'#e0218a':'#19d3ff'}/></mesh>;
   if(o.k==='train')return <group key={o.id} position={[x,0,z]}><Box s={[1.9,2.5,7]} c="#f5c518" p={[0,1.5,0]}/><Box s={[1.95,.6,6.6]} c="#23405c" p={[0,2,0]}/><Box s={[1.5,.8,.1]} c="#23405c" p={[0,2,3.55]}/><Box s={[1.6,.3,7]} c="#222" p={[0,.2,0]}/></group>;
   if(o.k==='low')return <group key={o.id}><Box s={[1.7,.35,.25]} c="#e5372b" p={[x,.7,z]}/>{[-.7,.7].map(d=><Box key={d} s={[.14,.6,.14]} c="#fff" p={[x+d,.3,z]}/>)}</group>;
   return <group key={o.id}><Box s={[1.9,1,.3]} c="#ff7a1a" p={[x,2.1,z]}/>{[-.9,.9].map(d=><Box key={d} s={[.12,1.8,.12]} c="#fff" p={[x+d,.9,z]}/>)}</group>})}
  <Runner g={g} h={h} paused={paused}/></>}

export function Dash(){
 const [hero,setHero]=useState<number|null>(null),[paused,setPaused]=useState(false),[over,setOver]=useState(false),[run,setRun]=useState(0);
 const g=useRef(fresh()),hud=useRef<HTMLParagraphElement>(null),start=useRef([0,0]);
 const restart=()=>{g.current=fresh();setOver(false);setPaused(false);setRun(n=>n+1)};
 const input=(a:string)=>{const s=g.current;if(s.over)return;
  if(a==='left')s.lane=Math.max(0,s.lane-1);else if(a==='right')s.lane=Math.min(2,s.lane+1);else{s.act=a;s.t=12}};
 useEffect(()=>{const key=(e:KeyboardEvent)=>{const a=({ArrowLeft:'left',ArrowRight:'right',ArrowUp:'jump',ArrowDown:'slide',' ':'jump'} as Record<string,string>)[e.key];if(a){e.preventDefault();input(a)}if(e.key==='p')setPaused(p=>!p)};
  addEventListener('keydown',key);return()=>removeEventListener('keydown',key)},[]);
 if(hero===null)return <div><p className="mb-3">Choose your runner. Swipe or use arrow keys: left, right, up to jump, down to slide.</p><div className="grid grid-cols-5 gap-2">{heroes.map((x,i)=><button key={x[0]} onClick={()=>{restart();setHero(i)}}><img src={`/h${i}.jpg`} alt="" className="aspect-square w-full rounded object-cover"/><span className="text-xs">{x[0]}</span></button>)}</div></div>;
 return <div className="fixed inset-0 z-[60] bg-ink touch-none select-none"
  onPointerDown={e=>{start.current=[e.clientX,e.clientY]}}
  onPointerUp={e=>{const x=e.clientX-start.current[0],y=e.clientY-start.current[1];if(Math.max(Math.abs(x),Math.abs(y))<30)return;input(Math.abs(x)>Math.abs(y)?(x<0?'left':'right'):(y<0?'jump':'slide'))}}>
  <Canvas key={run} shadows camera={{position:[0,4.2,6.5],fov:62}} onCreated={({camera})=>camera.lookAt(0,1,-4)}><World g={g} h={hero} paused={paused} hud={hud} end={()=>setOver(true)}/></Canvas>
  <div className="absolute inset-x-0 top-0 flex justify-between gap-2 p-3 font-bold"><p ref={hud} className="rounded bg-black/60 px-3 py-2"/><div className="flex gap-2"><button className="btn" onClick={()=>setPaused(p=>!p)}>{paused?'Resume':'Pause'}</button><button className="btn" onClick={()=>setHero(null)}>Exit</button></div></div>
  {over&&<div className="absolute inset-0 grid place-content-center gap-3 bg-black/70 text-center"><h3 className="text-5xl">Game over</h3><p>{Math.floor(g.current.dist)} m · {g.current.coins} coins</p><button className="btn" onClick={restart}>Run again</button></div>}
 </div>}
