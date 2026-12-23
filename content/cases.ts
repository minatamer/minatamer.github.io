import projects from './projects.json'
import {pictures} from './pictures'

const icons: Record<string,string> = {
  choreograph:'choreograph.svg',retrosum:'retrosum.svg',bagged:'bagged.png',
  roomedy:'roomedy.ico',screenpilot:'screenpilot.svg',clipbuilder:'clipbuilder.svg',retailor:'retailor.png'
}
function identity({slug,name}:typeof projects[number]){
  return {slug,name,icon:icons[slug]?'/marks/'+icons[slug]:null}
}
// Select only public fields. Never serialize the editorial notes into the client.
export const cases=projects.map((p,index)=>({
  ...identity(p),
  title:p.sourceTitle.split(' | ')[0],summary:p.summary,photo:pictures[p.thumbnail],
  website:p.website,source:p.source,role:p.role,description:p.description,
  skills:p.skills,deliverables:p.deliverables,
  frames:p.gallery.map(frame=>({
    photo:pictures[frame.src],kind:frame.kind,caption:frame.caption,
    crop:'crop' in frame ? frame.crop : undefined,
    label:'label' in frame ? frame.label : undefined,
    alt:frame.alt ?? frame.caption,
    zoomInset:'zoomInset' in frame ? frame.zoomInset ?? 0 : 0
  })),
  next:identity(projects[(index+1)%projects.length])
}))
export type CaseStudy=typeof cases[number]
