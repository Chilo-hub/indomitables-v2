'use client';
import {useEffect,useRef,useState} from 'react';
import {heroes} from './data';
const face=(i:number,s='h-12 w-12')=><img src={`/h${i}.jpg`} alt={heroes[i][0]} className={`${s} rounded object-cover`}/>;

type Item={lane:number,y:number,k:'low'|'high'|'coin',id:number};
const fresh=()=>({lane:1,act:'',t:0,items:[] as Item[],coins:0,score:0,tick:0,over:false});
export function Dash(){
 const [hero,setHero]=useState<number|null>(null),[paused,setPaused]=useState(false),[,draw]=useState(0),g=useRef(fresh());
 const move=(d:number)=>{g.current.lane=Math.max(0,Math.min(2,g.current.lane+d));draw(n=>n+1)};
 const act=(a:string)=>{const s=g.current;if(!s.t){s.act=a;s.t=12}};
 const restart=()=>{g.current=fresh();setPaused(false);draw(n=>n+1)};
 useEffect(()=>{
  const key=(e:KeyboardEvent)=>{if(e.key.startsWith('Arrow')||e.key===' ')e.preventDefault();
   if(e.key==='ArrowLeft')move(-1);if(e.key==='ArrowRight')move(1);if(e.key==='ArrowUp'||e.key===' ')act('jump');if(e.key==='ArrowDown')act('slide');if(e.key==='p')setPaused(p=>!p)};
  addEventListener('keydown',key);return()=>removeEventListener('keydown',key)},[]);
 useEffect(()=>{if(hero===null||paused)return;const id=setInterval(()=>{const s=g.current;if(s.over)return;
  s.tick++;const speed=2+Math.min(3,s.tick/400);
  if(s.t&&!--s.t)s.act='';
  if(s.tick%Math.round(44/speed*1.6)===0)s.items.push({lane:Math.floor(Math.random()*3),y:-10,k:(['low','high','coin','coin'] as const)[Math.floor(Math.random()*4)],id:s.tick});
  s.items=s.items.filter(o=>{o.y+=speed;if(o.lane===s.lane&&o.y>76&&o.y<88){if(o.k==='coin'){s.coins++;return false}if(s.act!==(o.k==='low'?'jump':'slide'))s.over=true}return o.y<105});
  s.score=Math.floor(s.tick/4)+s.coins*10;draw(n=>n+1)},40);return()=>clearInterval(id)},[hero,paused]);
 if(hero===null)return <div><p className="mb-3">Choose your runner. Arrows move, Up jumps, Down slides, P pauses.</p><div className="grid grid-cols-5 gap-2">{heroes.map((h,i)=><button key={h[0]} onClick={()=>{restart();setHero(i)}}>{face(i,'w-full aspect-square')}<span className="text-xs">{h[0]}</span></button>)}</div></div>;
 const s=g.current;
 return <div><p className="tag mb-2">SCORE {s.score} · COINS {s.coins}</p>
  <div className="relative h-[46dvh] overflow-hidden rounded bg-[repeating-linear-gradient(90deg,#262b2c_0_33%,#d6ef6b55_33%_33.33%)]">
   {s.items.map(o=><div key={o.id} className={`absolute -translate-x-1/2 text-center text-xs font-bold text-black ${o.k==='coin'?'w-7 h-7 rounded-full bg-gold':'w-20 py-1 rounded '+(o.k==='low'?'bg-orange-400':'bg-sky-300')}`} style={{left:`${o.lane*33.3+16.6}%`,top:`${o.y}%`}}>{o.k==='low'?'JUMP':o.k==='high'?'SLIDE':''}</div>)}
   <div className="absolute top-[76%] -translate-x-1/2 transition-all" style={{left:`${s.lane*33.3+16.6}%`,transform:`translate(-50%,${s.act==='jump'?'-30px':'0'}) scaleY(${s.act==='slide'?.5:1})`}}>{face(hero,'h-16 w-16')}</div>
   {(s.over||paused)&&<div className="absolute inset-0 grid place-content-center gap-3 bg-black/75 text-center"><h3 className="text-4xl">{s.over?'Game over':'Paused'}</h3><p>Score {s.score}</p><button className="btn" onClick={s.over?restart:()=>setPaused(false)}>{s.over?'Run again':'Resume'}</button></div>}
  </div>
  <div className="mt-2 grid grid-cols-5 gap-2">{([['←',()=>move(-1)],['Jump',()=>act('jump')],['Slide',()=>act('slide')],['→',()=>move(1)],['Pause',()=>setPaused(p=>!p)]] as const).map(([l,f])=><button key={l} className="btn !px-1" onClick={f}>{l}</button>)}</div>
  <div className="mt-2 flex gap-4 text-sm"><button onClick={restart}>Restart</button><button onClick={()=>setHero(null)}>Change hero</button></div></div>}

