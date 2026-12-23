'use client'

import {useEffect,useRef,useState} from 'react'
import {Download,FileText,Minus,Plus,RotateCw,X} from 'lucide-react'
import {renderCv} from '@/lib/renderCv'

const pdf='/Mina-Tamer-CV.pdf'
const widths=[65,80,100,125,150,175,200,250,300]
const fit=widths.indexOf(100)

export default function CvPreview(){
  const opener=useRef<HTMLButtonElement>(null)
  const dialog=useRef<HTMLDialogElement>(null)
  const surface=useRef<HTMLDivElement>(null)
  const page=useRef<HTMLDivElement>(null)
  const [visible,setVisible]=useState(false)
  const [zoom,setZoom]=useState(fit)
  const [status,setStatus]=useState<'loading'|'ready'|'error'>('loading')

  function retry(){
    // The retry button disappears as soon as loading resumes.
    surface.current!.focus({preventScroll:true})
    setStatus('loading')
  }

  // Retain the finished sheet for instant reopening. Cancel unfinished work on close.
  useEffect(()=>{
    if(!visible||status!=='loading')return
    const controller=new AbortController()
    const timer=window.setTimeout(()=>{controller.abort();setStatus('error')},20000)
    renderCv(pdf,page.current!,controller.signal).then(()=>{
      if(!controller.signal.aborted)setStatus('ready')
    }).catch(()=>{
      if(!controller.signal.aborted)setStatus('error')
    }).finally(()=>clearTimeout(timer))
    return ()=>{clearTimeout(timer);controller.abort()}
  },[visible,status])

  useEffect(()=>{
    const sheet=page.current
    if(!visible||!sheet||status!=='ready')return
    const observer=new ResizeObserver(([entry])=>{
      const width=Number(sheet.dataset.pageWidth)
      sheet.style.setProperty('--total-scale-factor',String(entry.contentRect.width/width))
    })
    observer.observe(sheet)
    return ()=>observer.disconnect()
  },[visible,status])

  function origin(panel:HTMLDialogElement){
    const button=opener.current!
    const icon=button.querySelector('svg')!.getBoundingClientRect()
    const from=icon.width?icon:button.getBoundingClientRect()
    const to=panel.getBoundingClientRect()
    panel.style.setProperty('--origin-x',(from.x+from.width/2-to.x-to.width/2)+'px')
    panel.style.setProperty('--origin-y',(from.y+from.height/2-to.y-to.height/2)+'px')
  }

  function open(){
    const panel=dialog.current!
    if(panel.open)return
    panel.showModal()
    surface.current!.scrollTo(0,0)
    surface.current!.focus({preventScroll:true})
    origin(panel)
    panel.classList.add('unfold')
    setVisible(true)
  }
  function close(){
    const panel=dialog.current!
    if(!panel.open||panel.classList.contains('leaving'))return
    panel.classList.remove('unfold')
    origin(panel)
    panel.classList.add('leaving')
    const exit=panel.animate([
      {transform:'none',opacity:1},
      {transform:'translate(var(--origin-x),var(--origin-y)) rotate(-5deg) scale(.055)',opacity:0}
    ],{duration:260,easing:'cubic-bezier(.55,.05,.7,.45)'})
    exit.onfinish=()=>{
      panel.close()
      panel.classList.remove('leaving')
      setVisible(false)
      setZoom(fit)
      opener.current?.focus({preventScroll:true})
    }
  }
  function magnify(index:number){
    if(index===zoom)return
    const area=surface.current!
    // Keep the passage in view when zooming halfway down the page.
    const ratio=widths[index]/widths[zoom]
    const middle=area.clientHeight/2
    const left=area.scrollLeft
    const top=area.scrollTop
    setZoom(index)
    requestAnimationFrame(()=>{
      area.scrollTop=top===0?0:(top+middle)*ratio-middle
      area.scrollLeft=left===0?0:(left+area.clientWidth/2)*ratio-area.clientWidth/2
    })
  }

  const ready=status==='ready'
  return <>
    <button className="button secondary liquid view-cv" ref={opener} aria-haspopup="dialog" aria-controls="cv-preview" onClick={open}>
      <svg aria-hidden viewBox="0 0 20 22" fill="currentColor" shapeRendering="crispEdges">
        <path fillRule="evenodd" d="M2 0h11v2h2v2h2v2h2v16H2zM4 2v18h13V8h-6V2zm9 2v2h2V4z"/>
        <path d="M6 10h9v2H6zm0 4h7v2H6z"/>
      </svg>View PDF
    </button>
    <dialog id="cv-preview" ref={dialog} className="cv-reader" aria-labelledby="cv-title"
      onCancel={e=>{e.preventDefault();close()}}
      onClick={e=>{if(e.target===e.currentTarget)close()}}>
      <div className="cv-toolbar">
        <h2 id="cv-title"><FileText size={19}/><span>Mina Tamer · </span>CV</h2>
        <div className="cv-zoom" role="group" aria-label="PDF zoom">
          <button aria-label="Zoom out" disabled={!ready||zoom===0} onClick={()=>magnify(zoom-1)}><Minus size={16}/></button>
          <button aria-label="Fit to width" disabled={!ready} title="Fit to width" onClick={()=>magnify(fit)}>
            {zoom===fit?'Fit':widths[zoom]+'%'}
          </button>
          <button aria-label="Zoom in" disabled={!ready||zoom===widths.length-1} onClick={()=>magnify(zoom+1)}><Plus size={16}/></button>
        </div>
        <a className="button primary liquid" href={pdf} download="Mina-Tamer-CV.pdf" aria-label="Download CV (PDF)"><Download/><span>Download<span> PDF</span></span></a>
        <button className="icon" aria-label="Close CV" onClick={close}><X/></button>
      </div>
      <div className="cv-surface" ref={surface} role="region" aria-label="CV document" tabIndex={0}>
        {status==='error' ? <div className="cv-failure" role="alert">
          <FileText size={32}/><h3>Couldn’t open the preview</h3>
          <p>Try again or download the original PDF above.</p>
          <button className="button secondary liquid" onClick={retry}><RotateCw/>Try again</button>
        </div> : <div className="cv-paper" style={{width:widths[zoom]+'%'}}>
          <div ref={page} className="cv-document" data-ready={ready} aria-busy={!ready}/>
          {!ready&&<div className="cv-placeholder" role="status">
            <strong>Mina Tamer</strong><span>Opening CV…</span><i/><i/><i/>
          </div>}
        </div>}
      </div>
    </dialog>
  </>
}
