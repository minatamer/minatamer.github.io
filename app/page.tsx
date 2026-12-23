import Nameplate from '@/components/Nameplate'
import {Social, Logo, Arrow, Dock, outbound} from '@/components/Press'
import Workstation from '@/components/Workstation'
import Print from '@/components/Print'
import Calendar from '@/components/Calendar'
import Bio from '@/components/Bio'
import {PublicCode} from '@/components/PublicCode'
import Experience from '@/components/Experience'
import UpworkStats from '@/components/UpworkStats'
import {profile} from '@/content/site'
import {stacks} from '@/content/order'
import projects from '@/content/projects.json'
import './startup.css'

export const metadata={alternates:{canonical:'/'}}
export default function Home(){
  return <>
    <section className="hero"><div className="bio">
      <Nameplate/><p className="role">Full-stack software engineer</p>
      <div className="location"><svg aria-hidden viewBox="0 0 14 18" fill="currentColor" shapeRendering="crispEdges">
        <path fillRule="evenodd" d="M4 0h6v2h2v2h2v6h-2v2h-2v2H9v2H8v2H6v-2H5v-2H4v-2H2v-2H0V4h2V2h2zM5 4v1H4v4h1v1h4V9h1V5H9V4z"/>
      </svg>Cairo, Egypt</div><Social/>
    </div><Workstation/></section>
    <Bio/>
    <section id="work" className="section" aria-labelledby="work-title">
      <div className="title worktitle"><h2 id="work-title">Projects</h2><small>({String(projects.length).padStart(2,'0')})</small></div>
      <div className="grid">{projects.map((p,i)=><a key={p.slug} className="case animate" id={p.slug} href={'/work/'+p.slug+'/'}>
        <Print index={i}/><div className="tag"><h3>{p.name} <Arrow/></h3><p>{p.summary}</p>
          <small>{stacks[p.slug].map((tool,n)=><span key={tool}>{n>0&&<i> · </i>}{tool}</span>)}</small>
        </div>
      </a>)}</div>
    </section>
    <section id="upwork" className="section">
      <div className="title"><h2><Logo name="Upwork"/> Work on Upwork</h2>
        <a className="ext" aria-label="Upwork profile" href={profile.upwork} {...outbound}><span><span className="profile-owner">Upwork </span>profile</span><Arrow/></a></div>
      <p className="lead">Since October 2025, I’ve worked with international clients on SaaS products, mobile apps and e-commerce sites, from the first demo through deployment and handoff.</p>
      <UpworkStats/>
    </section>
    <Experience/>
    <section id="github" className="section"><div className="title"><h2><Logo name="GitHub"/> GitHub</h2>
      <a className="ext" href={profile.github} {...outbound}>@minatamer <Arrow/></a></div>
      <div className="code-grid"><a className="animate" href={profile.github} {...outbound} aria-label="Mina on GitHub"><Print index={7}/></a><Calendar/></div>
      <PublicCode/>
    </section>
    <Dock/>
  </>
}
