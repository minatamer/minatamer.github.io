// Refresh the checked-in calendar with public, anonymous profile data. No runtime API.
import {readFile, writeFile} from 'node:fs/promises'
const url = 'https://github.com/users/minatamer/contributions'
async function fetchCalendar() {
  const result = await fetch(url, {signal: AbortSignal.timeout(20000)})
  if (!result.ok) throw new Error('GitHub responded with '+result.status)
  return result.text()
}
const html = process.argv[2] ? await readFile(process.argv[2], 'utf8') : await fetchCalendar()
const tips = new Map(Array.from(html.matchAll(/<tool-tip\b[^>]*\bfor="(contribution-day-component-[^"]+)"[^>]*>\s*(No|[\d,]+) contributions? on /g),
  ([,id,count]) => [id, count==='No' ? 0 : Number(count.replaceAll(',',''))]))
const cells = [...html.matchAll(/<td [^>]*data-date="([\d-]+)"[^>]*id="(contribution-day-component-[^"]+)"[^>]*data-level="([0-4])"/g)]
  .map(([,date,id,level])=>({date,count:tips.get(id),level:Number(level)}))
  .sort((a,b)=>a.date.localeCompare(b.date))
// The profile headline can include a different boundary day. Sum only displayed dates.
const total = cells.reduce((sum,d)=>sum+d.count,0)
if (cells.length<360 || cells.length>371 || cells.some((cell,i) =>
  !Number.isInteger(cell.count) || (cell.count===0)!==(cell.level===0) ||
  Date.parse(cell.date)!==Date.parse(cells[0].date)+i*86400000)
  || !Number.isSafeInteger(total))
  throw new Error('Calendar incomplete or inconsistent. Existing snapshot was kept.')
const data={start:cells[0].date,end:cells.at(-1).date,total,counts:cells.map(c=>c.count),levels:cells.map(c=>c.level)}
await writeFile(new URL('../content/github.json',import.meta.url),JSON.stringify(data)+'\n')
console.log(data.start,data.end,total+' contributions on '+cells.filter(c=>c.count).length+' days')
