import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowRight, LayoutGrid } from 'lucide-react'
import { cases } from '@/content/cases'
import ProjectBuild from '@/components/ProjectBuild'
import { Arrow, outbound, WorkLink } from '@/components/Press'
import { CodeLink } from '@/components/PublicCode'
import Print from '@/components/Print'
import ProjectSkills from '@/components/ProjectSkills'
import Screens from '@/components/Screens'

export const dynamicParams=false
export function generateStaticParams(){return cases.map(p=>({slug:p.slug}))}
type Props={params:Promise<{slug:string}>}
export async function generateMetadata({params}:Props){
  const {slug}=await params
  const p=cases.find(item=>item.slug===slug)
  if(!p)return {}
  return {title:p.name,description:p.summary,alternates:{canonical:'/work/'+slug+'/'},openGraph:{images:[p.frames[0].photo.src]}}
}
const labels=['Overview','Interview plan','Interview','Evidence map','Review notes']
export default async function Project({params}:Props){
  const {slug}=await params
  const i=cases.findIndex(p=>p.slug===slug)
  if(i<0)notFound()
  const p=cases[i]
  // Group complete sentences for narrower reading widths without splitting Next.js.
  const sentences=p.description.split(/(?<=\.) (?=[A-Z])/)
  const first=sentences.slice(0,2).join(' ')
  const rest=sentences.slice(2).join(' ')
  const frames=p.frames.flatMap(({photo,caption,alt,label},n)=>{
    // Skip the tall report scrolls. Only remove the captured browser gutter from the other frames.
    if(photo.height>photo.width)return []
    const gutter=({1265:15,1366:11,1425:15,1436:5,1440:5} as Record<number,number>)[photo.width]??0
    return [{caption,alt,label:label||labels[n],src:photo.src,width:photo.width,height:photo.height,gutter}]
  })
  function neighbor(direction:number){
    const at=(i+direction+cases.length)%cases.length
    const other=cases[at]
    return <a className="adjacent animate" href={'/work/'+other.slug+'/'}>
      <Print index={at}/><div><small>{direction===1?'Next project':'Previous project'}</small>
      <b>{direction===-1&&<ArrowLeft/>}{other.name}{direction===1&&<ArrowRight/>}</b></div>
    </a>
  }
  return <article className="study">
    <div className="back"><WorkLink target={slug}><ArrowLeft/>All work</WorkLink>
      <small>Project {String(i+1).padStart(2,'0')} / {String(cases.length).padStart(2,'0')}</small></div>
    <div className="intro-case"><div><h1>{p.name}<span>.</span></h1><p>{p.summary}</p>
      <div className="actions"><a className="visit ext" href={p.website} {...outbound}>Visit website <Arrow/></a>
      <CodeLink slug={p.slug}/></div></div>
      <Print index={i}/>
    </div>
    <div className="details"><Screens key={slug} frames={frames} name={p.name}/>
      <div className="story"><h2>My role</h2><p className="position">{p.role}</p>
        <p className="project-description">{first}{rest&&<> <span>{rest}</span></>}</p>
        <ProjectBuild slug={p.slug} deliverables={p.deliverables}/>
        <ProjectSkills skills={p.skills}/>
      </div>
    </div>
    <nav aria-label="Browse projects" className="more">{neighbor(-1)}
      <WorkLink><LayoutGrid/>All work</WorkLink>{neighbor(1)}
    </nav>
  </article>
}
