'use client'

import {useRef, type PointerEvent, type MouseEvent} from 'react'

// The browser owns vertical scrolling and pinch gestures. Accept one deliberate
// horizontal stroke, and suppress only the click synthesized by that stroke.
export function useSwipe(step:(offset:number)=>void, enabled=true){
  const start=useRef<{id:number,x:number,y:number}|null>(null)
  const swiped=useRef(false)
  return {
    onPointerDown(e:PointerEvent<HTMLElement>){
      swiped.current=false
      start.current=null
      if(!enabled||!e.isPrimary||e.button!==0)return
      const target=e.target as Element
      if(target.closest('a,button,input,select'))return
      start.current={id:e.pointerId,x:e.clientX,y:e.clientY}
      target.setPointerCapture(e.pointerId)
    },
    onPointerCancel(){start.current=null},
    onPointerUp(e:PointerEvent<HTMLElement>){
      const at=start.current
      start.current=null
      if(!enabled||!at||e.pointerId!==at.id)return
      const dx=e.clientX-at.x,dy=e.clientY-at.y
      if(Math.abs(dx)<36||Math.abs(dx)<1.55*Math.abs(dy))return
      swiped.current=true
      step(dx<0?1:-1)
    },
    onClickCapture(e:MouseEvent<HTMLElement>){
      if(swiped.current&&e.detail){e.preventDefault();e.stopPropagation()}
      swiped.current=false
    }
  }
}
