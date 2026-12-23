'use client'
import {useEffect} from 'react'

// One passive pointer handler covers dynamic dialogs and filtered results too.
// No timers, layout polling, React updates or idle animation.
export default function LiquidLight(){
  useEffect(()=>{
    let active:HTMLElement|null=null
    let frame=0,x=0,y=0
    function clear(){
      cancelAnimationFrame(frame)
      frame=0
      active?.classList.remove('lit')
      active=null
    }
    function light(){
      frame=0
      if(!active)return
      const box=active.getBoundingClientRect()
      active.style.setProperty('--light-x',Math.round(x-box.x)+'px')
      active.style.setProperty('--light-y',Math.round(y-box.y)+'px')
      active.classList.add('lit')
    }
    function move(e:PointerEvent){
      if(e.pointerType==='touch')return
      const next=e.target instanceof Element?e.target.closest<HTMLElement>('.liquid'):null
      if(next!==active){clear();active=next}
      if(!next)return
      x=e.clientX
      y=e.clientY
      if(!frame)frame=requestAnimationFrame(light)
    }
    document.addEventListener('pointermove',move,{passive:true})
    document.addEventListener('pointerleave',clear)
    document.addEventListener('scroll',clear,true)
    window.addEventListener('blur',clear)
    return ()=>{
      document.removeEventListener('pointermove',move)
      document.removeEventListener('pointerleave',clear)
      document.removeEventListener('scroll',clear,true)
      window.removeEventListener('blur',clear)
      clear()
    }
  },[])
  return null
}
