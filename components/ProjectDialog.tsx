'use client'

import {useEffect,useRef,useState} from 'react'
import {Check,Link2, X} from 'lucide-react'
import type {CaseStudy} from '@/content/cases'
import Case from './Case'

export function openProject(slug:string,origin:'projects'|'repositories'|'intro'|'next'='repositories'){
  const replace=origin==='next'
  const entry={portfolioPreview:slug,origin:replace?window.history.state?.origin:origin}
  // Modal state lives in browser history only. Back returns to the same card.
  if(replace)window.history.replaceState(entry,'','/')
  else window.history.pushState(entry,'','/')
  window.dispatchEvent(new Event('portfolio:preview'))
}

export default function ProjectDialog({items,selection}:{items:CaseStudy[],selection?:CaseStudy[]}){
  const [item,setItem]=useState<CaseStudy>()
  const [source,setSource]=useState<'repositories'|'intro'|'projects'>('projects')
  const [copied,setCopied]=useState<'idle'|'ok'|'manual'>('idle')
  const ref=useRef<HTMLDialogElement>(null)
  const returnTo=useRef<HTMLElement|null>(null)
  const dismiss=useRef<HTMLButtonElement>(null)
  useEffect(()=>{
    const dialog=ref.current!
    let exit:Animation|undefined
    function handle(){
      const active=items.find(p=>window.history.state?.portfolioPreview===p.slug)
      if(active){
        exit?.cancel()
        dialog.classList.remove('leaving')
        if(!dialog.open){
          const origin=document.activeElement
          returnTo.current=origin instanceof HTMLElement && origin!==document.body
            ?origin:document.getElementById('projects')
        }
        const source=window.history.state?.origin
        setSource(source)
        const index=source==='projects'?selection?.indexOf(active)??-1:-1
        const next=selection&&index>=0?selection[(index+1)%selection.length]:undefined
        setItem(next?{...active,next:{slug:next.slug,name:next.name,icon:next.icon}}:active)
      }else if(dialog.open&&!dialog.classList.contains('leaving')){
        dialog.classList.add('leaving')
        exit=dialog.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(9px) scale(.994)'}],
          {duration:175,easing:'ease-out',fill:'forwards'})
        exit.onfinish=()=>{
          dialog.close()
          exit?.cancel()
          setItem(undefined)
          const origin=returnTo.current
          const target=origin?.isConnected&&origin.getClientRects().length?origin:document.getElementById('projects')
          target?.focus({preventScroll:true})
        }
      }
    }
    window.addEventListener('portfolio:preview',handle)
    window.addEventListener('popstate',handle)
    handle()
    return ()=>{
      window.removeEventListener('portfolio:preview',handle)
      window.removeEventListener('popstate',handle)
      exit?.cancel()
      if(dialog.open)dialog.close()
    }
  },[items,selection])
  useEffect(()=>{
    setCopied('idle')
    if(!item||!ref.current)return
    const dialog=ref.current
    if(!dialog.open)dialog.showModal()
    dialog.scrollTop=0
    dismiss.current?.focus({preventScroll:true})
  },[item])
  useEffect(()=>{
    if(copied==='idle')return
    const timer=setTimeout(()=>setCopied('idle'),2800)
    return ()=>clearTimeout(timer)
  },[copied])
  useEffect(()=>{
    if(!item)return
    const title=document.title
    document.title=item.name+' · Mina Tamer'
    return ()=>{document.title=title}
  },[item])
  async function copyLink(){
    if(!item?.website)return
    try {await navigator.clipboard.writeText(item.website);setCopied('ok')}
    catch {setCopied('manual')}
  }
  function close(){
    if(ref.current?.classList.contains('leaving'))return
    if(window.history.state?.portfolioPreview)window.history.back()
    else {
      window.history.replaceState({},'','/')
      window.dispatchEvent(new Event('portfolio:preview'))
      document.getElementById('projects')?.scrollIntoView({behavior:'instant'})
    }
  }
  return <dialog className="project-dialog" ref={ref} aria-labelledby="case-title"
    onCancel={e=>{if(e.target===e.currentTarget){e.preventDefault();close()}}}
    onClick={e=>{if(e.target===e.currentTarget)close()}}>
    {item&&<div className="dialog-inner">
      <div className="dialog-bar">
        {item.website&&<button className="copy-project liquid" onClick={copyLink} aria-live="polite">{copied==='ok'?<Check size={16}/>:<Link2 size={16}/>}{copied==='ok'?'Link copied':copied==='manual'?item.website:'Copy website link'}</button>}
        <button ref={dismiss} className="icon" aria-label="Close project" onClick={close}><X/></button>
      </div>
      <Case item={item} key={item.slug} close={close}
        backLabel={source==='intro'?'Back to introduction':source==='repositories'?'Repositories':selection?'Back to results':'All projects'} advance={slug=>{
        const next=items.find(p=>p.slug===slug)
        if(next)openProject(next.slug,'next')
      }}/>
    </div>}
  </dialog>
}
