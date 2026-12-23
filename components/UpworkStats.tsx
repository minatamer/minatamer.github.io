'use client'

import {useEffect,useRef,useState} from 'react'
import {facts} from '@/content/site'

const number = new Intl.NumberFormat('en-US')
type Stat = (typeof facts)[number]

function Metric({label,amount,suffix,unit}:Stat){
  const cell=useRef<HTMLDivElement>(null)
  // The static export and accessible name always carry the confirmed value.
  const [shown,setShown]=useState<number>(amount)
  useEffect(()=>{
    const node=cell.current
    if(!node||!('IntersectionObserver' in window))return
    // Prepare the counter before scroll can expose a final-value flash.
    if(node.getBoundingClientRect().top>=window.innerHeight)setShown(0)
    else return
    let frame=0
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return
      observer.disconnect()
      const start=performance.now()
      const step=(now:number)=>{
        const t=Math.min(1,Math.max(0,(now-start)/1000))
        const progress=amount<=5 ? t : 1-(1-t)**3
        setShown(t===1 ? amount : Math.floor(amount*progress))
        if(t<1)frame=requestAnimationFrame(step)
      }
      step(start)
    })
    observer.observe(node)
    return ()=>{observer.disconnect();cancelAnimationFrame(frame)}
  },[amount])
  const final=number.format(amount)+suffix+(unit?' '+unit:'')
  return <div ref={cell}>
    <dt>{label}</dt>
    <dd aria-label={final}>
      <span aria-hidden="true">{number.format(shown)}{suffix===' figures'&&shown===1?' figure':suffix}
        {unit&&<> <span className="currency">{unit}</span></>}
      </span>
    </dd>
  </div>
}

export default function UpworkStats(){
  return <dl className="numbers liquid">{facts.map(stat=><Metric key={stat.label} {...stat}/>)}</dl>
}
