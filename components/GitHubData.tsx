'use client'

import {createContext,useContext,useEffect,useRef,useState} from 'react'
import {RefreshCw} from 'lucide-react'
import activity from '@/content/github.json'
import { publicProjects } from '@/content/order'
import {loadActivity,loadRepos,verifyRepos,verifyActivity,refreshMs,type Repository,type Activity} from '@/lib/github'

const links=new Map(publicProjects.map(slug=>[slug,slug]))
const feeds={
  calendar:{key:'calendar',initial:activity,validate:verifyActivity,get:loadActivity},
  repos:{key:'repos',initial:[] as Repository[],validate:(data:Repository[])=>verifyRepos(data,links),get:(signal:AbortSignal)=>loadRepos(signal,links)}
}

type Feed<T>={key:string,initial:T,validate:(x:T)=>T,get:(signal:AbortSignal)=>Promise<T>}
type Status='initial'|'checking'|'ready'|'saved'
export type SyncState={status:Status,retry:()=>void,checkedAt?:string}

function useFeed<T>(feed:Feed<T>){
  const [data,setData]=useState<T>(feed.initial)
  const [status,setStatus]=useState<Status>('initial')
  const [checkedAt,setCheckedAt]=useState<string>()
  const retry=useRef<()=>void>(()=>{})
  useEffect(()=>{
    const isRepo=feed.key==='repos'
    const key='mt-public-v1-'+feed.key
    let checked=0
    let active=true
    let request:AbortController|undefined
    let timer:ReturnType<typeof setTimeout>
    let deadline:ReturnType<typeof setTimeout>
    function schedule(delay:number){
      clearTimeout(timer)
      timer=setTimeout(check,delay)
    }
    async function check(force=false){
      if(!active||request||document.visibilityState==='hidden')return
      if(!force && Date.now()-checked<refreshMs){schedule(refreshMs-(Date.now()-checked));return}
      request=new AbortController()
      setStatus('checking')
      deadline=setTimeout(()=>request?.abort(),12000)
      try{
        const next=await feed.get(request.signal)
        if(!active)return
        checked=Date.now()
        setCheckedAt(new Date(checked).toLocaleString())
        setData(next)
        setStatus('ready')
        if(!isRepo)try{localStorage.setItem(key,JSON.stringify({checked,data:next}))}catch{}
        schedule(refreshMs)
      }catch{
        if(active){if(isRepo)setData(feed.initial);setStatus('saved');schedule(5*60_000)}
      }finally{clearTimeout(deadline);request=undefined}
    }
    if(!isRepo)try{
      const cached=JSON.parse(localStorage.getItem(key)||'null')
      if(cached&&Number.isSafeInteger(cached.checked)&&cached.checked<=Date.now()){
        const valid=feed.validate(cached.data)
        setData(valid)
        checked=cached.checked
        setCheckedAt(new Date(checked).toLocaleString())
        setStatus('ready')
      }
    }catch{}
    const resume=()=>void check()
    const again=()=>void check(true)
    retry.current=again
    resume()
    window.addEventListener('online',again)
    window.addEventListener('focus',resume)
    document.addEventListener('visibilitychange',resume)
    return ()=>{
      active=false
      clearTimeout(timer);clearTimeout(deadline);request?.abort()
      window.removeEventListener('online',again)
      window.removeEventListener('focus',resume)
      document.removeEventListener('visibilitychange',resume)
    }
  },[feed])
  return {data,status,checkedAt,retry:()=>retry.current()}
}
export const useActivity=()=>useFeed<Activity>(feeds.calendar)
const ReposContext=createContext<(SyncState & {data:Repository[]})|null>(null)
export function ReposProvider({children}:{children:React.ReactNode}){
  const feed=useFeed<Repository[]>(feeds.repos)
  return <ReposContext.Provider value={feed}>{children}</ReposContext.Provider>
}
export function useRepos(){
  const value=useContext(ReposContext)
  if(!value)throw Error('Missing repository data provider')
  return value
}
export function SyncNote({state,what}:{state:SyncState,what:string}){
  if(state.status==='checking')return <span className="sync-progress" role="status" aria-label={'Updating '+what}/>
  if(state.status!=='saved')return null
  return <button className="sync-saved liquid" onClick={e=>{
    const section=e.currentTarget.closest('section')
    section?.querySelector<HTMLElement>('.cells, .search-box input')?.focus({preventScroll:true})
    state.retry()
  }} title={'Showing saved '+what+'. Try again.'} aria-label={'Retry updating '+what}>
    Saved {what} <RefreshCw size={13}/>
  </button>
}
