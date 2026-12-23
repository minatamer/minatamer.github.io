import {
  Armchair, CalendarCheck, Captions, ChartColumnIncreasing, ClipboardList, FileInput,
  FileOutput, FileSearch, Files, Images, Layers, MessagesSquare, MonitorSmartphone,
  PackageSearch, PanelsTopLeft, Plug, RotateCcw, ScanLine, ShoppingBag, Speech,
  Timer, type LucideIcon
} from 'lucide-react'
import { stacks } from '@/content/order'

// Same order as the feature statements in projects.json.
const features: Record<string, LucideIcon[]> = {
  choreograph: [MessagesSquare, CalendarCheck, Plug],
  retrosum: [ScanLine, ChartColumnIncreasing, FileSearch],
  bagged: [PanelsTopLeft, MonitorSmartphone, FileOutput],
  roomedy: [Armchair, RotateCcw, ClipboardList],
  screenpilot: [FileInput, Speech, FileSearch],
  clipbuilder: [Timer, Captions, Layers],
  retailor: [Images, ShoppingBag, PackageSearch]
}

// A tiny monochrome mark printed on the paper label of each disk.
const labels: Record<string, string> = {
  'Next.js': 'M3 0h2v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h1v1h-3V9h-1V8H9V7H8V6H7V5H6V4H5v6H3zm8 0h2v6h-1V5h-1z',
  TypeScript: 'M1 1h7v2H6v7H4V3H1zm9 0h5v2h-4v1h3v1h1v4h-1v1H9V8h4V6h-3V5H9V2h1z',
  OpenAI: 'M6 0h5v1h2v2h1v4h-2v2h-2v1H5V9H3V7H2V3h2V1h2zm0 1v3h1V3h2V2h1V1zm5 1v5h1V6h1V4h-1V2zM5 3H4v1H3v2h1v2h1zm2 1v2h2V4zm3 2H9v1H7v1H6v1h4z',
  Python: 'M5 0h6v1h1v4H5v1H4v1H2V6H1V3h1V2h6V1H5zm5 1v1h1V1zm2 2h2v1h1v3h-1v1H8v1h3v1H5V9H4V7h1V6h7zM5 8v1h1V8z',
  FastAPI: 'M8 0h4v1h-1v1h-1v1H9v1h4v1h-1v1h-2v1H9v1H8v1H6v1H4V9h1V8h1V7h1V6H3V5h1V4h1V3h1V2h1V1h1z',
  WordPress: 'M1 1h4v1H4v2h1v3h1V4h1V2H6V1h5v1H9v2h1v3h1V4h1V3h-1V1h1V0h2v1h1v3h-1v2h-1v2h-1v2H9V8H8V6H7v2H6v2H4V8H3V6H2V3H1z',
  Elementor: 'M2 0h3v10H2zm5 0h7v2H7zm0 4h7v2H7zm0 4h7v2H7z',
  'Three.js': 'M1 0h3v1h4v1h4v1h3v1h-2v1h-2v1H9v1H7v1H5v1H4v1H3V6H2V2H1zm2 2v3h2V4h2V3H6V2zm5 1v2h2V4h1V3zM4 6v1h2V6z',
  Express: 'M1 3h5v1h1v3H2v1h5v2H1V9H0V4h1zm1 1v1h3V4zm6-1h2v1h1v1h1V4h1V3h2v2h-1v1h-1v1h1v1h1v2h-2V9h-1V8h-1v1h-1v1H8V8h1V7h1V6H9V5H8z',
  ElevenLabs: 'M4 0h3v10H4zm5 0h3v10H9z',
  Gemini: 'M7 0h2v2h1v1h1v1h3v2h-3v1h-1v1H9v2H7V8H6V7H5V6H2V4h3V3h1V2h1z',
  Remotion: 'M3 0h2v1h2v1h2v1h2v1h2v2h-2v1H9v1H7v1H5v1H3z',
  FFmpeg: 'M5 0h4v1H8v1H7v1H6v1H5v1H4v1H3v1H2v1H1V4h1V3h1V2h1V1h1zm6 0h4v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v1H2V9h1V8h1V7h1V6h1V5h1V4h1V3h1V2h1V1h1zm4 4v4h-1v1h-1v1H9V9h1V8h1V7h1V6h1V5h1V4z',
  Stripe: 'M6 0h6v2H7v2h4v1h1v4h-1v1H4V8h5V6H6V5H4V1h2z'
}

