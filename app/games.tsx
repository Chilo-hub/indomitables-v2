'use client';
import {useEffect,useRef,useState} from 'react';
import {heroes} from './data';
const face=(i:number,s='h-12 w-12')=><img src={`/h${i}.jpg`} alt={heroes[i][0]} className={`${s} rounded object-cover`}/>;

export {Dash} from './dash';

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
