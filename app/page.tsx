import Image from 'next/image'
import {ReposProvider} from '@/components/GitHubData'
import ScrollMotion from '@/components/ScrollMotion'
import Experience from '@/components/Experience'
import RepositoryList from '@/components/RepositoryList'
import {ArrowUpRight,Github} from 'lucide-react'
import {Location,Social,UpworkMark} from '@/components/Chrome'
import Collection from '@/components/Collection'
import Calendar from '@/components/Calendar'
import {pictures} from '@/content/pictures'
import {cases} from '@/content/cases'
import UpworkStats from '@/components/UpworkStats'
import {profile} from '@/content/site'

export const metadata={alternates:{canonical:'/'}}

export default function Home(){
  return <ReposProvider>
    <Collection items={cases}>
      <div className="profile-block">
        <div className="identity">
          <Image unoptimized className="portrait" src={pictures['media/mina.jpg']} alt="Mina Tamer" priority/>
          <div><h1 id="identity"><span>Mina</span> <span>Tamer</span></h1><p className="role">Full-stack software engineer</p><Location/></div>
        </div>
        <Social/>
      </div>
    </Collection>
    <section className="github" id="github" aria-labelledby="github-title">
      <div className="section-row">
        <h2 id="github-title"><Github aria-hidden="true"/>GitHub</h2>
        <a className="inline-link liquid" href={profile.github} target="_blank" rel="noreferrer"
          aria-label="GitHub profile @minatamer">@minatamer <ArrowUpRight size={17}/></a>
      </div>
      <Calendar/>
      <RepositoryList products={cases.map(({slug,icon,summary})=>({slug,icon,summary}))}/>
    </section>
    <section id="upwork" aria-labelledby="client-title" className="upwork">
      <div className="section-row">
        <h2 id="client-title"><UpworkMark/>Work on Upwork</h2>
        <a className="inline-link liquid" href={profile.upwork} target="_blank" rel="noreferrer">Upwork profile <ArrowUpRight size={17}/></a>
      </div>
      <p>Since October 2025, I’ve worked with international clients on SaaS products, mobile apps and e-commerce sites, from the first demo through deployment and handoff.</p>
      <UpworkStats/>
      <div className="work-foot"><span>4 completed · 1 in progress</span><span className="as-of">December 2026</span></div>
    </section>
    <Experience/>
    <ScrollMotion/>
  </ReposProvider>
}