const missions=[['A fallen beam traps a trader.',0],['The bridge floods in one minute!',1],['A child is stranded across a gap.',2],['A hidden cable is sparking in the dust.',3],['Guards block the only exit.',4]] as const;
export function Rescue(){
 const [n,setN]=useState(0),[lives,setL]=useState(3),[msg,setM]=useState('');
 const reset=()=>{setN(0);setL(3);setM('')};
 if(!lives||n===5)return <div className="text-center"><h3 className="text-4xl mb-2">{n===5?'Mission complete':'Mission failed'}</h3><p className="mb-4">{n} of 5 people rescued.</p><button className="btn" onClick={reset}>Play again</button></div>;
 return <div><p className="tag">RESCUE 5 PEOPLE · SAVED {n} · LIVES {lives}</p><p className="my-4 text-lg">{missions[n][0]}</p><div className="grid grid-cols-5 gap-2">{heroes.map((h,i)=><button key={h[0]} onClick={()=>{if(i===missions[n][1]){setN(n+1);setM('Rescued!')}else{setL(lives-1);setM(`${h[0]} can’t solve this one.`)}}}>{face(i,'w-full aspect-square')}<span className="block text-[10px]">{h[1]}</span></button>)}</div><p className="mt-3" role="status">{msg}</p></div>}

const deal=()=>[0,1,2,3,4,0,1,2,3,4].sort(()=>Math.random()-.5);
export function Match(){
 const [deck,setD]=useState(deal),[open,setO]=useState<number[]>([]),[done,setDone]=useState<number[]>([]),[time,setT]=useState(60),[moves,setM]=useState(0);
 const won=done.length===10,end=won||time===0;
 useEffect(()=>{if(end)return;const id=setTimeout(()=>setT(time-1),1000);return()=>clearTimeout(id)},[time,end]);
 useEffect(()=>{if(open.length<2)return;const id=setTimeout(()=>{if(deck[open[0]]===deck[open[1]])setDone(d=>[...d,...open]);setO([])},600);return()=>clearTimeout(id)},[open,deck]);
 const score=done.length*50+(won?time*10:0);
 return <div><p className="tag mb-3">TIME {time}s · SCORE {score} · MOVES {moves}</p><div className="grid grid-cols-5 gap-2">{deck.map((h,i)=>{const up=open.includes(i)||done.includes(i);return <button key={i} aria-label={up?heroes[h][0]:`Hidden tile ${i+1}`} className="box aspect-[3/4]" onClick={()=>{if(end||up||open.length>1)return;setO([...open,i]);if(open.length)setM(moves+1)}}>{up?face(h,'h-full w-full'):<span className="text-gold text-2xl">★</span>}</button>})}</div>
  {end&&<div className="mt-4 text-center"><h3 className="text-3xl mb-2">{won?'You win':'Time’s up'}</h3><button className="btn" onClick={()=>{setD(deal());setO([]);setDone([]);setT(60);setM(0)}}>Restart</button></div>}</div>}
