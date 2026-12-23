'use client'
import {useEffect,useMemo,useRef,useState,type ReactNode} from 'react'
import {flushSync} from 'react-dom'
import ProjectDialog,{openProject} from './ProjectDialog'
import {ArrowRight,Box,BrainCircuit,CircleArrowDown,LayoutGrid,List,PanelsTopLeft} from 'lucide-react'
import {goToSection} from './Chrome'
import Media from './Media'
import ProjectDeck from './ProjectDeck'
import Bio from './Bio'
import type {CaseStudy} from '@/content/cases'
const specialties=[
  {name:'AI integrations',icon:BrainCircuit,detail:'Booking, voice & PDF extraction',projects:['choreograph','retrosum','screenpilot']},
  {name:'Web platforms',icon:PanelsTopLeft,detail:'Storefronts & site builders',projects:['bagged','retailor']},
  {name:'Interactive tools',icon:Box,detail:'3D planning & video editing',projects:['roomedy','clipbuilder']}
]
type Specialty=typeof specialties[number]

export default function Collection({items,children}:{items:CaseStudy[],children:ReactNode}){
  const [focus,setFocus]=useState<Specialty|null>(null)
  const visible=useMemo(()=>focus?items.filter(item=>focus.projects.includes(item.slug)):items,[items,focus])
  function explore(choice:Specialty|null){
    flushSync(()=>setFocus(choice))
    goToSection('projects')
  }
  const [list,setList]=useState(false)
  const [switched,setSwitched]=useState(false)
  const collection=useRef<HTMLDivElement>(null)
  useEffect(()=>{
    try{
      setList(sessionStorage.getItem('mina-view')==='list')
    }catch{}
  },[])
  function view(mode:boolean){
    if(mode===list)return
    // Move only the covers. The header and all links stay interactive.
    const cards=Array.from(collection.current?.querySelectorAll<HTMLElement>('.cover')??[])
    const before=cards.map(card=>card.getBoundingClientRect())
    for(const card of cards)card.getAnimations().forEach(animation=>animation.cancel())
    flushSync(()=>{setSwitched(true);setList(mode)})
    const after=cards.map(card=>card.getBoundingClientRect())
    cards.forEach((card,i)=>{
      const a=before[i], b=after[i]
      if(!b.width||Math.min(a.top,b.top)>window.innerHeight+100)return
      const start='translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+a.width/b.width+')'
      card.animate([{transform:start},{transform:'none'}],{duration:365,easing:'cubic-bezier(.22,.8,.21,1)'})
    })
    collection.current?.querySelectorAll<HTMLElement>('.project-label').forEach(label=>{
      label.animate([{opacity:.22},{opacity:1}],
        {duration:280,easing:'ease-out'})
    })
    try{sessionStorage.setItem('mina-view',mode?'list':'grid')}catch{}
  }
  return <>
  <section className="intro" aria-labelledby="identity">
    <div className="intro-stage">
      <div className="hero-main">
        {children}
        <Bio onExplore={()=>explore(null)}/>
      </div>
      <ProjectDeck items={items}/>
    </div>
    <div className="focus-row" role="group" aria-label="Explore work by specialty">
      {specialties.map(area=><button type="button" key={area.name}
        className="specialty liquid quiet" aria-controls="work-grid" onClick={()=>explore(area)}>
        <area.icon aria-hidden="true" size={23} strokeWidth={1.6}/>
        <span><strong>{area.name}</strong><small>{area.detail}</small></span>
      </button>)}
      <button type="button" className="specialty liquid quiet view-work" aria-controls="work-grid"
        aria-labelledby="all-work-label" aria-describedby="all-work-count" onClick={()=>explore(null)}>
        <CircleArrowDown aria-hidden="true" size={23} strokeWidth={1.6}/>
        <span><strong id="all-work-label">View all work</strong><small id="all-work-count">{items.length} selected projects</small></span>
      </button>
    </div>
  </section>
  <section aria-labelledby="projects" className="collection">
    <div className="section-row">
      <h2 id="projects" tabIndex={-1} className="count-heading">{focus?.name??'Selected projects'} <span className="count">{visible.length}</span></h2>
      <div className="switch" aria-label="Project layout" role="group">
        <button aria-label="Grid view" title="Grid view" aria-pressed={!list} onClick={()=>view(false)}><LayoutGrid/></button>
        <button aria-label="List view" title="List view" aria-pressed={list} onClick={()=>view(true)}><List/></button>
      </div>
    </div>
    <div className="phone-filters" role="group" aria-label="Filter by specialty">
      {specialties.map(area=><button type="button" key={area.name} className="liquid quiet"
        aria-pressed={focus===area} aria-controls="work-grid"
        onClick={()=>explore(focus===area?null:area)}>{area.name}</button>)}
    </div>
    {focus&&<button type="button" className="button secondary liquid reset-work" onClick={()=>explore(null)}>
      Show all {items.length} projects
    </button>}
    <div id="work-grid" ref={collection} className={'projects '+(list?'list':'grid')+(switched?' switched':'')}>
      {visible.map(({slug,name,summary,photo},i)=><article className="project" key={slug}>
        <div className="cover"><Media photo={photo} name={name} alt="" priority={i<3}/></div>
        <div className="project-label">
          <h3 id={'title-'+slug}>{name}</h3>
          <p>{summary}</p>
          <ArrowRight className="go" size={19} aria-hidden="true"/>
        </div>
        <button className="project-open" id={'project-'+slug} aria-labelledby={'title-'+slug} aria-haspopup="dialog"
          onClick={e=>{
            e.currentTarget.focus({preventScroll:true})
            openProject(slug,'projects')
          }}/>
      </article>)}
    </div>
    <ProjectDialog items={items} selection={focus?visible:undefined}/>
  </section>
  </>
}
