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
test('B1–B4 · Only home, theme and contact in the header, one route and the existing footer',()=>{
  const header=between('<header','</header>')
  const buttons=header.replace(/<dialog[\s\S]*?<\/dialog>/g,'').match(/<button\b[^>]*>/g)
  assert.equal(buttons.length,3)
  assert.match(buttons[0],/Mina Tamer home/)
  assert.match(buttons[1],/Switch to light mode/)
  assert.match(buttons[2],/contact-open/)
  assert.match(header,/lucide-mail/)
  assert.doesNotMatch(header,/<nav\b|menu-toggle|Open navigation|Repositories/)
  // Check navigation links rather than local fragment references in SVGs.
  assert.doesNotMatch(page,/<(?:a|area)\b[^>]*\shref="(?:\/?#|\/projects\/)/i)
  assert.match(between('<footer','</footer>'),/Mina Tamer portfolio.*mailto:.*GitHub.*LinkedIn.*Upwork/s)
  assert.equal(text('out/sitemap.xml').match(/<loc>/g)?.length,1)
  assert.match(page,/rel="canonical" href="https:\/\/minatamer.com\/?"/)
})
test('C · Stacked profile at every width, detailed answers and plural client copy',()=>{
  const intro=between('class="intro"','id="projects"')
  assert.match(intro,/class="identity".*class="social".*class="intro-copy".*bio-choices/s)
  const social=between('class="social"','</div>')
  assert.equal(social.match(/<a /g)?.length,3)
  assert.match(social,/GitHub.*LinkedIn.*Upwork/s)
  assert.doesNotMatch(intro,/View CV|Mina-Tamer-CV\.pdf/)
  assert.equal(intro.match(/class="bio-panel"/g)?.length,1)
  assert.equal(intro.match(/role="tab"/g)?.length,5)
  assert.equal(intro.match(/role="tabpanel"/g)?.length,5)
  assert.match(intro,/aria-controls="bio-panel">More about me/)
  for(let i=0;i<5;i++)assert.match(intro,new RegExp('aria-controls="answer-'+i+'".*id="answer-'+i+'"','s'))
  const summary=between('<div class="intro-copy"><p>','</p>').replace(/<[^>]+>/g,'')
  assert.equal(summary,'AI features for SaaS and e-commerce products are built with Next.js and Python. Development and QA have been handled full-time for Upwork clients across multiple projects.')
  assert.match(intro,/I’ve worked as a full-time engineer for Upwork clients across multiple projects/)
  assert.match(intro,/What I bring to a team.*What I build.*How I work.*How I use AI.*Codex and Claude Code.*My stack/s)
  const css=['globals','refresh','motion','profile'].map(name=>text('app/'+name+'.css')).join('\n')
  const columns=[...css.matchAll(/\.intro\s*\{[^}]*?grid-template-columns:\s*([^;}]+)/g)]
  assert.ok(columns.length>0 && columns.every(m=>/^minmax\(0,\s*1fr\)$|^1fr$/.test(m[1])))
  assert.doesNotMatch(css,/\.profile-block\s*\{[^}]*position:sticky/)
})
test('C7 · Phone introduction, project filters and desktop previews',()=>{
  const intro=between('class="intro"','id="projects"')
  const actions=between('class="phone-actions"','id="about-mina"')
  assert.equal(actions.match(/<button /g)?.length,2)
  assert.match(actions,/View all work.*aria-expanded="false" aria-controls="about-mina".*About me/s)
  assert.equal(intro.match(/class="topic-short"/g)?.length,5)
  const filters=between('class="phone-filters"','id="work-grid"')
  assert.equal(filters.match(/aria-controls="work-grid"/g)?.length,3)
  assert.match(filters,/AI integrations.*Web platforms.*Interactive tools/s)
  const covers=between('class="project-deck"','class="focus-row"')
  assert.equal(covers.match(/<button /g)?.length,1)
  const projects=JSON.parse(text('content/projects.json'))
  assert.ok(covers.includes('aria-label="Open '+projects[0].name+' project"'))
  const stack=[...covers.matchAll(/class="deck-card (?:front|right|left)"[^]*?<span>([^<]+)<\/span>/g)]
  assert.deepEqual(stack.map(m=>m[1]),projects.slice(0,3).map(item=>item.name))
  const grid=between('id="work-grid"','</section>')
  assert.deepEqual([...grid.matchAll(/id="project-([^"]+)"/g)].map(m=>m[1]),projects.map(item=>item.slug))
  assert.doesNotMatch(covers,/View project|Previous featured|Next featured|deck-count|deck-step/)
  assert.equal(actions.match(/class="button liquid quiet\b/g)?.length,2)
  assert.match(actions,/view-work"[^>]*aria-controls="work-grid"[^>]*>.*lucide-circle-arrow-down.*View all work/s)
  assert.match(actions,/about-switch".*lucide-circle-plus.*About me/s)
  const row=between('class="focus-row"','</section>')
  assert.equal(row.match(/class="specialty liquid quiet\b/g)?.length,4)
  assert.match(row,/view-work".*lucide-circle-arrow-down.*>View all work<\/strong>/s)
  assert.ok(row.includes('id="all-work-count">'+projects.length+' selected projects</small>'))
})
test('D · All curated project details, links and pictures reach the export',()=>{
  const items=JSON.parse(text('content/projects.json')), payload=text('out/index.txt')
  assert.equal(items.length,7)
  for(const item of items){
    assert.ok(page.includes('id="project-'+item.slug+'"'))
    assert.ok(item.gallery.length && item.skills.length && item.deliverables.length)
    for(const frame of item.gallery){
      if(frame.alt)assert.ok(payload.includes(frame.alt),frame.src+' missing image description')
    }
    for(const value of [item.role,item.description,item.website,item.source,...item.skills,...item.deliverables,...item.gallery.map(f=>f.caption)])
      assert.ok(value && payload.includes(value),item.name+' missing content: '+value)
  }
})
test('D5 · Retrosum uses ten originals with landscape crops only on the two long pages',()=>{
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
test('E–F · GitHub order, Upwork placement and owner-approved snapshot',()=>{
  const github=between('id="github"','id="upwork"')
  assert.match(github,/id="github-title".*GitHub profile @minatamer.*class="activity".*<h3 id="repositories-title".*Search repositories.*Filter by primary language/s)
  assert.equal(github.match(/href="https:\/\/github.com\/minatamer"/g)?.length,1)
  const work=between('id="upwork"','id="experience"')
  assert.match(work,/Work on Upwork.*Upwork profile.*class="numbers liquid".*4 completed.*1 in progress.*December 2026/s)
  assert.deepEqual([...work.matchAll(/<dd aria-label="([^"]+)"/g)].map(m=>m[1]),['100%','1,181','5','5 figures USD'])
  assert.doesNotMatch(page,/Rising Talent|\$20[kK]|20,000/)
})
test('G · Original CV download, work copy and full-color university symbol',()=>{
  const digest=createHash('sha256').update(readFileSync('out/Mina-Tamer-CV.pdf')).digest('hex')
  assert.equal(digest,'21fc28a8748fccef92d4bfbecfd42e0c3fc811ca43739cc0bbf034cef8298621')
  const work=between('id="experience"','class="timeline"')
  assert.match(work,/<button[^>]*aria-haspopup="dialog".*View Full CV \(PDF\)<\/button>/s)
  const reader=between('<dialog id="cv-preview"','</dialog>')
  assert.match(reader,/href="\/Mina-Tamer-CV\.pdf" download="Mina-Tamer-CV\.pdf"/)
  assert.equal(page.match(/download="Mina-Tamer-CV\.pdf"/g)?.length,1)
  assert.deepEqual(readFileSync('out/cv-worker.js'),readFileSync('node_modules/pdfjs-dist/build/pdf.worker.min.mjs'))
  assert.match(page,/I show clients working features early/)
  assert.doesNotMatch(page,/demos across time zones|Print \/ Save PDF/)
  assert.match(page,/guc-symbol.*Graduated Jun 2025.*German University.*in Cairo/s)
  assert.doesNotMatch(text('app/experience.css'),/\.guc-symbol[^{]*\{[^}]*filter:/)
})
test('H · Dark first paint and one shared scroll entrance for repository rows',()=>{
  assert.match(page,/data-theme="dark"/)
  assert.doesNotMatch(text('app/pages.css'),/\.repos li\s*\{[^}]*animation:/)
  assert.doesNotMatch(text('components/ScrollMotion.tsx'),/\.animate\(|\.getBoundingClientRect\(/)
  assert.match(text('app/motion.css'),/\.end-layout\[data-reveal=ready\][^{]*\{translate:none\}/)
})
test('H3 · The shimmer crosses two intact words with a long rest',()=>{
  const heading=between('<h1 id="identity"','</h1>')
  assert.match(heading,/><span>Mina<\/span> <span>Tamer<\/span>$/)
  const motion=text('app/motion.css')
  const shine=motion.slice(motion.indexOf('@keyframes name-shine'),motion.indexOf('@keyframes name-spark'))
  assert.match(shine,/15%,100%\{background-position:/)
  assert.doesNotMatch(shine,/transform|translate|opacity/)
  assert.doesNotMatch(motion,/name-wave|--letter/)
  assert.match(motion,/--pass:12s;--start:4s/)
  assert.match(motion,/background-clip:text/)
  assert.match(motion,/name-spark var\(--pass\).*infinite/)
})
test('H1 · Both background assets are self-contained in the static export',()=>{
  for(const name of ['grain','contours']){
    const asset='marks/'+name+'.svg'
    const svg=text('out/'+asset)
    assert.equal(svg,text('public/'+asset))
    assert.match(svg,/^<svg /)
    assert.doesNotMatch(svg,/<script|<image |<animate|href=/i)
  }
})
test('J · Engineering focus, shared liquid actions, repositories, GUC and languages',()=>{
  const intro=between('class="intro"','id="projects"')
  assert.doesNotMatch(intro,/class="cairo"|data-sky=/)
  const lead=between('class="intro-copy"','class="bio-choices"').replace(/<[^>]*>/g,'')
  assert.match(lead,/AI features.*Next\.js and Python/s)
  assert.match(intro.replace(/<[^>]*>/g,''),/AI integrations.*Web platforms.*Interactive tools.*View all work/s)
  assert.doesNotMatch(intro,/A confirmation screen|class="principle"/)
  assert.match(text('app/profile.css'),/min-height:calc\(100dvh - var\(--bar-height\) - 1px\)/)
  assert.match(intro,/Cairo, Egypt.*Local time in Cairo.*What I bring.*receptionist.*Choreograph/s)
  assert.equal(intro.match(/class="button liquid topic"/g)?.length,5)
  const actions=[...page.matchAll(/<(?:button|a) [^>]*class="([^"]+)"/g)].map(m=>m[1].split(' '))
  for(const type of ['button','inline-link','view-cv','repo-preview','reveal-repos','contact-open']){
    const matches=actions.filter(a=>a.includes(type))
    assert.ok(matches.length>0 && matches.every(a=>a.includes('liquid')),type)
  }
  const repo=between('id="repositories"','id="upwork"')
  assert.match(repo,/class="repo-source".* on GitHub".*class="repo-meta".*aria-label="View project /s)
  assert.match(text('app/experience.css'),/\.guc-symbol\{[^}]*background:url\('\/marks\/guc.png'\) left top \/ 78px auto no-repeat\}/)
  const languages=between('class="languages"','</dl>').split('<dl>')[1]
  assert.deepEqual([...languages.matchAll(/<d[td]>([^<]+)<\/d[td]>/g)].map(m=>m[1]),
    ['Arabic','Native','English','Fluent','French','Low-intermediate','German','Low-intermediate'])
})
