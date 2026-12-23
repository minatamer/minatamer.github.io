'use client'
import {useRef,useState} from 'react'
import {flushSync} from 'react-dom'
import {ArrowUpRight,Blocks,CircleArrowDown,CirclePlus,GitBranch,Layers,Sparkles,Users,X} from 'lucide-react'
import {pictures} from '@/content/pictures'
import Image from 'next/image'

const topics=[
  {name:'What I bring',short:'Team fit',icon:Users,title:'What I bring to a team',answer:
    <div className="team-letter">
      <p>If I join your team, you can hand me a feature that’s halfway there and count on me to see it through to release.</p>
      <p>Take a booking. A customer sees “Confirmed” on their phone. My next question is, “What does the receptionist see?” In Choreograph, I connected bookings made by the AI assistant to the same calendar the staff use. Both sides see the same appointment.</p>
      <p>I’ve worked on both development and QA, so I’m used to following a problem from the screen through the API and back. I’ll show you working demos along the way, speak up if I see a simpler solution, and test the whole flow myself before I hand it over.</p>
      <p className="signoff">Mina</p>
    </div>},
  {name:'What I build',short:'Services',icon:Blocks,answer:
  <>
    <p>I build SaaS products, e-commerce platforms and web apps with AI integrations. I’ve worked as a full-time engineer for Upwork clients across multiple projects, covering development and QA. I also pick up existing codebases to fix issues, finish features and get them ready to launch.</p>
    <p>Some of the things I can help with</p>
    <ul>
      <li>SaaS, e-commerce and dashboards, including backend APIs, databases and payments</li>
      <li>AI assistants, RAG, tool calling, CRM integrations and booking workflows</li>
      <li>Document extraction, voice and video processing, and interactive 2D/3D web apps</li>
    </ul>
  </>},
  {name:'How I work',short:'Process',icon:GitBranch,answer:<p>I like understanding the bigger picture of what you’re building and suggesting improvements when I see them. I care about how the product works and how it feels to use, and I personally test the complete user flows.</p>},
  {name:'How I use AI',short:'AI use',icon:Sparkles,answer:
    <div className="ai-note">
      <p>I’ve used Codex and Claude Code since their early releases in 2025. They’re part of my daily work, and I’m excited about how much more I can explore with them.</p>
      <p>When I pick up an unfamiliar codebase, for example, I can ask an agent to trace a request through the app while I walk through the same feature as a user. That helps me get up to speed quickly and spot edge cases worth testing.</p>
      <p>I make the design and engineering decisions, from how a screen should feel to the architecture and structure of the code. I review changes, run tests and try the feature myself. I’m responsible for the quality of what ships.</p>
    </div>},
  {name:'My stack',short:'Stack',icon:Layers,answer:<p>I mainly work with React/Next.js, TypeScript, Node.js, Python/FastAPI and Google Cloud, alongside OpenAI, Gemini and ElevenLabs for AI features. I also work with Flutter for mobile apps.</p>}
]

