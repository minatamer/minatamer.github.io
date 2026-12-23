'use client'

import {useEffect, useRef, useState} from 'react'
import {ArrowUpRight, Mail, Sun, Moon, X, Check, Copy, Github, Linkedin, MapPin} from 'lucide-react'
import {profile} from '@/content/site'

// Move focus as well as the viewport, without changing the URL.
export function goToSection(id:'top'|'main'|'projects'){
  if(location.pathname!=='/'){location.assign('/');return}
  const target=document.getElementById(id)
  if(!target)return
  if(id!=='top'){
    target.tabIndex=-1
    target.focus({preventScroll:true})
  }else document.querySelector<HTMLButtonElement>('.site-header .home')?.focus({preventScroll:true})
  target.scrollIntoView({block:'start',behavior:'smooth'})
}
export function Skip(){return <button className="skip" onClick={()=>goToSection('main')}>Skip to content</button>}

function Mark() {
  return <svg className="mark" viewBox="0 0 54 32" fill="currentColor" aria-hidden="true">
    <path d="M1 31V1h7l9 15 9-15h27v7h-10v23h-7V8h-4v23h-7V15l-8 13-9-13v16Z"/>
  </svg>
}
export function Location() {
  const [time,setTime]=useState('')
  useEffect(()=>{
    const format = new Intl.DateTimeFormat('en-US',{timeZone:'Africa/Cairo',hour:'numeric',minute:'2-digit',hour12:true})
    const tick=()=>setTime(format.format(new Date()))
    tick()
    const timer=setInterval(tick,10000)
    return ()=>clearInterval(timer)
  },[])
  return <span className="location"><MapPin size={15}/>Cairo, Egypt<span className="clock" title="Local time in Cairo">{time}</span></span>
}
export function UpworkMark(){
  return <svg width="20" height="17" viewBox="0 0 25 21" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round" strokeLinecap="round">
    <path d="M2 4v5a3.8 3.8 0 0 0 7.6 0V4c2.3 7 5.7 9 9.1 9A4.4 4.4 0 1 0 14.3 8L12 19"/>
  </svg>
}
export function Social(){
  return <div className="social">
    <a className="liquid quiet" href={profile.github} target="_blank" rel="noreferrer"><Github/>GitHub</a>
    <a className="liquid quiet" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin/>LinkedIn</a>
    <a className="liquid quiet" href={profile.upwork} target="_blank" rel="noreferrer"><UpworkMark/>Upwork</a>
  </div>
}
function Signature(){
  return <span className="signature" aria-hidden="true">
    <Mark/>
    <span className="signature-name"><span>M<span>ina</span></span><span>T<span>amer</span></span></span>
    <svg className="code-hint" viewBox="0 0 74 42" fill="none" stroke="currentColor" strokeWidth="3.3" strokeLinecap="round" strokeLinejoin="round">
      <path className="bracket-left" d="M12 13 4 21l8 8"/>
      <path className="slash" d="m51 31 6-20"/>
      <path className="bracket-right" d="m62 13 8 8-8 8"/>
    </svg>
    <svg className="code-hint braces" viewBox="0 0 74 42" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M12 8C4 8 12 21 3 21C12 21 4 34 12 34"/>
      <path className="bracket-right" d="M55 8C63 8 55 21 64 21C55 21 63 34 55 34"/>
    </svg>
    <svg className="code-hint prompt" viewBox="0 0 74 42" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 14 8 7-8 7"/>
      <path className="bracket-right" d="M54 30h13"/>
    </svg>
  </span>
}
function Theme(){
  const [light,setLight]=useState(false)
  function toggle(){
    const root=document.documentElement
    const next=root.dataset.theme==='light'?'dark':'light'
    root.dataset.theme=next
    setLight(next==='light')
  }
  const label=light?'Switch to dark mode':'Switch to light mode'
  return <button type="button" aria-label={label} title={label} className="icon theme" onClick={toggle}><Sun/><Moon/></button>
}
function Contact(){
  const ref=useRef<HTMLDialogElement>(null)
  const [state,setState]=useState<'idle'|'copied'|'failed'>('idle')
  useEffect(()=>{
    if(state!=='copied')return
    const id=setTimeout(()=>setState('idle'),2300)
    return ()=>clearTimeout(id)
  },[state])
  async function copy(){
    try{await navigator.clipboard.writeText(profile.email);setState('copied')}
    catch{setState('failed')}
  }
  return <>
    <button className="button primary liquid contact-open" aria-haspopup="dialog" onClick={()=>{setState('idle');ref.current?.showModal()}}><Mail aria-hidden="true"/>Get in touch</button>
    <dialog ref={ref} aria-labelledby="contact-heading" className="contact" onClick={e=>{if(e.target===e.currentTarget)ref.current?.close()}}>
      <div className="contact-inner">
        <button className="icon close" onClick={()=>ref.current?.close()} aria-label="Close contact details"><X/></button>
        <h2 id="contact-heading">Get in touch</h2>
        <Location/>
        <div className="email-line"><a href={'mailto:'+profile.email}>{profile.email}</a>
          <button className="icon" onClick={copy} title="Copy email" aria-label="Copy email address">{state==='copied'?<Check/>:<Copy/>}</button>
        </div>
        <div className="copy-status" role="status">{state==='copied'?'Email address copied':state==='failed'?'Select the address above to copy it.':''}</div>
        <div className="actions"><a className="button primary liquid" href={'mailto:'+profile.email}><Mail/>Email me</a>
        <a className="button secondary liquid" target="_blank" rel="noreferrer" href={profile.linkedin}>LinkedIn <ArrowUpRight/></a></div>
      </div>
    </dialog>
  </>
}

export function Header(){
  useEffect(()=>{
    // Clear fragments from links shared before the one-page redesign.
    if(location.hash && location.pathname==='/')window.history.replaceState(window.history.state,'','/')
  },[])
  return <header className="site-header">
    <div className="wrap bar">
      <button className="home" aria-label="Mina Tamer home" onClick={()=>goToSection('top')}><Signature/></button>
      <div className="header-actions"><Theme/><Contact/></div>
    </div>
  </header>
}
export function Footer(){
  return <footer className="site-end">
    <div className="wrap end-layout">
      <div className="end-identity">
        <button onClick={()=>goToSection('top')} className="home" aria-label="Mina Tamer portfolio"><Mark/></button>
        <div><strong>Mina Tamer</strong><span>Full-stack software engineer</span></div>
      </div>
      <a className="end-email liquid quiet" href={'mailto:'+profile.email}>{profile.email}<ArrowUpRight size={18}/></a>
      <div className="end-links"><Social/></div>
      <small>© {new Date().getFullYear()} Mina Tamer</small>
    </div>
  </footer>
}
