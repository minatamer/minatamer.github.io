'use client'
import Link from 'next/link'
import {usePathname} from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { profile } from '@/content/site'
import Print from './Print'

export const outbound={target:'_blank',rel:'noreferrer'} as const
export function Arrow(){return <ArrowUpRight className="glyph ne" aria-hidden/>}
export function Logo({name}:{name:'GitHub'|'LinkedIn'|'Upwork'}){
  const paths={
    GitHub:'M4 1h3v1h2V1h4v1h2V1h3v5h1v7h-2v2h-4v2h1v4H7v-2H4v-2H2v-3h2v2h4v-1H5v-2H3V6h1zM7 7v1H6v4h2v1h6v-1h2V8h-1V7zM8 9h2v2H8zm4 0h2v2h-2z',
    LinkedIn:'M1 1h20v20H1zM4 4v3h3V4zm0 5v9h3V9zm5 0v9h3v-6h3v6h3v-8h-1V9h-4v1h-1V9z',
    Upwork:'M.5 4.5h2.9v7.1c0 3.9 4.7 3.9 4.7 0V4.5h2.8c.3 2.5 1 4.3 2 5.8l.2-1.6c.5-2.9 2.4-4.5 5-4.5 3.3 0 5.4 2.7 5.4 6.2 0 3.8-2.2 6.5-5.6 6.5-1.4 0-2.4-.4-3.4-1.1l-.9 5.3h-3l1.4-7.7a14 14 0 0 1-1.4-2v.4c0 7.3-10.1 7.3-10.1-.1zm14.6 8.4q1.4 1.3 2.8 1.3c1.7 0 2.8-1.4 2.8-3.7 0-2.1-1-3.5-2.6-3.5-1.4 0-2.2.9-2.5 2.9z'
  }
  return <svg className="glyph logo" viewBox={name==='Upwork'?'0 0 24 24':'0 0 22 22'} aria-hidden shapeRendering={name==='Upwork'?'geometricPrecision':'crispEdges'}><path fill="currentColor" fillRule="evenodd" d={paths[name]}/></svg>
}
export function Social(){
  return <div className="social">{(['GitHub','LinkedIn','Upwork'] as const).map((name,i)=>
    <a className="ext" key={name} {...outbound} href={[profile.github,profile.linkedin,profile.upwork][i]}>
      <Logo name={name}/>{name}<Arrow/>
    </a>)}</div>
}
function focusSection(section:HTMLElement){
  const target=section.id==='top' ? document.querySelector<HTMLElement>('.brand') : section
  if(!target)return
  if(!target.hasAttribute('tabindex') && !target.matches('a,button')){
    target.tabIndex=-1
    target.addEventListener('blur',()=>target.removeAttribute('tabindex'),{once:true})
  }
  target.focus({preventScroll:true})
}

let activeScroll:AbortController|undefined
function scrollToSection(id:string){
  const section=document.getElementById(id)
  if(!section)return
  activeScroll?.abort()
  const root=document.documentElement
  const inset=(parseFloat(getComputedStyle(root).scrollPaddingTop)||0)
    +(parseFloat(getComputedStyle(section).scrollMarginTop)||0)
  const destination=()=>id==='top' ? 0 : Math.max(0,Math.min(
    scrollY+section.getBoundingClientRect().top-inset,root.scrollHeight-root.clientHeight
  ))
  const from=scrollY
  const distance=Math.abs(destination()-from)
  if(distance<1)return focusSection(section)

  // Native smooth scrolling can finish instantly in embedded browsers.
  // Give long trips a slower glide and leave ordinary scrolling untouched.
  const duration=Math.min(1650,Math.max(340,22*Math.sqrt(distance)))
  const controller=new AbortController()
  activeScroll=controller
  const cancel=()=>controller.abort()
  const options={passive:true,signal:controller.signal}
  for(const event of ['wheel','touchstart','pointerdown','keydown','popstate','pagehide']){
    window.addEventListener(event,cancel,options)
  }
  let start:number|undefined
  function step(now:number){
    if(!section?.isConnected)return cancel()
    start??=now
    const t=Math.min(1,(now-start)/duration)
    const progress=(1-Math.cos(Math.PI*t))/2
    // Recheck the endpoint as content loads or the phone's toolbar moves.
    window.scrollTo({top:from+(destination()-from)*progress,behavior:'instant'})
    if(t<1)frame=requestAnimationFrame(step)
    else{
      cancel()
      focusSection(section)
    }
  }
  let frame=requestAnimationFrame(step)
  controller.signal.addEventListener('abort',()=>{
    cancelAnimationFrame(frame)
    activeScroll=undefined
  },{once:true})
}

export function SkipLink(){
  return <button className="skip" onClick={()=>scrollToSection('main')}>Skip to content</button>
}

// The destination is needed only for this in-app transition, never in the URL.
let returnTarget=''
export function WorkLink({target='work',children}:{target?:string;children:ReactNode}){
  return <Link className="all" href="/" scroll={false} onNavigate={()=>{returnTarget=target}}>{children}</Link>
}

