'use client'
import {useRef,useState} from 'react'
import {ArrowUpRight,Search,X,ChevronDown,ChevronRight,BookMarked,GitCommitHorizontal} from 'lucide-react'

import {openProject} from './ProjectDialog'
import {useRepos,SyncNote} from './GitHubData'
const pushed=new Intl.DateTimeFormat('en-GB',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'})
const clean=(str:string)=>str.toLowerCase().trim().replace(/[-_\s]+/g,' ')
type Product={slug:string,icon:string|null,summary:string}
const colors:Record<string,string>={
  TypeScript:'#4388c7',JavaScript:'#ead55a',Python:'#5496ca',Java:'#bf7649','C++':'#db6b91','C#':'#5dad60',
  C:'#969696',CSS:'#9269bf',PHP:'#858ebe',Haskell:'#9276b7',Prolog:'#ba584c',VHDL:'#adadb0',EJS:'#cba047'
}
export default function RepositoryList({products}:{products:Product[]}){
  const state=useRepos()
  const repos=state.data
  const languages=[...new Set(repos.flatMap(r=>r.language?[r.language]:[]))].sort()
  const [search,setSearch]=useState('')
  const [language,setLanguage]=useState('')
  const input=useRef<HTMLInputElement>(null)
  const active=languages.includes(language)?language:''
  const matches=repos.filter(r=>(!active||r.language===active)&&clean(r.name+' '+(r.language||'')).includes(clean(search)))
  const [expanded,expand]=useState(false)
  const compact=!clean(search)&&!active&&!expanded
  const visible=matches.slice().sort((a,b)=>(b.pushedAt||'').localeCompare(a.pushedAt||'')).slice(0,compact?5:undefined)
  function toggle(){
    if(expanded)document.getElementById('repositories')?.scrollIntoView({behavior:'smooth'})
    expand(!expanded)
  }
  function clear(){setSearch('');setLanguage('');input.current?.focus()}
  return <section className="archive" id="repositories" aria-labelledby="repositories-title">
    <h3 id="repositories-title" className="count-heading">Repositories <span className="count">{repos.length}</span></h3>
    <div className="filters">
      <div className="search-box"><Search size={19}/><input ref={input} value={search} onChange={e=>setSearch(e.target.value)} aria-label="Search repositories" placeholder="Search by name or language"/>
        {(search||active)&&<button className="icon" aria-label="Reset all filters" onClick={clear}><X/></button>}
      </div>
      <label className="language"><select aria-label="Filter by primary language" value={active} onChange={e=>setLanguage(e.target.value)}><option value="">All languages</option>
        {languages.map(lang=><option key={lang}>{lang}</option>)}
      </select><ChevronDown size={16}/></label>
    </div>
    <div className="result-count"><span role="status" title={state.checkedAt&&'GitHub last checked '+state.checkedAt}>{visible.length} of {repos.length} public repositories</span><SyncNote state={state} what="repos"/></div>
    {!matches.length && <div className="empty"><h4>No matching repositories</h4><p>Try another name or language.</p>
      <button className="button secondary liquid" onClick={clear}>Clear search</button></div>}
    <ul className="repos">{visible.map(r=>{
      const product=products.find(item=>item.slug===r.project)
      return <li key={r.name}>
        <a className="repo-source" href={r.source} aria-label={r.name+' on GitHub'} target="_blank" rel="noreferrer">
          {product?.icon?<img className="repo-icon" src={product.icon} width="40" height="40" alt=""/>:
            <span className="repo-icon"><BookMarked size={19}/></span>}
          <span className="repo-id"><strong>{r.name}<ArrowUpRight size={15}/></strong>
            {product&&<span>{product.summary}</span>}
          </span>
        </a>
        <div className="repo-meta">
          {r.language&&<span><i aria-hidden="true" style={{backgroundColor:colors[r.language]}}/>{r.language}</span>}
          {r.pushedAt&&<time dateTime={r.pushedAt} title={'Pushed '+pushed.format(new Date(r.pushedAt))}>
            <GitCommitHorizontal size={16}/><span className="push-label">Pushed </span>{pushed.format(new Date(r.pushedAt))}
          </time>}
        </div>
        {product&&<button className="repo-preview liquid" aria-haspopup="dialog" aria-label={'View project '+r.name} onClick={e=>{
          e.currentTarget.focus({preventScroll:true})
          openProject(product.slug)
        }}><span>View project</span><ChevronRight size={15}/></button>}
      </li>
    })}</ul>
    {!clean(search)&&!active&&matches.length>5&&<button className="button secondary liquid reveal-repos" onClick={toggle} aria-expanded={expanded}>
      {expanded?'Show fewer':'Show all '+repos.length+' repositories'}<ChevronDown size={17}/>
    </button>}
  </section>
}
