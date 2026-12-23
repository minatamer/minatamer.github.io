'use client'

import {useEffect} from 'react'

// Stage only content BELOW the viewport. A visible item can never be rewound.
const groups=[
  '.collection>.section-row','.project','.github>.section-row','.activity','.archive>.count-heading','.repos li',
  '.upwork>.section-row','.numbers','.career>.section-row','.timeline li',
  '.education>h2','.studies','.capabilities>h2','.skill-groups','.languages','.end-layout'
].join(',')

export default function ScrollMotion(){
  useEffect(()=>{
    if(!('IntersectionObserver' in window))return
    // Include the document above the viewport so a fast jump consumes skipped
    // entrances too. They must not start on the way back up.
    const past=document.documentElement.scrollHeight
    const observer=new IntersectionObserver(entries=>{
      for(const {target,isIntersecting,boundingClientRect,rootBounds} of entries){
        const element=target as HTMLElement
        if(!isIntersecting&&boundingClientRect.top>(rootBounds?.bottom??window.innerHeight)){
          element.dataset.reveal='ready'
          continue
        }
        observer.unobserve(element)
        // Leave initially visible content and restored scroll positions alone.
        if(element.dataset.reveal==='ready')element.dataset.reveal='shown'
      }
    },{rootMargin:past+'px 0px 20px 0px'})
    document.querySelectorAll(groups).forEach(node=>observer.observe(node))

    // Filtering and expanding the list can insert or move individual rows.
    const list=document.querySelector('.repos')
    const changes=new MutationObserver(records=>{
      for(const record of records){
        for(const row of record.removedNodes)if(row instanceof HTMLLIElement)observer.unobserve(row)
        for(const row of record.addedNodes){
          if(row instanceof HTMLLIElement && row.dataset.reveal!=='shown')observer.observe(row)
        }
      }
    })
    if(list)changes.observe(list,{childList:true})
    return ()=>{
      observer.disconnect()
      changes.disconnect()
      document.querySelectorAll<HTMLElement>('[data-reveal]').forEach(el=>delete el.dataset.reveal)
    }
  },[])
  return null
}