export function Header(){
  const [dark,set]=useState(false)
  useEffect(()=>{
    set(document.documentElement.dataset.mode==='dark')
    // Clean up old bookmarks without dropping the section they point to.
    const id=location.hash.slice(1)
    if(id && document.getElementById(id)){
      history.replaceState(history.state,'',location.pathname+location.search)
      scrollToSection(id)
    }
  },[])
  const toggle=()=>{
    const next=dark?'light':'dark'
    document.documentElement.dataset.mode=next
    set(!dark)
    try{localStorage.setItem('mt.ink',next)}catch{}
  }
  return <header><a href="/" className="brand" aria-label="Mina Tamer home">
    <svg className="monogram" aria-hidden viewBox="0 0 25 10" shapeRendering="crispEdges"><path fill="currentColor" d="M0 10V0h3v2h2v2h2V2h2V0h4v10h-3V5H9v2H7v1H5V7H4V5H3v5zM14 0h8v3h-3v7h-3V3h-2z"/><path fill="var(--accent)" d="M22 0h3v3h-3z"/></svg>
    </a>
    <button type="button" className="plain theme" onClick={toggle} aria-label={'Switch to '+(dark?'light':'dark')+' mode'}>
      <svg viewBox="0 0 24 24" aria-hidden fill="currentColor" shapeRendering="crispEdges">
        <path className="rays" d="M11 0h2v4h-2zM11 20h2v4h-2zM0 11h4v2H0zM20 11h4v2h-4zM3 3h3v3H3zM18 3h3v3h-3zM3 18h3v3H3zM18 18h3v3h-3z"/>
        <path className="orb" d="M9 6h6v2h2v2h1v5h-2v2h-2v1H9v-2H7v-2H6V9h2V7h1z"/>
        <path className="star" d="M11 7h2v3h2v1h2v2h-2v1h-2v3h-2v-3H9v-1H7v-2h2v-1h2z"/>
      </svg>
    </button>
    <button type="button" className="contact" aria-controls="contact" onClick={()=>scrollToSection('contact')}>
      <svg aria-hidden viewBox="0 0 24 20" fill="currentColor">
        <path fillRule="evenodd" d="M1 3h22v15H1zm2 2v11h18V5z"/>
        <path d="M2 5h3v2h3v2h3v2h2V9h3V7h3V5h3v2h-2v2h-3v2h-3v2h-4v-2H7V9H4V7H2z"/>
      </svg>Get in touch
    </button>
  </header>
}
export function Footer(){
  return <footer className="section" id="contact"><div>
    <h2>Get in touch</h2><a className="ext email" href={'mailto:'+profile.email}>{profile.email}<Arrow/></a>
    <Social/>
  </div>
  <a href={'mailto:'+profile.email} className="airmail animate" aria-label="Email Mina Tamer"><Print index={8}/></a>
  </footer>
}
const links=[
  {id:'about',label:'About'},
  {id:'work',label:'Projects'},
  {id:'experience',label:'Experience'},
  {id:'github',label:'GitHub'},
  {id:'contact',label:'Contact'}
]
// A viewport band replaces hover on touch screens. Observe each illustration
// independently so a pair in a tablet row can light up together.
export function ScrollInk(){
  const path=usePathname()
  useEffect(()=>{
    const touch=matchMedia('(max-width:1024px), (hover:none), (pointer:coarse)')
    const art=document.querySelectorAll('.print, .topic-art, .capability, .numbers>div, .story li, .story h2')
    let observer:IntersectionObserver|undefined
    let lastWidth=0
    const clear=()=>{
      observer?.disconnect()
      art.forEach(el=>el.classList.remove('in-view'))
    }
    function observe(){
      // The URL bar opening or closing on scroll shouldn't restart the animations.
      if(observer && lastWidth===innerWidth && touch.matches)return
      clear()
      observer=undefined
      if(!touch.matches)return
      lastWidth=innerWidth
      const inset=Math.round(innerHeight*.23)
      observer=new IntersectionObserver(entries=>{
        for(const entry of entries)entry.target.classList.toggle('in-view',entry.isIntersecting)
      },{rootMargin:'-'+inset+'px 0px -'+Math.min(inset,144)+'px'})
      art.forEach(el=>observer?.observe(el))
    }
    observe()
    touch.addEventListener('change',observe)
    window.addEventListener('resize',observe)
    return ()=>{
      clear()
      touch.removeEventListener('change',observe)
      window.removeEventListener('resize',observe)
    }
  },[path])
  return null
}

export function Dock(){
  const [current,select]=useState('')
  useEffect(()=>{
    const hero=document.querySelector('.hero')
    if(!hero)return
    if(returnTarget){
      scrollToSection(returnTarget)
      returnTarget=''
    }
    // The client metrics start the experience block. The shortcut still opens the timeline.
    const sections=links.map(({id})=>({id,start:document.getElementById(id==='experience'?'upwork':id)}))
    // Section scrolling intentionally leaves the root's top padding in view.
    const topInset=parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop)||0
    const update=()=>{
      // A route change can unmount the hero just before an outstanding scroll event.
      if(!hero.isConnected)return
      let active=links[0].id
      for(const {id,start} of sections){
        if(start&&start.getBoundingClientRect().top<innerHeight*.35)active=id
      }
      // GitHub and Contact can share the last scroll position on a tall screen.
      if(scrollY+innerHeight>=document.documentElement.scrollHeight-3){
        const github=document.activeElement?.closest('#github')
        active=github&&github.getBoundingClientRect().top>=0?'github':'contact'
      }
      select(hero.getBoundingClientRect().bottom>topInset+1?'':active)
    }
    update()
    addEventListener('scroll',update,{passive:true})
    addEventListener('focusin',update)
    addEventListener('resize',update)
    return ()=>{
      removeEventListener('scroll',update);removeEventListener('resize',update)
      removeEventListener('focusin',update)
    }
  },[])
  return <div className={'dock'+(current?' active':'')}><nav aria-label="Section shortcuts">{links.map(({id,label})=>
    <button key={id} aria-controls={id} onClick={()=>scrollToSection(id)} aria-current={current===id?'location':undefined}>{label}</button>)}</nav></div>
}
