'use client';
import {useRef,type RefObject,type ReactNode} from 'react';
import {useFrame} from '@react-three/fiber';
import type {Group} from 'three';
type G={lane:number,act:string,t:number,over:boolean};
const suit=['#1457e6','#f57a14','#1f9d3a','#c9141c','#efb01c'];
const skin='#7a452c',hair='#17100d';
export const M=({c}:{c:string})=><meshStandardMaterial color={c} roughness={.4}/>;
const Cap=({r,l,c,p}:{r:number,l:number,c:string,p:[number,number,number]})=><mesh position={p} castShadow><capsuleGeometry args={[r,l,6,16]}/><M c={c}/></mesh>;
const Ball=({r,c,p}:{r:number,c:string,p:[number,number,number]})=><mesh position={p} castShadow><sphereGeometry args={[r,24,24]}/><M c={c}/></mesh>;
export const Box=({s,c,p}:{s:[number,number,number],c:string,p:[number,number,number]})=><mesh position={p} castShadow receiveShadow><boxGeometry args={s}/><M c={c}/></mesh>;

export function Runner({g,h,paused}:{g:RefObject<G>,h:number,paused:boolean}){
 const root=useRef<Group>(null),body=useRef<Group>(null),limbs=useRef<(Group|null)[]>([]),time=useRef(0);
 const c=suit[h],w=h===0?1.35:1;
 useFrame((_,dt)=>{const s=g.current;if(!s||!root.current||!body.current)return;
  if(!paused&&!s.over)time.current+=dt*13;
  const a=Math.sin(time.current),jump=s.act==='jump',slide=s.act==='slide';
  root.current.position.x+=((s.lane-1)*2.2-root.current.position.x)*Math.min(1,dt*14);
  root.current.position.y=jump?Math.sin(Math.PI*(12-s.t)/12)*1.9:slide?-.55:Math.abs(Math.cos(time.current))*.12;
  body.current.rotation.x=slide?1.15:-.2;
  const set=(i:number,v:number)=>{const l=limbs.current[i];if(l)l.rotation.x=v};
  [1,-1].forEach((d,i)=>{const q=a*d;
   set(i,slide?.3:jump?.7:q*.9);set(i+2,slide?-.2:jump?-1.4:-.5-Math.max(0,-q)*1.2);
   set(i+4,-q*.9);set(i+6,1.3)})});
 const ref=(i:number)=>(el:Group|null)=>{limbs.current[i]=el};
 const limb=(i:number,x:number,y:number,r:number,end:ReactNode)=><group ref={ref(i)} position={[x,y,0]}><Cap r={r} l={.34} c={c} p={[0,-.25,0]}/><group ref={ref(i+2)} position={[0,-.52,0]}><Cap r={r*.85} l={.34} c={c} p={[0,-.24,0]}/>{end}</group></group>;
 return <group ref={root}><group ref={body} position={[0,1.15,0]}>
  {[-1,1].map((d,i)=><group key={d}>{limb(i,d*.18,0,.15,<Box s={[.24,.16,.42]} c="#f4f2ea" p={[0,-.52,-.08]}/>)}{limb(i+4,d*.43*w,.82,.11*w,<Ball r={.12} c={skin} p={[0,-.52,0]}/>)}</group>)}
  <mesh position={[0,.5,0]} scale={[w,1,.75]} castShadow><capsuleGeometry args={[.3,.4,8,20]}/><M c={c}/></mesh>
  <Ball r={.31} c={skin} p={[0,1.3,0]}/>
  {h===1||h===4?<><Ball r={.33} c={h===4?'#e8a820':hair} p={[0,1.36,.03]}/>{[-.24,-.08,.08,.24].map(x=><Cap key={x} r={.065} l={h===4?.75:.55} c={h===4?'#e8a820':hair} p={[x,.95,.27]}/>)}</>:<Ball r={.32} c={hair} p={[0,1.37,.03]}/>}
  {h===0&&<Ball r={.3} c="#d31f1f" p={[0,1.46,.05]}/>}
  {h===1&&[-.33,.33].map(x=><Ball key={x} r={.12} c="#ffb000" p={[x,1.3,0]}/>)}
  {h===3&&<Box s={[.68,.12,.5]} c="#ff3030" p={[0,1.32,-.08]}/>}
 </group></group>}