function Disk({name}: {name:string}) {
  return <svg viewBox="0 0 32 32" fill="currentColor" shapeRendering="crispEdges" aria-hidden="true">
    <path d="M1 0h30v1h1v28h-1v1h-1v1h-1v1H1v-1H0V1h1z"/>
    <path fill="var(--paper)" d="M4 1h24v16H4zM1 26h2v2H1zm28 0h2v2h-2z"/>
    <path className="disk-ink" fillRule="evenodd" transform="translate(8 3)" d={labels[name]}/>
    <path className="disk-ink" d="M4 14h24v2H4z"/>
    <path fill="var(--paper)" d="M6 21h20v10H6z"/>
    <path d="M7 22h18v9H7z"/>
    <path className="disk-shutter" fill="var(--paper)" fillRule="evenodd" d="M12 22h13v9H12zm7 2v6h4v-6z"/>
  </svg>
}

export default function ProjectBuild({slug,deliverables}: {slug:string,deliverables:string[]}) {
  return <>
    <h2 id="project-stack">
      <svg aria-hidden="true" viewBox="0 0 26 24" fill="currentColor" shapeRendering="crispEdges">
        <path fillRule="evenodd" d="M11 0h4v1h3v1h3v1h3v1h2v3h-2v1h-3v1h-3v1h-3v1h-4v-1H8V9H5V8H2V7H0V4h2V3h3V2h3V1h3zM11 2v1H8v1H5v1H3v1h2v1h3v1h3v1h4V8h3V7h3V6h2V5h-2V4h-3V3h-3V2z"/>
        {[6,12].map(y=><path key={y} transform={'translate(0 '+y+')'} d="M0 4h2V3h2v2H3v1h2v1h3v1h3v1h4V8h3V7h3V6h2V5h-1V3h2v1h2v3h-2v1h-3v1h-3v1h-3v1h-4v-1H8V9H5V8H2V7H0z"/>)}
      </svg>
      Stack
    </h2>
    <ul className="project-disks" role="list" aria-labelledby="project-stack">
      {stacks[slug].map(name=><li key={name}><Disk name={name}/><span>{name}</span></li>)}
    </ul>
    <h2 id="project-built">
      <svg aria-hidden="true" viewBox="0 0 26 26" fill="currentColor" shapeRendering="crispEdges">
        <path fillRule="evenodd" d="M5 4h2V2h4V1h5v1h2v2h2v2h2v2h2v2h2v3h-2v2h-2v2h-3v-2h-2v-2h-2v2h-2v2h-2v2H9v2H7v2H5v2H1v-1H0v-4h2v-2h2v-2h2v-2h2v-2h2v-2h2V8h-2V6H5v1H2V5h3zM10 4h2v2h2v2h2v2h2v2h2v2h1v-2h2v-1h-2V9h-2V7h-2V5h-2V3h-5zM2 21v2h2v-2h2v-2h2v-2h2v-2h2v-2h2v-2h-2v2h-2v2H8v2H6v2H4v2z"/>
      </svg>
      What I built
    </h2>
    <ul className="built-list" role="list" aria-labelledby="project-built">
      {deliverables.map((feature,i)=>{
        const Icon=features[slug]?.[i] ?? Files
        return <li key={feature}><Icon aria-hidden="true"/><span>{feature}</span></li>
      })}
    </ul>
  </>
}
