// Node 24. No network calls. Verify the live import rules and error handling.
import assert from 'node:assert/strict'
import test from 'node:test'
import {readFileSync} from 'node:fs'
import {loadRepos,loadActivity,verifyRepos} from '../lib/github.ts'
import {calendarWindow} from '../lib/calendar-window.ts'
const signal=new AbortController().signal
const snapshot=JSON.parse(readFileSync(new URL('../content/github.json',import.meta.url)))
const days=snapshot.counts.map((count,i)=>({count,level:snapshot.levels[i],date:new Date(Date.parse(snapshot.start)+86400000*i).toISOString().slice(0,10)}))
const links=new Map([['retrosum','retrosum']])
const repo=name=>({name,language:'TypeScript',owner:{login:'minatamer'},pushed_at:'2026-12-20T10:00:00Z',private:false})
const mock=(t,data)=>t.mock.method(globalThis,'fetch',async()=>Response.json(data))
test('public additions, push dates, removals, page two and case links',async t=>{
  const first=Array.from({length:100},(_,i)=>repo('r-'+i))
  t.mock.method(globalThis,'fetch',async url=>Response.json(url.endsWith('page=1')?first:[repo('Retrosum')]))
  const rows=await loadRepos(signal,links)
  assert.equal(rows.length,101)
  assert.equal(rows.find(r=>r.name==='Retrosum').project,'retrosum')
  assert.equal(rows[0].pushedAt,first[0].pushed_at)
  assert.equal(verifyRepos(rows.slice(1),links).length,100)
})
test('ignore private and untrusted repository sources',async t=>{
  mock(t,[{...repo('test'),private:true}])
  await assert.rejects(loadRepos(signal,links))
  assert.throws(()=>verifyRepos([{...repo('bad'),name:'../bad'}],links))
  const [row]=verifyRepos([{...repo('test'),source:'https://example.org',pushedAt:repo('test').pushed_at}],links)
  assert.equal(row.source,'https://github.com/minatamer/test')
})
test('calendar totals follow the exact visible dates',async t=>{
  const changes=structuredClone(days)
  changes.at(-1).count+=3
  changes.at(-1).level=1
  mock(t,{contributions:changes})
  const n=await loadActivity(signal)
  assert.equal(n.total,snapshot.total+3)
})
test('do not replace good data with partial calendars',async t=>{
  mock(t,{contributions:days.filter((_,i)=>i!==33)})
  await assert.rejects(loadActivity(signal))
})
test('rate limits and network failures reject before updating',async t=>{
  t.mock.method(globalThis,'fetch',async()=>new Response(null,{status:403}))
  await assert.rejects(loadRepos(signal,links))
  await assert.rejects(loadActivity(signal))
})


test('reject internal, foreign and unconfirmed results even alongside public ones',async t=>{
  let invalid
  t.mock.method(globalThis,'fetch',async (url,options)=>{
    assert.equal(options.credentials,'omit')
    assert.equal(options.cache,'no-store')
    return Response.json([repo('visible'),{...repo('skip'),...invalid}])
  })
  for(invalid of [{visibility:'internal'},{private:true},{private:undefined},{owner:{login:'someone-else'}}]){
    await assert.rejects(loadRepos(signal,links),/owner or visibility/)
  }
})
test('phone and tablet calendars include each day once, including partial weeks',()=>{
  for(const days of [365,366,367,368,371])for(let offset=0;offset<7;offset++){
    for(const size of [1,2,4]){
      let next=0
      for(let page=0;page<size;page++){
        const window=calendarWindow(days,offset,next,size)
        assert.equal(window.start,next)
        assert.ok(window.end>=next)
        assert.equal(window.start===0?0:(offset+window.start)%7,0)
        assert.deepEqual(calendarWindow(days,offset,window.end,size),window)
        assert.ok(window.weeks<=Math.ceil((days+offset)/(7*size)))
        next=window.end+1
      }
      assert.equal(next,days)
    }
  }
})
