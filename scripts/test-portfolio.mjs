// Run after npm run build. These checks use only the local export and its source.
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import test from 'node:test'
import assert from 'node:assert/strict'

const text=path=>readFileSync(path,'utf8')
const page=text('out/index.html').replace(/<script\b[^>]*>[\s\S]*?<\/script>|<!--.*?-->/g,'')
const between=(start,end)=>{
  const i=page.indexOf(start), j=page.indexOf(end,i+start.length)
  assert.ok(i>=0&&j>i,start+' should come before '+end)
  return page.slice(i,j)
}

import {newMatch,advance,winnerOf} from '../lib/nile.ts'
import {stacks} from '../content/order.ts'
import {newSprint,updateSprint,sprintScore,duration} from '../lib/typing.ts'
const projects=JSON.parse(text('content/projects.json'))
const siteUrl='https://minatamer.github.io'
const slugs=['choreograph','retrosum','bagged','roomedy','screenpilot','clipbuilder','retailor']
const exported=slug=>text('out/work/'+slug+'/index.html').replace(/<script\b[^>]*>[\s\S]*?<\/script>|<!--.*?-->/g,'')
const contains=(html,t)=>assert.ok(html.includes(t),'Missing '+t)
test('Light first paint, manual theme, home and contact',()=>{
  const header=between('<header','</header>')
  assert.equal(header.match(/<button\b/g)?.length,2)
  assert.match(header,/Mina Tamer home.*Switch to dark mode.*aria-controls="contact".*Get in touch/s)
  assert.doesNotMatch(page,/href="\/?#/)
  assert.doesNotMatch(header,/<nav\b|menu-toggle|Open navigation|Repositories/)
  assert.doesNotMatch(page,/<html[^>]*data-mode="dark"/)
  assert.match(text('app/type.css'),/\.theme :is\(\.star,\.orb,\.rays\)/)
  assert.match(text('app/workstation.css'),/data-mode=dark\]\{--paper:#2c2b2b/)
  contains(page,'rel="canonical" href="'+siteUrl+'/"')
  const footer=between('<footer','</footer>')
  assert.match(footer,/mailto:.*GitHub.*LinkedIn.*Upwork.*airmail animate.*print p8/s)
  assert.doesNotMatch(footer,/Back to top|href="#top"/)
  const locations=Array.from(text('out/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g),m=>m[1])
  assert.deepEqual(locations,[siteUrl+'/',...slugs.map(slug=>siteUrl+'/work/'+slug+'/')])
})
test('About and Projects stand alone and the section shortcuts follow reading order',()=>{
  const sections=[...page.matchAll(/<section id="([^"]+)"/g)].map(m=>m[1])
  assert.deepEqual(sections,['about','work','upwork','experience','education','skills','github'])
  assert.match(page,/class="hero".*?<\/section><section id="about".*?<\/section><section id="work".*?<\/section><section id="upwork"/s)
  const dock=between('<nav aria-label="Section shortcuts"','</nav>')
  assert.deepEqual([...dock.matchAll(/aria-controls="([^"]+)"/g)].map(m=>m[1]),['about','work','experience','github','contact'])
  assert.match(dock,/>About<.*>Projects<.*>Experience<.*>GitHub<.*>Contact</s)
})
test('Cairo hero, concealed portrait and original five personal topics',()=>{
  const hero=between('class="hero"','id="about"')
  assert.match(hero,/aria-label="Mina Tamer".*Full-stack software engineer.*Cairo, Egypt.*GitHub.*LinkedIn.*Upwork/s)
  assert.equal(hero.match(/<a /g)?.length,3)
  assert.doesNotMatch(hero,/Mina-Tamer-CV|portrait-photo/)
  const images=hero.match(/<img\b[^>]*>/g)??[]
  assert.equal(images.length,1)
  assert.match(images[0],/alt=""/)
  assert.match(images[0],/src="\/pixel\/workstation\.png"/)
  assert.match(images[0],/fetchPriority="high"/i)
  assert.match(hero,/data-power="standby".*class="crt".*class="cairo"/s)
  for(const name of ['Play Pong','Play typing sprint','Toggle profile photo','Let the little mouse out'])contains(hero,name)
  contains(hero,'class="lit-space"')
  assert.match(hero,/<button[^>]+class="hot space-key"[^>]+aria-label="Typing sprint"[^>]+aria-pressed="false"/)
  contains(hero,'class="space-stop"')
  assert.doesNotMatch(hero,/class="type-input"/)
  contains(hero,'class="left-switch"')
  assert.doesNotMatch(hero,/mouse-switch|Send shooting stars/)
  const notes=between('id="about"','id="work"')
  assert.equal(notes.match(/aria-pressed=/g)?.length,5)
  assert.match(notes,/About me.*Team fit.*Services.*Process.*AI use.*Stack.*Previous topic.*Next topic/s)
  assert.match(notes,/aria-pressed="true">Team fit/)
  assert.match(notes,/aria-hidden="false"><h3>I can step in at any stage/)
  assert.equal(notes.match(/<div aria-hidden="true"><h3>/g)?.length,4)
  contains(notes,'/pixel/about-tools.png')
  assert.deepEqual([...notes.matchAll(/<dt>.*?<\/svg>([^<]+)<\/dt>/gs)].map(m=>m[1]),['Web','Mobile','Backend','AI &amp; media','Cloud'])
  assert.ok(readFileSync('out/pixel/about-tools.png').length>0)
  assert.doesNotMatch(notes,/Take a booking|receptionist|teammate|postmark|Cairo/i)
  for(const project of projects)assert.ok(!notes.includes(project.name))
  assert.match(notes,/full-time engineer for Upwork clients across multiple projects.*development and QA.*If a bug is spotted.*What I build.*working prototype.*test the full workflow.*Codex and Claude Code.*My usual setup.*Google Cloud Run/s)
})
test('Seven linked illustrations and one distinct animation per project',()=>{
  assert.deepEqual(projects.map(p=>p.slug),slugs)
  const grid=between('id="work"','id="upwork"')
  contains(grid,'id="work-title">Projects</h2>')
  assert.deepEqual([...grid.matchAll(/href="\/work\/([\w-]+)\/"/g)].map(m=>m[1]),slugs)
  const ink=text('app/prints.css')
  for(const [i,project] of projects.entries()){
    contains(grid,'print p'+i+'"')
    contains(grid,project.name)
    contains(grid,project.summary)
    const art=grid.split('class="print p'+i+'"')[1].split('class="tag"')[0]
    contains(art,'class="original"')
    contains(art,'/pixel/prints-color.png')
    contains(art,'class="'+['chime','invoice','aroma','sunrise','wavebar','landscape','swing-tag'][i]+'"')
    contains(ink,'@keyframes '+['book','bars','steam','light-in','sound','roll','shirt'][i])
  }
  assert.doesNotMatch(grid,/View project|Previous featured|deck-count/)
})
test('Role, links, skills, deliverables and gallery survive every route',()=>{
  let count=0
  for(const [i,item] of projects.entries()){
    const root='out/work/'+item.slug+'/'
    const payload=text(root+'index.txt'),html=exported(item.slug)
    contains(html,'rel="canonical" href="'+siteUrl+'/work/'+item.slug+'/"')
    contains(html,'href="'+item.website+'"')
    assert.doesNotMatch(html,/github\.com\/minatamer\//)
    assert.ok(item.gallery.length && item.skills.length && item.deliverables.length)
    for(const value of [item.role,...item.skills,...item.deliverables])contains(payload,value)
    const description=html.match(/<p class="project-description">(.*?)<\/p>/s)?.[1]
    assert.equal(description?.replace(/<\/?span>/g,'').replaceAll('&amp;','&'),item.description)
    const lists=[...html.matchAll(/<ul [^>]*aria-labelledby="project-(stack|built|skills)"[^>]*>(.*?)<\/ul>/gs)]
    assert.deepEqual(lists.map(m=>m[1]),['stack','built','skills'],item.slug+' reading order')
    const values={stack:stacks[item.slug],built:item.deliverables,skills:item.skills}
    for(const [,section,list] of lists){
      contains(html,'id="project-'+section+'"')
      const rows=[...list.matchAll(/<li><svg [^>]*aria-hidden="true"[^>]*>.*?<\/svg><span>([^<]+)<\/span><\/li>/gs)]
      assert.deepEqual(rows.map(m=>m[1].replaceAll('&amp;','&')),values[section],item.slug+' '+section)
    }
    const summary=between('id="'+item.slug+'"','</a>').match(/<small>(.*?)<\/small>/s)?.[1]
    assert.equal(summary?.replace(/<\/?(?:span|i)>/g,''),values.stack.join(' · '),item.slug+' summary stack')
    const frames=item.gallery.filter((_,n)=>item.slug!=='retrosum'||(n!==5&&n!==8))
    for(const frame of frames){
      contains(payload,frame.caption)
      if(frame.alt)contains(payload,frame.alt)
      count++
    }
    assert.equal(html.match(/aria-label="Show /g)?.length,frames.length)
    const keyboard=html.match(/<div class="frame-keys"[^>]*aria-label="Choose a screenshot"[^>]*>(.*?)<\/div>/s)
    assert.ok(keyboard,item.slug+' should have a screenshot selector')
    const keys=[...keyboard[1].matchAll(/<button ([^>]+)><span>(\d+)<\/span><\/button>/g)]
    assert.equal(keys.length,frames.length)
    keys.forEach(([,tag,number],n)=>{
      assert.equal(number,String(n+1).padStart(2,'0'))
      contains(tag,'aria-pressed="'+(n===0)+'"')
      if(!n||frames[n].label)contains(tag,'aria-label="Show '+(n?frames[n].label:'Overview')+' · '+number+'"')
    })
    const previous=slugs[(i+slugs.length-1)%slugs.length],next=slugs[(i+1)%slugs.length]
    assert.doesNotMatch(html,/href="\/?#/)
    const more=html.split('aria-label="Browse projects"')[1].split('</nav>')[0]
    assert.deepEqual([...more.matchAll(/href="([^"]+)"/g)].map(m=>m[1]),['/work/'+previous+'/','/','/work/'+next+'/'])
    assert.equal(more.match(/class="print p/g)?.length,2)
  }
  assert.equal(count,70)
})
test('Retrosum retains ten source files with two identified scrolls',()=>{
  const {gallery,thumbnail}=JSON.parse(text('content/projects.json')).find(item=>item.slug==='retrosum')
  assert.equal(thumbnail,'media/retrosum.webp')
  assert.equal(gallery.length,10)
  for(const field of ['label','caption','alt'])assert.equal(new Set(gallery.map(f=>f[field])).size,10)
  for(const [i,{src,crop}] of gallery.entries()){
    assert.ok(src.startsWith('media/retrosum-'+String(i+1).padStart(2,'0')+'-'))
    const png=readFileSync(src)
    const w=png.readUInt32BE(16), h=png.readUInt32BE(20)
    assert.equal(Boolean(crop),i===5||i===8)
    if(crop){
      const {x,y,width,height}=crop
      assert.ok(x>=0&&y>=0&&x+width<=w&&y+height<=h)
      assert.equal(width/height,16/9)
    }else assert.ok(Math.abs(w/h-16/9)<.002)
  }
})

test('Only the eight landscape Retrosum pictures are displayed',()=>{
  const html=exported('retrosum')
  assert.doesNotMatch(html,/retrosum-06-|retrosum-09-/)
  assert.match(html,/retrosum-01-home.*Show Dashboard.*Show Ask Retro.*Show Settings/s)
})
test('The first render uses the same date range in both calendar labels',()=>{
  const period=page.match(/class="calendar-nav".*?<span aria-live="polite">([^<]+)<\/span>/s)?.[1]
  const range=page.match(/class="activity-info"><span>([^<]+)<\/span>/)?.[1]
  assert.ok(range)
  assert.equal(period,range)
})
test('Only live public repository data can reach the list',()=>{
  const github=between('id="github"','</main>')
  assert.match(github,/GitHub.*class="activity".*<details id="repos".*Checking public repositories/s)
  assert.doesNotMatch(page,/github\.com\/minatamer\//)
  const provider=text('components/GitHubData.tsx')
  assert.match(provider,/repos:.*initial:\[\]/)
  assert.doesNotMatch(provider,/repositories\.json/)
  assert.match(text('components/PublicCode.tsx'),/Search repositories.*Filter by primary language/s)
})
test('Three Upwork metrics without earnings, status or date rows',()=>{
  const work=between('id="upwork"','id="experience"')
  assert.match(work,/Work on Upwork.*Upwork profile.*class="numbers"/s)
  assert.doesNotMatch(work,/class="date"|4 completed|1 in progress|December 2026|earnings|figures USD/i)
  assert.deepEqual([...work.matchAll(/<dt><svg[^>]*>.*?<\/svg>([^<]+)<\/dt>/gs)].map(m=>m[1]),['Job Success','Hours worked','Total jobs'])
  assert.deepEqual([...work.matchAll(/<dd aria-label="([^"]+)"/g)].map(m=>m[1]),['100%','1,181','5'])
  assert.doesNotMatch(page,/Rising Talent|\$20[kK]|20,000/)
})
test('Work history connects two dated roles, newest first',()=>{
  const career=between('id="experience"','id="education"')
  assert.match(career,/aria-labelledby="career-heading".*id="career-heading">Work history<\/h2>/s)
  const jobs=between('<ol class="timeline"','</ol>')
  assert.equal(jobs.match(/<li>/g)?.length,2)
  assert.equal(jobs.match(/class="job-marker" aria-hidden="true"/g)?.length,2)
  assert.match(jobs,/Oct 2025.*Present.*Full-Stack Software Engineer.*Independent · Upwork.*Jun 2023.*Nov 2024.*Full-Stack Developer.*O-Projects/s)
})
test('Original CV download, work copy and full-color university symbol',()=>{
  const digest=createHash('sha256').update(readFileSync('out/Mina-Tamer-CV.pdf')).digest('hex')
  assert.equal(digest,'21fc28a8748fccef92d4bfbecfd42e0c3fc811ca43739cc0bbf034cef8298621')
  const work=between('id="experience"','id="education"')
  assert.match(work,/<button[^>]*aria-haspopup="dialog".*View PDF.*<\/button>/s)
  const reader=between('<dialog id="cv-preview"','</dialog>')
  assert.match(reader,/href="\/Mina-Tamer-CV\.pdf" download="Mina-Tamer-CV\.pdf"/)
  assert.equal(page.match(/download="Mina-Tamer-CV\.pdf"/g)?.length,1)
  assert.deepEqual(readFileSync('out/cv-worker.js'),readFileSync('node_modules/pdfjs-dist/build/pdf.worker.min.mjs'))
  const upwork=work.split('</li>')[0]
  assert.match(upwork,/project management.*milestones.*delivery schedule.*I show clients working features early/s)
  assert.match(upwork,/system architecture.*user interfaces.*REST APIs.*test complete workflows.*deploy the app/s)
  assert.doesNotMatch(page,/demos across time zones|Print \/ Save PDF/)
  assert.match(page,/Graduated Jun 2025.*guc-symbol.*German University.*in Cairo/s)
  assert.doesNotMatch(text('app/type.css'),/\.guc-symbol[^{]*\{[^}]*filter:/)
})

test('Four skill categories, original university symbol and language levels',()=>{
  const skills=between('id="skills"','</section>')
  assert.equal(skills.match(/class="capability"/g)?.length,4)
  assert.equal(skills.match(/class="stamp"/g)?.length,5)
  assert.match(skills,/class="capability language-title"><svg[^>]*class="stamp".*?<\/svg><h3>Languages<\/h3>/s)
  assert.match(text('app/type.css'),/guc-symbol.*\/marks\/guc\.png/)
  const langs=skills.split('class="skills langs"')[1]
  assert.deepEqual([...langs.matchAll(/<(?:b|p)>([^<]+)</g)].map(m=>m[1]),
    ['Arabic','Native','English','Fluent','French','Low-intermediate','German','Low-intermediate'])
})
test('The exported portrait, desk and print sheet are local and intact',()=>{
  for(const file of ['mina','workstation','prints','prints-color']){
    const asset='pixel/'+file+'.png'
    assert.ok(readFileSync('out/'+asset).equals(readFileSync('public/'+asset)))
    if(file.startsWith('prints')){
      const png=readFileSync('out/'+asset)
      assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[1536,1024])
    }
  }
  const icon=text('out/icon.svg')
  assert.equal(icon,text('app/icon.svg'))
  assert.match(icon,/rx="6".*#ffffff.*#000000.*#ff4e0b/s)
  assert.doesNotMatch(icon,/prefers-color-scheme/)
  assert.match(page,/<link rel="icon" href="\/icon\.svg\?[^"]+"/)
})
test('Paddle bounds, deflection, scoring, game over and a clean restart',()=>{
  const m=newMatch()
  for(let i=0;i<20;i++)advance(m,-50,.016)
  assert.equal(m.player,16)
  Object.assign(m,{x:17,y:16,vx:-120,vy:0})
  assert.equal(advance(m,16,.016),false)
  assert.ok(m.vx>0)
  for(let n=1;n<=3;n++){
    Object.assign(m,{x:202,y:2,vx:140,vy:0,serve:0})
    assert.equal(advance(m,16,.016),true)
    assert.equal(m.us,n)
  }
  const end={...m}
  advance(m,150,.035)
  assert.deepEqual(m,end)
  const fresh=newMatch()
  assert.equal(fresh.us+fresh.them,0)
  Object.assign(fresh,{x:-2,vx:-120})
  assert.equal(advance(fresh,80,.016),true)
  assert.equal(fresh.them,1)
})
test('Both sides can close out a tied game at three and the score stays final',()=>{
  for(const playerWins of [true,false]){
    const m={...newMatch(),us:2,them:2,x:playerWins?202:-2,vx:playerWins?120:-120}
    assert.equal(winnerOf(m),null)
    assert.ok(advance(m,80,1/60))
    assert.equal(winnerOf(m),playerWins?'player':'rival')
    assert.deepEqual([m.us,m.them],playerWins?[3,2]:[2,3])
    const final={...m}
    for(let i=0;i<300;i++)assert.equal(advance(m,16,1/60),false)
    assert.deepEqual(m,final)
    assert.equal(winnerOf(newMatch()),null)
  }
})
test('The CPU returns the opening serve but can be beaten with angled shots',()=>{
  for(const fps of [30,60,120]){
    const m=newMatch()
    let returns=0
    for(let frame=0;frame<fps*30 && !winnerOf(m);frame++){
      const incoming=m.vx<0
      const scored=advance(m,m.y+15,1/fps)
      if(incoming&&m.vx>0&&!scored)returns++
      if(scored)assert.ok(returns>0)
    }
    assert.equal(winnerOf(m),'player')
    const idle=newMatch()
    for(let i=0;i<fps*20;i++)advance(idle,16,1/fps)
    assert.equal(winnerOf(idle),'rival')
  }
})
test('Typing starts on a letter, tracks accuracy and stops at the deadline',()=>{
  let game=newSprint()
  const type=(key,now)=>{game=updateSprint(game,{type:'letter',key,now})}
  assert.equal(game.deck[0],'cairo')
  assert.equal(new Set(game.deck).size,game.deck.length)
  assert.ok(game.deck.every(word=>/^[a-z]{1,5}$/.test(word)))
  type(' ',1000)
  assert.equal(game.deadline,null)
  type('X',5000)
  assert.equal(game.cursor,0)
  assert.equal(game.mistake,true)
  assert.equal(game.deadline,5000+duration)
  for(const [i,key] of [...'Cairo '].entries())type(key,5100+100*i)
  assert.equal(game.index,1)
  assert.equal(game.cursor,0)
  assert.equal(game.mistake,false)
  type(game.deck[1][0],5000+duration)
  assert.equal(game.remaining,0)
  assert.deepEqual(sprintScore(game),{wpm:4,accuracy:83})
  assert.equal(updateSprint(game,{type:'letter',key:'x',now:23000}),game)
})
test('Leaving the keyboard pauses the sprint and preserves the current word',()=>{
  const first=updateSprint(newSprint(),{type:'letter',key:'c',now:100})
  const paused=updateSprint(first,{type:'pause',now:4100})
  assert.equal(paused.deadline,null)
  assert.equal(paused.remaining,11000)
  const resumed=updateSprint(paused,{type:'letter',key:'a',now:30000})
  assert.equal(resumed.cursor,2)
  assert.equal(resumed.deadline,41000)
  const done=updateSprint(resumed,{type:'tick',now:41001})
  assert.equal(done.remaining,0)
  assert.equal(done.deadline,null)
  assert.equal(newSprint().hits,0)
})
test('A 15-second sprint counts correct letters once, without awarding automatic spaces',()=>{
  let game=newSprint()
  assert.deepEqual(sprintScore(game),{wpm:0,accuracy:0})
  for(let i=0;i<100;i++){
    const key=i%20===0?'x':game.deck[game.index][game.cursor]
    game=updateSprint(game,{type:'letter',key,now:1000+i*150})
  }
  game=updateSprint(game,{type:'tick',now:16600})
  assert.equal(game.hits,95)
  assert.equal(game.misses,5)
  assert.deepEqual(sprintScore(game),{wpm:76,accuracy:95})
})
test('Pauses and late events do not distort WPM or discard a partial word',()=>{
  let game={...newSprint(),deck:['cairo','pixel']}
  const type=now=>{game=updateSprint(game,{type:'letter',key:game.deck[game.index][game.cursor],now})}
  for(let i=0;i<25;i++)type(i*200)
  game=updateSprint(game,{type:'pause',now:5000})
  assert.equal(sprintScore(game).wpm,60)
  for(let i=0;i<50;i++)type(40000+i*200)
  type(49999)
  type(50000)
  assert.equal(game.hits,76)
  assert.equal(game.cursor,1)
  assert.deepEqual(sprintScore(game),{wpm:61,accuracy:100})
})
