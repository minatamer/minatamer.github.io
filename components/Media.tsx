'use client'
import Image, { type StaticImageData } from 'next/image'
import {useState} from 'react'
import {RefreshCw, ImageOff} from 'lucide-react'

type Crop={x:number,y:number,width:number,height:number}
type Props={photo:StaticImageData,alt:string,name:string,priority?:boolean,crop?:Crop}
export default function Media({photo,alt,name,priority,crop}: Props){
  const [state,set]=useState<'pending'|'loaded'|'failed'>('pending')
  const [attempt,retry]=useState(0)
  const frame=crop??photo
  // Crop in source pixels. The same window scales with the slide and the viewer.
  const imageStyle=crop?{
    width:100*photo.width/crop.width+'%', height:100*photo.height/crop.height+'%',
    left:-100*crop.x/crop.width+'%', top:-100*crop.y/crop.height+'%'
  }:undefined
  return <div className={'media '+state} style={{aspectRatio:frame.width+'/'+frame.height}} aria-busy={state==='pending'}>
    {state!=='failed' && <Image unoptimized key={attempt} src={photo.src+(attempt?'?retry='+attempt:'')}
      width={photo.width} height={photo.height} style={imageStyle} alt={alt} loading={priority?'eager':'lazy'}
      fetchPriority={priority?'high':'auto'} onLoad={()=>set('loaded')} onError={()=>set('failed')}/>}
    {state==='pending' && <div className="waiting"><span>{name}</span><i/></div>}
    {state==='failed' && <div className="failed-info"><ImageOff size={21}/><span>Image unavailable</span>
      <button className="liquid" onClick={event=>{
        const owner=event.currentTarget.closest('article.project,.stage,.project-deck,dialog')
        retry(attempt+1)
        set('pending')
        requestAnimationFrame(()=>owner?.querySelector<HTMLElement>('.project-open,.deck-open,button.enlarge,button.zoom')?.focus({preventScroll:true}))
      }} aria-label={'Retry '+name+' image'}><RefreshCw size={14}/>Retry</button></div>}
  </div>
}
