"use client"
import { motion, useReducedMotion, useScroll } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { profile } from "../data"

export function Reveal({children,delay=0,pop=false}:{children:React.ReactNode;delay?:number;pop?:boolean}) {
  const reduced=useReducedMotion()
  return <motion.div className={pop?"inline-flex":"h-full"} initial={reduced?false:{opacity:0,y:pop?0:16,scale:pop?.88:1}}
    whileInView={{opacity:1,y:0,scale:1}} viewport={{once:true}}
    transition={{duration:reduced?0:.38,delay:reduced?0:delay,ease:"easeOut"}}>{children}</motion.div>
}

export function Timeline({children}:{children:React.ReactNode}){
  const ref=useRef<HTMLDivElement>(null)
  const {scrollYProgress}=useScroll({target:ref,offset:["start 88%","end 70%"]})
  const reduced=useReducedMotion()
  return <div ref={ref} className="relative ml-2 space-y-14 border-l border-cobalt/25">
    <motion.div className="absolute inset-y-0 -left-px w-px origin-top bg-cobalt" style={{scaleY:reduced?1:scrollYProgress}}/>
    {children}
  </div>
}

export function Name(){
  return <h1 aria-label={profile.name}>{profile.name.split(" ").map((word,i)=>
    <span aria-hidden key={word} className="block">{[...word].map((letter,j)=>
      <span className="letter" key={j} style={{animationDelay:(i*6+j)*36+"ms"}}>{letter}</span>)}</span>)}</h1>
}

export function Typing(){
  const reduced=useReducedMotion()
  const [line,setLine]=useState<string>(profile.roles[0])
  useEffect(()=>{
    if(reduced)return
    let index=0,length=profile.roles[0].length as number,deleting=true
    let timer:number
    function tick(){
      length+=deleting?-1:1
      const word=profile.roles[index]
      setLine(word.slice(0,length))
      if(!length){index=(index+1)%profile.roles.length;deleting=false}
      if(length===word.length)deleting=true
      timer=window.setTimeout(tick,length===word.length?2300:deleting?32:65)
    }
    timer=window.setTimeout(tick,2500)
    return ()=>clearTimeout(timer)
  },[reduced])
  return <div className="typing font-mono"><span aria-hidden className="text-lime">&gt; </span>{reduced?profile.roles[0]:line}<i aria-hidden/></div>
}
