'use client'
import {useState,useRef,useEffect,useLayoutEffect,type CSSProperties} from 'react'
import {ArrowLeft,ArrowRight,Expand,Grid2X2,X,ZoomIn,ZoomOut} from 'lucide-react'
import {useSwipe} from './useSwipe'

type Frame={src:string,width:number,height:number,alt:string,label:string,caption:string,gutter:number}
const pad=(i:number)=>String(i).padStart(2,'0')
type Phase='loading'|'loaded'|'error'

export default function Screens({frames,name}:{frames:Frame[],name:string}){
  const [index,select]=useState(0)
  const [zoom,setZoom]=useState(false)
  const [attempts,change]=useState<Record<string,number>>({})
  const [phases,set]=useState<Record<string,Phase>>({})
  const [open,show]=useState(false)
  const [preview,setPreview]=useState<{index:number,center:number}|null>(null)
  const panel=useRef<HTMLDialogElement>(null),gallery=useRef<HTMLDivElement>(null)
  const keys=useRef<HTMLDivElement>(null),stage=useRef<HTMLDivElement>(null)
  const sheet=useRef<HTMLDialogElement>(null)
  const [browsing,browse]=useState(false)
  const focal=useRef({x:.5,y:.5})
  const pan=useRef<{x:number,y:number,left:number,top:number,moved:boolean}|null>(null)
  const current=frames[index],count=frames.length
  const key=(f:Frame)=>f.src+'?frame='+(attempts[f.src]||0)
  const status=phases[key(current)]||'loading'
  const ratio=(current.width-current.gutter)/current.height
  const peek=preview&&preview.index!==index?frames[preview.index]:null
  const swipe=useSwipe(delta=>go(index+delta),!zoom&&count>1)
  function enlarge(x=.5,y=.5){
    focal.current={x,y}
    if(!panel.current?.open){
      panel.current?.showModal()
      show(true)
      // A landscape screenshot already fills the phone's available width.
      // In portrait, open enlarged at the part the visitor touched.
      setZoom(matchMedia('(max-width:700px) and (orientation:portrait)').matches)
    }else setZoom(!zoom)
  }
  function previewKey(button:HTMLButtonElement,n:number){
    setPreview({index:n,center:button.offsetLeft+button.offsetWidth/2})
  }
  function go(n:number){
    const next=(n+count)%count
    // Keep the chosen magnification, but start each new screenshot centered.
    focal.current={x:.5,y:.5}
    select(next)
    if(keys.current?.contains(document.activeElement)){
      keys.current.querySelectorAll('button')[next]?.focus({preventScroll:true})
    }
    setPreview(null)
  }
  function retry(){
    const target=panel.current?.open?panel.current:gallery.current
    target?.focus({preventScroll:true})
    change(a=>({...a,[current.src]:(a[current.src]||0)+1}))
  }
  useEffect(()=>{
    const navigate=(e:KeyboardEvent)=>{
      if(e.key==='Escape')setPreview(null)
      if(e.shiftKey||e.metaKey||e.ctrlKey||e.altKey||zoom||sheet.current?.open)return
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();go(index+(e.key==='ArrowLeft'?-1:1))
      }
    }
    window.addEventListener('keydown',navigate)
    return ()=>window.removeEventListener('keydown',navigate)
  },[index,zoom,count])
  useLayoutEffect(()=>{
    if(stage.current){
      const el=stage.current
      el.scrollLeft=zoom?el.scrollWidth*focal.current.x-el.clientWidth/2:0
      el.scrollTop=zoom?el.scrollHeight*focal.current.y-el.clientHeight/2:0
    }
  },[zoom,open,index])
  function image(f:Frame,mini=false){
    const src=key(f)
    const state=phases[src]||'loading'
    const mark=(value:Phase)=>set(old=>old[src]===value?old:{...old,[src]:value})
    return <img key={src} src={src} alt={mini?'':f.alt} draggable={false}
      width={f.width} height={f.height}
      style={{width:(100*f.width/(f.width-f.gutter))+'%',opacity:state==='loaded'?1:0}}
      onLoad={()=>mark('loaded')} onError={()=>mark('error')}
      ref={node=>{if(node?.complete&&state==='loading')mark(node.naturalWidth?'loaded':'error')}}/>
  }
  function display(large:boolean){
    return <div className={'stage'+(large&&zoom?' large':'')} ref={large?stage:undefined}
      style={{'--ratio':ratio,aspectRatio:ratio} as CSSProperties} aria-busy={status==='loading'}
      {...swipe}>
      <div className="photo" key={key(current)}
        onPointerDown={e=>{
          pan.current=null
          const el=stage.current
          // Touch uses the native scroll container, including momentum and pinch.
          if(!large||!zoom||!el||e.button!==0||e.pointerType!=='mouse')return
          e.currentTarget.setPointerCapture(e.pointerId)
          pan.current={x:e.clientX,y:e.clientY,left:el.scrollLeft,top:el.scrollTop,moved:false}
        }}
        onPointerMove={e=>{
          const from=pan.current,el=stage.current
          if(!from||!el||!e.currentTarget.hasPointerCapture(e.pointerId))return
          const dx=from.x-e.clientX,dy=from.y-e.clientY
          if(Math.abs(dx)+Math.abs(dy)>4)from.moved=true
          el.scrollLeft=from.left+dx
          el.scrollTop=from.top+dy
        }}
        onClick={e=>{
        if(pan.current?.moved){pan.current=null;return}
        if(status!=='loaded')return
        const box=e.currentTarget.getBoundingClientRect()
        enlarge((e.clientX-box.left)/box.width,(e.clientY-box.top)/box.height)
      }}>{image(current)}</div>
      {status==='loading'&&<div className="pending" role="status"><span className="fill"/>Opening {current.label}</div>}
      {status==='error'&&<div className="error" role="alert"><h3>Screenshot unavailable</h3><button onClick={retry}>Try again</button></div>}
    </div>
  }
  function controls(large=false){
    return <><div className="control-line"><b className="label">{current.label}</b>
      {count>1&&<div className="gallery-controls">
        <button onClick={()=>go(index-1)} aria-label="Previous screenshot"><ArrowLeft/></button>
        <small>{pad(index+1)} / {pad(count)}</small>
        {!large&&<>
          <button className="browse-frames" aria-haspopup="dialog" aria-label={`Browse all ${count} screenshots, current ${index+1}`}
            onClick={()=>{browse(true);sheet.current?.showModal()}}>
            <Grid2X2 size={19}/>{pad(index+1)} / {pad(count)}
          </button>
          <button className="open-frame" disabled={status!=='loaded'} aria-label="Enlarge screenshot" onClick={()=>enlarge()}><Expand size={20}/></button>
        </>}
        <button onClick={()=>go(index+1)} aria-label="Next screenshot"><ArrowRight/></button>
      </div>}</div>
      <p className="caption" aria-live="polite">{current.caption}</p></>
  }
  return <div className="gallery" role="region" aria-label="Project screenshots" tabIndex={-1} ref={gallery}>
    <div className="tray">{display(false)}{status==='loaded'&&
      <button aria-label="Enlarge screenshot" className="expand" onClick={()=>enlarge()}><Expand size={20}/></button>}
    </div>
    {controls()}
    {count>1&&<div className="frame-selector">
      <div className="frame-keys" ref={keys} role="group" aria-label="Choose a screenshot"
        style={{'--count':count,'--half':Math.ceil(count/2)} as CSSProperties}>
        {frames.map((f,n)=>
          <button key={f.src} aria-pressed={index===n} aria-label={'Show '+f.label+' · '+pad(n+1)}
            onPointerEnter={e=>{if(e.pointerType==='mouse')previewKey(e.currentTarget,n)}}
            onPointerLeave={()=>setPreview(null)}
            onFocus={e=>{if(e.currentTarget.matches(':focus-visible'))previewKey(e.currentTarget,n)}}
            onBlur={()=>setPreview(null)}
            onClick={()=>{
              go(n)
              if(phases[key(f)]==='error')change(a=>({...a,[f.src]:(a[f.src]||0)+1}))
            }}>
            <span>{pad(n+1)}</span>
          </button>)}
        {preview&&peek&&<div className="frame-preview" key={peek.src} aria-hidden="true"
          style={{'--center':preview.center+'px'} as CSSProperties}>
          <div style={{aspectRatio:(peek.width-peek.gutter)/peek.height}}>
            {image(peek,true)}
            {phases[key(peek)]==='error'?<span>Press {pad(preview.index+1)} to retry</span>:phases[key(peek)]!=='loaded'&&<span className="fill"/>}
          </div>
          {peek.label}
        </div>}
      </div>
    </div>}
    <dialog className="frame-sheet" aria-label={name+' screenshots'} ref={sheet} onClose={()=>browse(false)}>
      <div className="sheet-head"><strong>{name}</strong>
        <button className="plain" aria-label="Close screenshots" onClick={()=>sheet.current?.close()}><X/></button>
      </div>
      {browsing&&<div className="sheet-grid">{frames.map((frame,n)=>
        <button key={frame.src} aria-pressed={n===index} onClick={()=>{
          sheet.current?.close()
          go(n)
        }}>
          <span className="sheet-photo" style={{aspectRatio:(frame.width-frame.gutter)/frame.height}}>
            {image(frame,true)}
            {phases[key(frame)]==='error'?<span>No preview</span>:phases[key(frame)]!=='loaded'&&<span className="fill"/>}
          </span>
          <span><small>{pad(n+1)}</small> {frame.label}</span>
        </button>
      )}</div>}
    </dialog>
    <dialog tabIndex={-1} className="viewer-dialog" aria-label="Full screenshot gallery" ref={panel}
      onClose={()=>{
        setZoom(false);show(false)
        const trigger=gallery.current?.querySelector<HTMLButtonElement>('.open-frame')
        const fallback=gallery.current?.querySelector<HTMLButtonElement>('.expand')
        ;(trigger?.offsetWidth&&!trigger.disabled?trigger:fallback||gallery.current)?.focus({preventScroll:true})
      }}>
      <div className="viewer"><div className="control-line"><strong>{name}</strong>
        <button className="zoom" disabled={status!=='loaded'} aria-label={zoom?'Fit image':'Zoom in'} onClick={()=>enlarge()}>{zoom?<ZoomOut/>:<ZoomIn/>}</button>
        <button className="plain" aria-label="Close gallery" autoFocus onClick={()=>panel.current?.close()}><X/></button></div>
        <div className="fit">{open&&display(true)}</div>{controls(true)}
      </div>
    </dialog>
  </div>
}
