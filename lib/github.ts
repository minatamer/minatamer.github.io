// Keep the public responses small and reconstruct every outbound link locally.
export type Repository = {name:string,language:string|null,source:string,project:string|null,pushedAt?:string}
export type Activity = {start:string,end:string,total:number,counts:number[],levels:number[]}
export const refreshMs = 15 * 60_000
const api='https://api.github.com/users/minatamer/repos'
const calendar='https://github-contributions-api.jogruber.de/v4/minatamer?y=last'
const options = {credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'} as const

async function get(url:string,signal:AbortSignal) {
  const r=await fetch(url,{...options,signal})
  if(!r.ok) throw Error('GitHub data unavailable ('+r.status+')')
  return r.json()
}

export function verifyActivity(data:Activity){
  const {counts,levels,start,end}=data
  const valid=Array.isArray(counts)&&Array.isArray(levels)&&counts.length===levels.length&&
    counts.length>=360&&counts.length<=371&&/^\d{4}-\d{2}-\d{2}$/.test(start)&&
    /^\d{4}-\d{2}-\d{2}$/.test(end)&&Date.parse(end)-Date.parse(start)===(counts.length-1)*86400000&&
    counts.every((n,i)=>Number.isSafeInteger(n)&&n>=0&&Number.isInteger(levels[i])&&
      levels[i]>=0&&levels[i]<=4&&(n===0)===(levels[i]===0))
  if(!valid)throw Error('Incomplete contribution calendar')
  return {start,end,counts,levels,total:counts.reduce((s,n)=>s+n,0)}
}

export async function loadActivity(signal:AbortSignal){
  const response=await get(calendar,signal)
  const days:{date:string,count:number,level:number}[]=response.contributions
  if(!Array.isArray(days)||!days.length||days.some((d,i)=>Date.parse(d.date)!==Date.parse(days[0].date)+86400000*i))
    throw Error('Missing contribution days')
  return verifyActivity({start:days[0].date,end:days[days.length-1].date,total:0,
    counts:days.map(d=>d.count),levels:days.map(d=>d.level)})
}

export function verifyRepos(rows:Repository[],links:Map<string,string|null>){
  const names=new Set()
  if(!Array.isArray(rows)||!rows.length) throw Error('Empty GitHub response')
  return rows.map(({name,language,pushedAt})=>{
    if(typeof name!=='string'||!/^[\w.-]{1,100}$/.test(name)||/^\.+$/.test(name)||names.has(name.toLowerCase())||
      (language!==null&&typeof language!=='string')||!pushedAt||!Number.isFinite(Date.parse(pushedAt)))throw Error('Invalid repository')
    const key=name.toLowerCase()
    names.add(key)
    return {name,language,pushedAt,source:'https://github.com/minatamer/'+name,project:links.get(key)??null}
  }).sort((a,b)=>a.name.localeCompare(b.name,'en',{sensitivity:'base'}))
}
export async function loadRepos(signal:AbortSignal,links:Map<string,string|null>){
  const rows:Repository[]=[]
  for(let page=1;page<=50;page++){
    const list=await get(api+'?type=owner&sort=full_name&per_page=100&page='+page,signal)
    if(!Array.isArray(list))throw Error('Unexpected GitHub response')
    for(const r of list){
      if(r.private!==false||(r.visibility!=null&&r.visibility!=='public')||r.owner?.login?.toLowerCase()!=='minatamer')throw Error('Invalid repository owner or visibility')
      rows.push({name:r.name,language:r.language,pushedAt:r.pushed_at,source:'',project:null})
    }
    if(list.length<100)return verifyRepos(rows,links)
  }
  throw Error('Incomplete pagination')
}
