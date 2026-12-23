'use client'
import { useState } from 'react'
import { Plus, RefreshCw } from 'lucide-react'
import { useRepos } from './GitHubData'
import { Arrow, outbound } from './Press'

export function CodeLink({slug,thesis=false}:{slug?:string,thesis?:boolean}){
  const {data,status,retry}=useRepos()
  const repo=data.find(r=>thesis?r.name.startsWith('Navigation-App'):r.project===slug)
  if(status==='ready')return repo?<a className="ext" href={repo.source} {...outbound}>View code <Arrow/></a>:null
  if(thesis)return null
  if(status==='saved')return <button className="plain retry-code" onClick={retry}><RefreshCw size={16}/>Retry code link</button>
  return <span className="lookup" role="status">Checking code link</span>
}

export function PublicCode(){
  const {data,status,retry}=useRepos()
  const [q,filter]=useState('')
  const [language,choose]=useState('')
  const languages=Array.from(new Set(data.flatMap(r=>r.language?[r.language]:[]))).sort()
  const visible=data.filter(r=>(!language||language===r.language)&&(r.name+' '+(r.language||'')).toLowerCase().includes(q.trim().toLowerCase()))
  return <details id="repos"><summary>Repositories {status==='ready'&&<small>({data.length})</small>}<Plus className="glyph"/></summary>
    {status==='saved'?<div className="feed-error"><p>GitHub couldn’t confirm which repositories are public.</p><button onClick={retry}>Try again</button></div>
     :status!=='ready'?<div className="checking" role="status"><span className="fill"/>Checking public repositories</div>
     :<>
       <div className="search">
         <input aria-label="Search repositories" type="search" value={q} onChange={e=>filter(e.target.value)} placeholder="Search by name or language"/>
         <select aria-label="Filter by primary language" value={language} onChange={e=>choose(e.target.value)}>
           <option value="">All languages</option>{languages.map(l=><option key={l}>{l}</option>)}
         </select>
       </div>
       {!visible.length&&<p>No matches. <button className="plain" onClick={()=>{filter('');choose('')}}>Clear search</button></p>}
       {visible.map(r=><div className="repository" key={r.source}>
         <a {...outbound} href={r.source}><b>{r.name}</b> <Arrow/></a><small>{r.language}</small>
         {r.project&&<a href={'/work/'+r.project+'/'}>Project →</a>}
       </div>)}
     </>}
  </details>
}
