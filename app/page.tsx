'use client';
import {useEffect,useState} from 'react';
import {AnimatePresence,motion,MotionConfig} from 'framer-motion';
import {heroes,games} from './data';
import {Dash,Rescue,Match} from './games';
const Title=({tag,a,b,note}:{tag:string,a:string,b:string,note:string})=><div className="mb-6 lg:flex justify-between items-end"><div><p className="tag mb-3">— {tag}</p><h2 className="text-[40px] lg:text-[54px]">{a} <span className="text-gold">{b}</span></h2></div><p className="mt-3 text-white/70 lg:w-[350px]">{note}</p></div>;
export default function Page(){
 const [open,setOpen]=useState<{g?:number,h?:number}|null>(null);
 useEffect(()=>{const k=(e:KeyboardEvent)=>e.key==='Escape'&&setOpen(null);addEventListener('keydown',k);document.body.style.overflow=open?'hidden':'';return()=>removeEventListener('keydown',k)},[open]);
 return <MotionConfig reducedMotion="user"><div id="top">
 <header className="flex items-center justify-between gap-2 bg-panel px-3.5 lg:px-6 h-[62px] lg:h-[67px]">
  <a href="#top" className="flex items-center gap-2 lg:gap-3"><img src="/logo.jpg" alt="Indomie" className="w-10 lg:w-[53px]"/><b className="text-[11px] lg:text-sm">THE INDOMITABLES<span className="tag block !text-[9px]">INDOMIE NIGERIA</span></b></a>
  <a href="#top" className="tag hidden lg:block">GAME HUB</a>
  <nav className="flex gap-2 lg:hidden text-xs font-bold"><a className="box p-2" href="#heroes">Heroes</a><a className="box p-2" href="#play">Play Zone</a></nav>
  <a href="#play" className="btn hidden lg:block text-xs">Play Now ↗</a></header>
 <main>
 <div className="flex gap-4 p-3 lg:px-6 lg:py-5 max-w-[1440px] mx-auto">
  <nav className="box hidden lg:flex w-[65px] flex-col items-center gap-2 py-3 text-[10px] font-bold"><span className="tag">HUB</span><a href="#play" className="box w-[52px] py-4 text-center text-lime">Arcade</a><a href="#heroes" className="box w-[52px] py-4 text-center">Heroes</a></nav>
  <section className="box flex-1 flex flex-col">
   <p className="tag px-3 py-3 border-b border-white/10">● HERO HQ <span className="hidden lg:inline">/ LAGOS ROOFTOPS</span></p>
   <div className="relative flex-1 min-h-[505px] lg:min-h-[457px] bg-[#1c2620] overflow-hidden">
    <motion.img src="/hero.jpg" alt="The five Indomitables" animate={{y:[0,-5,0]}} transition={{duration:6,repeat:Infinity}} className="absolute bottom-0 right-0 w-full lg:w-auto lg:h-full [mask-image:linear-gradient(to_bottom,transparent,#000_20%)] lg:[mask-image:linear-gradient(to_right,transparent,#000_20%)]"/>
    <div className="relative p-3 lg:p-8 lg:pt-16 lg:max-w-[480px]"><p className="tag mb-4">— INDOMIE NIGERIA PRESENTS</p>
     <h1><span className="block text-[34px] lg:text-[39px]">The world needs heroes.</span><span className="block text-gold text-[46px] lg:text-[77px] leading-[.88]">Meet the Indomitables.</span></h1>
     <p className="mt-3 text-xs lg:text-sm lg:w-[340px]">Five extraordinary heroes. One mission. Step into their world, discover their powers and join the adventure.</p>
     <div className="mt-5 flex gap-3 text-xs lg:text-sm"><button className="btn" onClick={()=>setOpen({g:0})}>▶ Play Now</button><a href="#heroes" className="box px-4 py-3 font-bold">Explore the Heroes ↓</a></div></div></div>
   <p className="tag !text-white/70 p-3">— SQUAD ONLINE</p></section>
  <aside className="box hidden lg:block w-[287px]"><p className="tag flex justify-between p-3">FEATURED GAME<span>01 / 03</span></p><img src="/g0.jpg" alt="" className="h-[195px] w-full object-cover"/><div className="p-4"><h3 className="text-3xl">Indomitables Dash</h3><p className="my-2 text-xs">Run the streets of Lagos with Swifty.</p><button className="tag" onClick={()=>setOpen({g:0})}>● FIND IT IN THE PLAY ZONE</button></div></aside></div>
 <section id="play" className="bg-panel/40 px-3.5 py-8"><div className="max-w-[1312px] mx-auto lg:pl-20"><Title tag="01 / GAME LIBRARY" a="Play" b="Zone" note="Choose a game to preview the action."/>
  <div className="grid lg:grid-cols-3 gap-4 lg:gap-5">{games.map(([cat,name,d],i)=><motion.article key={name} whileHover={{y:-5}} className="box flex flex-col"><img src={`/g${i}.jpg`} alt={name} className="w-full aspect-[422/225]"/><div className="p-3 lg:p-5 flex flex-col flex-1"><p className="tag">{cat}</p><h3 className="text-3xl lg:text-4xl my-2">{name}</h3><p className="text-sm text-white/70 mb-3 flex-1">{d}</p><button className="btn flex justify-between text-xs" onClick={()=>setOpen({g:i})}>Preview Game<span>↗</span></button></div></motion.article>)}</div></div></section>
 <section id="heroes" className="px-3.5 py-10"><div className="max-w-[1312px] mx-auto lg:pl-20"><Title tag="02 / CHARACTER SELECT" a="Meet the" b="Heroes" note="Five heroes, five powers. Get to know the team and find out what each hero can do."/>
  <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 lg:gap-4">{heroes.map(([n,p,col],i)=><motion.article key={n} whileHover={{y:-5}} className={`box ${i===4?'col-span-2 flex lg:col-span-1 lg:block':''}`}><img src={`/h${i}.jpg`} alt={n} className={`aspect-[248/220] object-cover ${i===4?'w-2/5 lg:w-full':'w-full'}`}/><div className="p-2.5 lg:p-4 flex-1"><h3 className="text-2xl lg:text-3xl">{n}</h3><p className="text-[11px] font-bold my-1.5" style={{color:col}}>{p}</p><button className="box w-full flex justify-between p-2.5 text-xs font-bold hover:border-lime" onClick={()=>setOpen({h:i})}>Explore<span className="text-lime">↗</span></button></div></motion.article>)}</div></div></section></main>
 <footer className="bg-panel px-3.5 py-6 lg:px-26 flex flex-wrap gap-4 justify-between items-center"><div className="flex gap-3 items-center"><img src="/logo.jpg" alt="Indomie" className="w-14"/><b className="text-xs">THE INDOMITABLES<span className="block font-normal">An Indomie Nigeria experience</span></b></div><a href="#top" className="tag">BACK TO TOP ↑</a></footer>
 <AnimatePresence>{open&&<motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 z-50 bg-black/85 grid place-items-center p-3" role="dialog" aria-modal="true"><div className="box w-full max-w-lg max-h-[95dvh] !overflow-auto p-4">
  <div className="flex justify-between mb-3"><h2 className="text-3xl">{open.h!==undefined?heroes[open.h][0]:games[open.g!][1]}</h2><button autoFocus onClick={()=>setOpen(null)}>Close ✕</button></div>
  {open.h!==undefined?<><img src={`/h${open.h}.jpg`} alt="" className="w-full rounded"/><p className="my-3 font-bold" style={{color:heroes[open.h][2]}}>{heroes[open.h][1]}</p><p>{heroes[open.h][3]}</p></>:[<Dash key="d"/>,<Rescue key="r"/>,<Match key="m"/>][open.g!]}
 </div></motion.div>}</AnimatePresence></div></MotionConfig>}
