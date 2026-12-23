'use client'

import {useEffect,useRef,useState} from 'react'
import type {CaseStudy} from '@/content/cases'
import {openProject} from './ProjectDialog'
import Media from './Media'

const interval=3000
const positions=['front','right','left']

export default function ProjectDeck({items}:{items:CaseStudy[]}){
  const deck=useRef<HTMLDivElement>(null)
  const [index,select]=useState(0)
  const [visible,setVisible]=useState(false)
  useEffect(()=>{
    const node=deck.current
    if(!node)return
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.intersectionRatio>=.5),{threshold:.5})
    observer.observe(node)
    return ()=>observer.disconnect()
  },[])
  useEffect(()=>{
    if(!visible||items.length<2)return
    const hover=window.matchMedia('(any-hover: hover)')
    const timer=window.setInterval(()=>{
      // Closing a modal can uncover the card beneath a stationary pointer
      // without firing pointerenter. Check the visible state before each move.
      const node=deck.current
      if(!node||document.hidden||document.querySelector('dialog[open]'))return
      if(hover.matches&&node.matches(':hover'))return
      if(node.querySelector(':focus-visible, :active, .front .media.pending, .right .media.pending'))return
      select(i=>(i+1)%items.length)
    },interval)
    return ()=>window.clearInterval(timer)
  },[visible,items.length])

  const project=items[index]
  if(!project)return null
  return <div className="project-deck" ref={deck}>
    <div className="deck-stack">
      {items.map((item,i)=>{
        const distance=(i-index+items.length)%items.length
        const slot=positions[distance]??(distance===items.length-1?'leaving':null)
        if(!slot)return null
        return <div className={'deck-card '+slot} key={item.slug} inert={distance!==0}>
          <Media photo={item.photo} name={item.name} alt=""/>
        </div>
      })}
      <button className="deck-open" type="button" aria-haspopup="dialog"
        aria-label={'Open '+project.name+' project'} onClick={e=>{
          e.currentTarget.focus({preventScroll:true})
          openProject(project.slug,'intro')
        }}/>
    </div>
  </div>
}
