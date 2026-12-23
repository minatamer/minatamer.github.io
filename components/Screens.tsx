'use client'
import {useState,useRef,useEffect,type CSSProperties} from 'react'
import {ArrowLeft,ArrowRight,Expand,X,ZoomIn,ZoomOut} from 'lucide-react'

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
  const begin=useRef<number[]|null>(null),last=useRef(-1000)
  const current=frames[index],count=frames.length
  const key=(f:Frame)=>f.src+'?frame='+(attempts[f.src]||0)
  const status=phases[key(current)]||'loading'
  const ratio=(current.width-current.gutter)/current.height
  const peek=preview&&preview.index!==index?frames[preview.index]:null
  function previewKey(button:HTMLButtonElement,n:number){
    setPreview({index:n,center:button.offsetLeft+button.offsetWidth/2})
  }
  function go(n:number){
    const next=(n+count)%count
    select(next);setZoom(false)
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
      if(e.shiftKey||e.metaKey||e.ctrlKey||e.altKey||zoom)return
      if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
        e.preventDefault();go(index+(e.key==='ArrowLeft'?-1:1))
      }
    }
    window.addEventListener('keydown',navigate)
    return ()=>window.removeEventListener('keydown',navigate)
  },[index,zoom,count])
  useEffect(()=>{
    if(stage.current){
      stage.current.scrollLeft=zoom?(stage.current.scrollWidth-stage.current.clientWidth)/2:0
      stage.current.scrollTop=0
    }
  },[zoom])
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
      onTouchStart={e=>{const t=e.touches[0];begin.current=e.touches.length===1?[t.clientX,t.clientY]:null}}
      onTouchCancel={()=>{begin.current=null}}
      onTouchEnd={e=>{
        if(!begin.current||zoom||count<2)return
        const t=e.changedTouches[0],x=t.clientX-begin.current[0],y=t.clientY-begin.current[1]
        if(Math.abs(x)>35&&Math.abs(x)>1.6*Math.abs(y)){last.current=performance.now();go(index+(x<0?1:-1))}
        begin.current=null
      }}>
      <div className="photo" key={key(current)} onClick={()=>{
        if(status!=='loaded'||performance.now()-last.current<400)return
        if(large)setZoom(!zoom)
        else {panel.current?.showModal();show(true)}
      }}>{image(current)}</div>
      {status==='loading'&&<div className="pending" role="status"><span className="fill"/>Opening {current.label}</div>}
      {status==='error'&&<div className="error" role="alert"><h3>Screenshot unavailable</h3><button onClick={retry}>Try again</button></div>}
    </div>
  }
  function controls(){
    return <><div className="control-line"><b className="label">{current.label}</b>
      {count>1&&<div className="gallery-controls">
        <button onClick={()=>go(index-1)} aria-label="Previous screenshot"><ArrowLeft/></button>
        <small>{pad(index+1)} / {pad(count)}</small>
        <button onClick={()=>go(index+1)} aria-label="Next screenshot"><ArrowRight/></button>
      </div>}</div>
      <p className="caption" aria-live="polite">{current.caption}</p></>
  }
  return <div className="gallery" role="region" aria-label="Project screenshots" tabIndex={-1} ref={gallery}>
    <div className="tray">{display(false)}{status==='loaded'&&
      <button aria-label="Enlarge screenshot" className="expand" onClick={()=>{panel.current?.showModal();show(true)}}><Expand size={20}/></button>}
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
    <dialog tabIndex={-1} className="viewer-dialog" aria-label="Full screenshot gallery" ref={panel}
      onClose={()=>{setZoom(false);show(false);(gallery.current?.querySelector<HTMLButtonElement>('.expand')||gallery.current)?.focus({preventScroll:true})}}>
      <div className="viewer"><div className="control-line"><strong>{name}</strong>
        <button className="zoom" disabled={status!=='loaded'} aria-label={zoom?'Fit image':'Zoom in'} onClick={()=>setZoom(!zoom)}>{zoom?<ZoomOut/>:<ZoomIn/>}</button>
        <button className="plain" aria-label="Close gallery" autoFocus onClick={()=>panel.current?.close()}><X/></button></div>
        <div className="fit">{open&&display(true)}</div>{controls()}
      </div>
    </dialog>
  </div>
}