export default function Bio({onExplore}:{onExplore:()=>void}){
  const [expanded,setExpanded]=useState(false)
  const [active,setActive]=useState(0)
  const panel=useRef<HTMLDialogElement>(null)
  const opener=useRef<HTMLButtonElement>(null)
  const tabs=useRef<(HTMLButtonElement|null)[]>([])
  function open(index:number,button:HTMLButtonElement){
    if(!panel.current)return
    opener.current=button
    flushSync(()=>setActive(index))
    panel.current.showModal()
    panel.current.scrollTop=0
    // The reader scrolls its two columns independently on a short laptop.
    for(const column of panel.current.querySelectorAll('.bio-tabs, .bio-topic'))column.scrollTop=0
  }
  function close(){
    const dialog=panel.current
    if(!dialog?.open||dialog.classList.contains('leaving'))return
    dialog.classList.add('leaving')
    const exit=dialog.animate([{opacity:1,transform:'none'},{opacity:0,transform:'translateY(10px) scale(.99)'}],{duration:180,easing:'ease-out'})
    exit.onfinish=()=>{
      dialog.close()
      dialog.classList.remove('leaving')
      const button=opener.current
      const target=button?.offsetWidth?button:
        Array.from(dialog.parentElement?.querySelectorAll<HTMLButtonElement>('.about-reader,.about-switch')??[])
          .find(control=>control.offsetWidth)
      target?.focus({preventScroll:true})
    }
  }
  function navigate(event:React.KeyboardEvent<HTMLButtonElement>,i:number){
    const last=topics.length-1
    let next:number
    switch(event.key){
      case 'ArrowDown':next=i===last?0:i+1;break
      case 'ArrowUp':next=i===0?last:i-1;break
      case 'Home':next=0;break
      case 'End':next=last;break
      default:return
    }
    event.preventDefault()
    setActive(next)
    tabs.current[next]?.focus()
  }
  const current=topics[active]
  return <div className="intro-copy">
    <p>AI features for SaaS and <span className="commerce">e-commerce</span> products are built with Next.js and Python. <span className="client-history">Development and QA have been handled full-time for Upwork clients across multiple projects.</span></p>
    <button type="button" className="button liquid secondary about-reader" aria-haspopup="dialog"
      aria-controls="bio-panel" onClick={e=>open(0,e.currentTarget)}>
      More about me <ArrowUpRight size={17} aria-hidden="true"/>
    </button>
    <div className="phone-actions">
      <button type="button" className="button liquid quiet view-work" aria-controls="work-grid" onClick={onExplore}>
        <CircleArrowDown aria-hidden="true"/>View all work
      </button>
      <button type="button" className="button liquid quiet about-switch" aria-expanded={expanded}
        aria-controls="about-mina" onClick={()=>setExpanded(open=>!open)}>
        <CirclePlus aria-hidden="true"/>About me
      </button>
    </div>
    <div id="about-mina" className="bio-choices" aria-label="About Mina" role="group"
      onTransitionEnd={event=>{
        const row=event.currentTarget
        if(expanded&&event.target===row&&event.propertyName==='max-height'&&row.getBoundingClientRect().bottom>window.innerHeight)
          row.scrollIntoView({block:'nearest',behavior:'smooth'})
      }}>
      {topics.map(({name,title,short,icon:Icon},i)=><button className="button liquid topic" key={name}
        aria-haspopup="dialog" aria-controls="bio-panel" onClick={e=>open(i,e.currentTarget)}>
        <span className="topic-short"><Icon aria-hidden="true"/>{short}<span className="topic-context"> · {title??name}</span></span>
      </button>)}
    </div>
    <dialog ref={panel} id="bio-panel" className="bio-panel" aria-labelledby="bio-title"
      onCancel={e=>{e.preventDefault();close()}}
      onClick={e=>{if(e.target===e.currentTarget)close()}}>
      <div className="bio-inside">
        <div className="dialog-bar">
          <Image unoptimized alt="" width={40} height={40} src={pictures['media/mina.jpg']}/>
          <h2 id="bio-title"><span>About me</span><span>{current.title??current.name}</span></h2>
          <button aria-label="Close profile" className="icon" onClick={close}><X/></button>
        </div>
        <div className="bio-body">
          <div role="tablist" aria-label="Profile topics" aria-orientation="vertical" className="bio-tabs">
            {topics.map(({name,short,icon:Icon},i)=>
              <button key={name} ref={node=>{tabs.current[i]=node}} type="button" role="tab"
                id={'bio-tab-'+i} aria-controls={'answer-'+i} aria-selected={active===i} tabIndex={active===i?0:-1}
                onClick={()=>setActive(i)} onKeyDown={e=>navigate(e,i)}>
                <Icon aria-hidden="true" size={18}/>{short}
              </button>)}
          </div>
          {topics.map(({name,title,answer},i)=>
            <div key={name} className="bio-topic" id={'answer-'+i} role="tabpanel"
              aria-labelledby={'answer-title-'+i} tabIndex={0} hidden={active!==i}>
              <h3 id={'answer-title-'+i}>{title??name}</h3>
              {answer}
            </div>)}
        </div>
      </div>
    </dialog>
  </div>
}
