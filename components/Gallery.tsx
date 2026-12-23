'use client'
import {useRef,useState,useLayoutEffect,type KeyboardEvent,type TouchEvent} from 'react'
import {ChevronRight,ChevronLeft,ChevronDown,Expand,X} from 'lucide-react'
import type {CaseStudy} from '@/content/cases'
import Media from './Media'

export default function Gallery({name,frames,children}:{name:string,frames:CaseStudy['frames'],children:React.ReactNode}) {
  const viewer=useRef<HTMLDialogElement>(null)
  const film=useRef<HTMLDivElement>(null)
  const [index,setIndex]=useState(0)
  const [outgoing,setOutgoing]=useState<number|null>(null)
  const [zoom,setZoom]=useState(false)
  const [opened,setOpened]=useState(false)
  const start=useRef<{x:number,y:number}|null>(null)
  const current=frames[index]
  const multiple=frames.length>1
  const long=frames.length>5
  // Keep both neighbors ready for a swipe, plus the departing slide on a jump.
  function nearby(n:number){
    const gap=Math.abs(index-n)
    return !long||gap<=1||gap===frames.length-1||n===outgoing
  }
  // Animate only the outgoing and incoming slides, even on wrap or a long jump.
  function go(target:number,direction=Math.sign(target-index)){
    if(index===target)return
    const slides=Array.from(film.current?.children??[])
    const timing={duration:410,easing:'cubic-bezier(.22,.72,.2,1)'}
    slides.forEach(slide=>slide.getAnimations().forEach(a=>a.cancel()))
    if(!opened){
      slides[index]?.animate([{opacity:1,transform:'none'},{opacity:1,transform:'translateX('+(-100*direction)+'%)'}],timing)
      slides[target]?.animate([{transform:'translateX('+(100*direction)+'%)'},{transform:'none'}],timing)
    }
    setZoom(false)
    if(long)setOutgoing(index)
    setIndex(target)
  }
  function move(n:number){go((index+n+frames.length)%frames.length,n)}
  useLayoutEffect(()=>{
    const area=viewer.current?.querySelector<HTMLElement>('.viewer-image')
    if(!opened||!area||!current)return
    // Skip decorative gutters on zoom. Center the workspace if it fits.
    const scroll=zoom?Math.min(area.scrollWidth*current.zoomInset,(area.scrollWidth-area.clientWidth)/2):0
    area.scrollTo(scroll,0)
  },[opened,current,zoom])
  if(!current)return <div className="reading">{children}</div>
  function keyboard(e:KeyboardEvent){
    if(!multiple||zoom||e.target instanceof HTMLSelectElement)return
    if(e.key==='Home'||e.key==='End'){
      e.preventDefault()
      go(e.key==='Home'?0:frames.length-1)
      return
    }
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault()
      e.stopPropagation()
      move(e.key==='ArrowRight'?1:-1)
    }
  }
  const swipe={
    onTouchStart(e:TouchEvent){start.current=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY}:null},
    onTouchEnd(e:TouchEvent){
      const origin=start.current
      start.current=null
      if(!origin||zoom||!multiple||e.touches.length)return
      const dx=e.changedTouches[0].clientX-origin.x,dy=e.changedTouches[0].clientY-origin.y
      if(Math.abs(dx)>42&&Math.abs(dx)>Math.abs(dy)*1.45)move(dx>0?-1:1)
    }
  }
  const caption=(current.kind==='artwork'?'Overview artwork · ':'')+current.caption
  const count=(index+1)+' / '+frames.length
  const frameSize=current.crop??current.photo
  const imageSize={'--ratio':frameSize.width/frameSize.height,'--full':frameSize.width+'px'} as React.CSSProperties
  return <div className="case-body" style={imageSize}>
    <section aria-label={name+' gallery'} aria-roledescription={multiple?'carousel':undefined} className="carousel" onKeyDown={keyboard}>
      <div className="stage" {...swipe}>
        <div className="film" ref={film}>
          {frames.map((frame,n)=><div className="slide" key={frame.photo.src} inert={index!==n}
            aria-label={'Image '+(n+1)+' of '+frames.length} role="group">
            {nearby(n)&&<Media name={name} alt={frame.alt} photo={frame.photo} crop={frame.crop} priority={n===index}/>}
          </div>)}
        </div>
        <button className="enlarge" aria-label={'Enlarge '+name+' image '+(index+1)} onClick={()=>{setZoom(false);setOpened(true);viewer.current?.showModal()}}><Expand size={17}/></button>
      </div>
      {multiple&&<div className={'carousel-controls'+(long?' long-gallery':'')}>
        <button className="icon previous" onClick={()=>move(-1)} aria-label="Previous image"><ChevronLeft/></button>
        <div className="positions">
          {frames.map((f,n)=><button key={f.photo.src} onClick={()=>go(n)} aria-label={'Show image '+(n+1)}
            title={f.label} aria-description={f.label} aria-pressed={index===n}><span/></button>)}
        </div>
        <span className="frame-count">{count}</span>
        {long&&<label className="frame-picker liquid quiet">
          <span aria-hidden="true" className="picker-count">{count}</span>
          <span aria-hidden="true" className="picker-title">{current.label??'Image'}</span>
          <ChevronDown aria-hidden="true" size={15}/>
          <select aria-label="Choose image" value={index} onChange={e=>go(Number(e.target.value))}>
            {frames.map((f,n)=><option key={f.photo.src} value={n}>{n+1} · {f.label??'Image'}</option>)}
          </select>
        </label>}
        <button className="icon next" onClick={()=>move(1)} aria-label="Next image"><ChevronRight/></button>
      </div>}
      <p className="caption" aria-live="polite" aria-atomic="true"><span key={index}>{caption}</span></p>
    </section>
    {children}
    <dialog className="viewer" aria-label={name+' image viewer'} ref={viewer}
      onClose={()=>{setOpened(false);setZoom(false)}}
      onClick={e=>{if(e.target===e.currentTarget)viewer.current?.close()}}
      onKeyDown={keyboard}>
      <div className="viewer-shell">
        <div className="viewer-top"><strong>{name}</strong><button className="zoom liquid" aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?'Fit to screen':'Zoom in'}</button>
        <button className="icon" aria-label="Close image viewer" onClick={()=>viewer.current?.close()}><X/></button></div>
        <div className={'viewer-image'+(zoom?' zoomed':'')} {...swipe}>
          {opened&&<div className="image-fit">
            <Media key={current.photo.src} photo={current.photo} crop={current.crop} name={name} alt={current.alt} priority/>
          </div>}
        </div>
        <div className="viewer-bottom">
          {multiple&&<button className="icon" aria-label="Previous image" onClick={()=>move(-1)}><ChevronLeft/></button>}
          <p aria-live="polite">{multiple&&<span>{count} · </span>}{caption}</p>
          {multiple&&<button className="icon" aria-label="Next image" onClick={()=>move(1)}><ChevronRight/></button>}
        </div>
      </div>
    </dialog>
  </div>
}
