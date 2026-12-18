"use client"
import { useEffect, useRef, useState } from "react"
import { labels, profile, sections } from "../data"

export function Controls({children}:{children:React.ReactNode}){
  const dialog=useRef<HTMLDialogElement>(null)
  const [open,setOpen]=useState(false)
  const [search,setSearch]=useState("")
  const [active,setActive]=useState("home")
  const [mac,setMac]=useState(false)
  const matches=sections.filter(s=>s.toLowerCase().includes(search.trim().toLowerCase()))
  useEffect(()=>{
    setMac(/Mac|iPhone|iPad/.test(navigator.platform))
    function key(e:KeyboardEvent){
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){
        e.preventDefault()
        if (document.querySelector("#contact-dialog[open]")) return
        setOpen(current=>!current)
      }
    }
    function scroll(){
      const current=sections.filter(s=>(document.getElementById(s.toLowerCase())?.getBoundingClientRect().top??Infinity)<innerHeight*.38)
      setActive(innerHeight+scrollY>=document.documentElement.scrollHeight-2?"contact":current.at(-1)?.toLowerCase()??"home")
    }
    scroll()
    window.addEventListener("scroll",scroll,{passive:true})
    window.addEventListener("keydown",key)
    return ()=>{window.removeEventListener("keydown",key);window.removeEventListener("scroll",scroll)}
  },[])
  useEffect(()=>{
    const el=dialog.current!
    if(!open){el.close();setSearch("");return}
    if(!el.open)el.showModal()
    el.querySelector<HTMLElement>("input,button")?.focus()
  },[open])
  return <>
    <header className="sticky top-0 z-20 border-b border-text/10 bg-background/90 backdrop-blur-xl">
      <nav className="wrap flex h-18 items-center justify-between" aria-label="Main">
        <a href="#home" aria-label={profile.name} className="brand font-display font-extrabold">MD<span className="text-lime">.</span></a>
        <div className="navlinks flex">{sections.map(s=><a key={s} aria-current={active===s.toLowerCase()?"location":undefined} href={"#"+s.toLowerCase()}>{s}</a>)}</div>
        <button className="shortcut" aria-label="Open command palette" onClick={()=>setOpen(true)}>
          <svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden><circle cx="10" cy="10" r="7"/><path d="M15 15l6 6"/></svg>
          <kbd>{mac?"⌘":"Ctrl"} K</kbd>
        </button>
      </nav>
    </header>
    {children}
    <footer className="wrap flex flex-wrap items-center justify-between gap-4 border-t border-text/10 py-8 text-sm text-text/65">
      <span>© {profile.name}</span><a href="#home">↑ {sections[0]}</a>
    </footer>
    <dialog ref={dialog} aria-label="Command palette"
      onCancel={()=>setOpen(false)} onClick={e=>{if(e.target===dialog.current)setOpen(false)}}>
      <div className="relative p-6">
        
          <input aria-label="Search commands" placeholder={labels.palette} value={search} className="mb-4 w-5/6 p-2 font-mono text-sm"
            onChange={e=>setSearch(e.target.value)}
            onKeyDown={e=>{if(e.key==="Enter"&&matches.length){setOpen(false);location.hash=matches[0].toLowerCase()}}}/>
          {matches.map(s=><a className="command" key={s} href={"#"+s.toLowerCase()} onClick={()=>setOpen(false)}>{s}</a>)}
          {!matches.length&&<p>{labels.noMatch}</p>}

        <button aria-label="Close" className="absolute right-4 top-4 h-10 w-10 text-2xl" onClick={()=>setOpen(false)}>×</button>
      </div>
    </dialog>
  </>
}

