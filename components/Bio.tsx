'use client'
import {useCallback, useState} from 'react'
import {useSwipe} from './useSwipe'
import {AudioLines, Boxes, Bot, BriefcaseBusiness, Cloud, Monitor, PanelsTopLeft, Puzzle, Server, Smartphone} from 'lucide-react'

const setup = [
  {label:'Web', icon:Monitor, tools:'React · Next.js · TypeScript'},
  {label:'Mobile', icon:Smartphone, tools:'Flutter · React Native'},
  {label:'Backend', icon:Server, tools:'Python · FastAPI · Node.js · PostgreSQL'},
  {label:'AI & media', icon:AudioLines, tools:'OpenAI · Gemini · ElevenLabs · FFmpeg'},
  {label:'Cloud', icon:Cloud, tools:'Docker · Google Cloud Run'}
]

const topics = [
  {
    name: 'Team fit',
    icon: Puzzle,
    headline: 'I can step in at any stage.',
    answer: <>
      <p>I’m comfortable starting from scratch or joining a team halfway through a build. I’ve worked as a full-time engineer for Upwork clients across multiple projects, covering development and QA.</p>
      <p>If a bug is spotted, I can reproduce it, fix the cause and write a test to catch it next time.</p>
    </>
  },
  {
    name: 'Services',
    icon: BriefcaseBusiness,
    headline: 'What I build',
    answer: <>
      <p>I build SaaS platforms, online stores and mobile apps, from the screens customers use to the APIs, databases and payment systems behind them.</p>
      <p>I also build AI tools that extract figures from PDFs, search internal documents, update CRM records and turn long videos into short clips.</p>
    </>
  },
  {
    name: 'Process',
    icon: PanelsTopLeft,
    headline: 'I prototype early to save time.',
    answer: <>
      <p>I start with the most important task a user needs to complete and build a working prototype as soon as possible. Early feedback lets us change direction while it’s still quick and inexpensive.</p>
      <p>I suggest simpler ways to get the same result and test the full workflow myself before release.</p>
    </>
  },
  {
    name: 'AI use',
    icon: Bot,
    headline: 'How AI fits into my work',
    answer: <>
      <p>Codex and Claude Code have been part of my daily work since 2025. I make the design and architecture decisions, review the changes and test what ships.</p>
      <p>I use AI to compare approaches, draft repetitive code and suggest edge cases. I check those suggestions against the product requirements and take responsibility for the result.</p>
    </>
  },
  {
    name: 'Stack',
    icon: Boxes,
    headline: 'My usual setup',
    answer: <dl className="setup">{setup.map(({label,icon:Icon,tools})=>
      <div key={label}>
        <dt><Icon aria-hidden/>{label}</dt>
        <dd>{tools}</dd>
      </div>
    )}</dl>
  }
]

function TopicArt({index}: {index: number}) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'unavailable'>('loading')
  const Fallback = topics[index].icon
  // Cached artwork may finish before hydration attaches the load handler.
  const checkSheet = useCallback((image: HTMLImageElement | null) => {
    if (image?.complete) setStatus(image.naturalWidth ? 'ready' : 'unavailable')
  }, [])
  return <div className="topic-art" aria-hidden="true" data-state={status}>
    {status !== 'ready' && <Fallback strokeWidth={1.6}/>}
    <img ref={checkSheet} alt="" src="/pixel/about-tools.png" width="1536" height="1024" loading="lazy" decoding="async"
      style={{left:-(index%3)*100+'%', top:-Math.floor(index/3)*100+'%'}}
      onLoad={()=>setStatus('ready')} onError={()=>setStatus('unavailable')}/>
  </div>
}

export default function Bio() {
  const [index, select] = useState(0)
  const total = topics.length
  const step = (offset: number) => select(current=>(current+offset+total)%total)
  const swipe = useSwipe(step)
  return <section id="about" className="topic-reader" aria-labelledby="about-title">
    <div className="topic-head">
      <h2 id="about-title">About me</h2>
      <div className="topic-topics" role="group" aria-label="Choose a topic">
        {topics.map((topic,i)=><button className="plain" key={topic.name} onClick={()=>select(i)} aria-pressed={index===i}>{topic.name}</button>)}
      </div>
      <div className="topic-pager">
        <small>{String(index+1).padStart(2,'0')} / {String(total).padStart(2,'0')}</small>
        {[-1,1].map(offset=><button className="plain" key={offset} aria-label={offset===1?'Next topic':'Previous topic'} onClick={()=>step(offset)}>
          <svg viewBox="0 0 20 16" fill="currentColor" aria-hidden="true" shapeRendering="crispEdges">
            <path d="M10 0h2v2h2v2h2v2h3v4h-3v2h-2v2h-2v2h-2v-4h2v-2H1V6h11V4h-2z"/>
          </svg>
        </button>)}
      </div>
    </div>
    <div className="topic-body" {...swipe}>
      <TopicArt index={index}/>
      <div className="topic-copy" aria-live="polite" aria-atomic="true">
        {topics.map((topic,i)=><div key={topic.name} aria-hidden={index!==i}>
          <h3>{topic.headline}</h3>
          {topic.answer}
        </div>)}
      </div>
    </div>
  </section>
}
