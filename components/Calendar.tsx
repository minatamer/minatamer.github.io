'use client'
import {useState,useSyncExternalStore} from 'react'
import {ArrowLeft,ArrowRight} from 'lucide-react'
import {useActivity,SyncNote} from './GitHubData'
import {calendarWindow} from '@/lib/calendar-window'

const phone='(max-width: 600px)', tablet='(max-width: 1024px)'
function watchSize(update:()=>void){
  const queries=[matchMedia(phone),matchMedia(tablet)]
  queries.forEach(q=>q.addEventListener('change',update))
  return ()=>queries.forEach(q=>q.removeEventListener('change',update))
}
function pageCount(){
  return matchMedia(phone).matches?4:matchMedia(tablet).matches?2:1
}

export default function Calendar(){
  const calendar=useActivity()
  const activity=calendar.data
  const date=(n:number)=>new Date(Date.parse(activity.start)+n*86400000)
  const offset=date(0).getUTCDay()
  const last=activity.counts.length-1
  const size=useSyncExternalStore(watchSize,pageCount,()=>1)
  const [selected,select]=useState<number|null>(null)
  const [cursor,setIndex]=useState<number|null>(null)
  const index=Math.min(cursor??last,last)
  const {firstWeek,weeks,start,end}=calendarWindow(activity.counts.length,offset,index,size)
  const turn=(target:number)=>{
    select(null)
    setIndex(target)
  }
  const short=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'short',day:'numeric',year:'numeric'})
  const formatMonth=new Intl.DateTimeFormat('en-US',{timeZone:'UTC',month:'short'})
  const range=short.format(date(0))+' – '+short.format(date(activity.counts.length-1))
  const months=Array.from({length:weeks},(_,week)=>{
    const first=date((firstWeek+week)*7-offset)
    return {week,label:first.getUTCDate()<=7 && week<weeks-2?formatMonth.format(first):''}
  }).filter(m=>m.label)
  const active=activity.counts.filter(Boolean).length
  const details=(n:number)=>short.format(date(n))+' · '+activity.counts[n]+(activity.counts[n]===1?' contribution':' contributions')
  // Node and browsers can insert different spaces around the date separator.
  // Only format a compact interval once a paged layout has been selected.
  const period=size===1?range:short.formatRange(date(start),date(end))
  return <section className="activity" aria-label="GitHub activity">
    <div className="activity-top">
      <h3 className="activity-total" title={calendar.checkedAt&&'Calendar last checked '+calendar.checkedAt}>{activity.total.toLocaleString('en-US')} contributions</h3>
      <span>{active} active days</span>
    </div>
    <div className="sync-slot"><SyncNote state={calendar} what="calendar"/></div>
    <div className="calendar-nav">
      <button aria-label="Earlier contributions" disabled={start===0} onClick={()=>turn(start-1)}><ArrowLeft aria-hidden/></button>
      <span aria-live="polite">{period}</span>
      <button aria-label="Later contributions" disabled={end===last} onClick={()=>turn(end+1)}><ArrowRight aria-hidden/></button>
    </div>
    <div className="heatmap" style={{'--weeks':weeks} as React.CSSProperties}>
      <div className="months" aria-hidden="true">{months.map(m=><span key={m.week} style={{gridColumn:m.week+1}}>{m.label}</span>)}</div>
      <div className="weekdays" aria-hidden="true"><span>Mon</span><span>Wed</span><span>Fri</span></div>
      <div className="cells" role="slider" aria-label="Contributions by date. Use the arrow keys to explore." aria-valuemin={0} aria-valuemax={activity.counts.length-1}
        aria-valuenow={Math.min(selected??index,activity.counts.length-1)} aria-valuetext={details(Math.min(selected??index,activity.counts.length-1))} tabIndex={0}
        onBlur={()=>select(null)} onFocus={()=>select(index)}
        onPointerMove={e=>{
          if(e.pointerType!=='touch')return
          const rect=e.currentTarget.getBoundingClientRect()
          const col=Math.min(weeks-1,Math.max(0,Math.floor((e.clientX-rect.left)/rect.width*weeks)))
          const row=Math.min(6,Math.max(0,Math.floor((e.clientY-rect.top)/rect.height*7)))
          const n=Math.min(end,Math.max(start,(firstWeek+col)*7+row-offset))
          select(n);setIndex(n)
        }}
        onPointerLeave={e=>{if(e.pointerType==='mouse')select(e.currentTarget.matches(':focus-visible')?index:null)}}
        onKeyDown={e=>{
          const changes:Record<string,number>={ArrowRight:index+7,ArrowLeft:index-7,ArrowUp:index-1,ArrowDown:index+1,Home:0,End:activity.counts.length-1}
          if(e.key in changes){
            e.preventDefault()
            const n=Math.min(activity.counts.length-1,Math.max(0,changes[e.key]))
            select(n);setIndex(n)
          }
        }}>
        {activity.levels.slice(start,end+1).map((l,i)=>{
          const n=start+i
          return <span key={n} aria-hidden="true" className={'level l'+l+(selected===n?' highlighted':'')}
            style={i===0?{gridRowStart:1+(start+offset)%7}:undefined} onPointerEnter={()=>select(n)} onClick={()=>{select(n);setIndex(n)}} />
        })}
      </div>
    </div>
    <div className="activity-info">
      <span>{selected===null?range:details(Math.min(selected,activity.counts.length-1))}</span>
      <span className="key" aria-hidden="true">Less {[0,1,2,3,4].map(i=><i key={i} className={'level l'+i}/>)} More</span>
    </div>
  </section>
}
