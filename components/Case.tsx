'use client'
import {ArrowRight,ArrowUpRight,Github,Check, LayoutGrid} from 'lucide-react'
import type {CaseStudy} from '@/content/cases'
import Gallery from './Gallery'

type Props={item:CaseStudy,backLabel:string,close:()=>void,advance:(slug:string)=>void}
function Brand({item}:{item:CaseStudy['next']}){
  return item.icon ? <img className="project-symbol" alt="" src={item.icon} width="44" height="44"/> :
    <span className="project-symbol" aria-hidden="true">{item.name[0]}</span>
}
export default function Case({item:p,backLabel,close,advance}:Props){
  const next=p.next
  const description=p.description.split(/ (?=I built (?:and deployed|the )|Built end to end)/)
  return <article className="case">
    <div className="case-header">
      <div className="case-title"><Brand item={p}/><div><h2 id="case-title">{p.name}</h2><p>{p.title}</p></div></div>
      <div className="actions">
        {p.website && <a href={p.website} className="button primary liquid" target="_blank" rel="noreferrer" title={new URL(p.website).hostname}>Visit website <ArrowUpRight/></a>}
        {p.source && <a href={p.source} className="button secondary liquid" target="_blank" rel="noreferrer"><Github/>View code</a>}
      </div>
    </div>
    <Gallery frames={p.frames} name={p.name}>
      <aside className="case-notes">
        <section><h2>My role</h2><p className="my-role">{p.role}</p></section>
        <section><h2>Project description</h2>{description.map(s=><p key={s}>{s}</p>)}</section>
        <section><h2>Skills</h2><ul className="skills">{p.skills.map(s=><li key={s}>{s}</li>)}</ul></section>
        <section><h2>Deliverables</h2><ul className="deliverables">{p.deliverables.map(d=><li key={d}><Check size={16}/>{d}</li>)}</ul></section>
      </aside>
    </Gallery>
    <div className="case-next">
      <button className="back liquid" onClick={close}><LayoutGrid size={16}/>{backLabel}</button>
      {next.slug!==p.slug&&<button className="next-product liquid" onClick={()=>advance(next.slug)}>
        <Brand item={next}/>
        <span><small>Next project</small><strong>{next.name}</strong></span>
        <ArrowRight size={20}/>
      </button>}
    </div>
  </article>
}
