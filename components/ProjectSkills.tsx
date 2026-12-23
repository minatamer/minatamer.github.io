import {
  Bot, Box, BrainCircuit, Braces, Cloud, CodeXml, FilePenLine, FileSearch,
  FileType, Layers, LayoutTemplate, Network, PanelsTopLeft, PenTool, Plug,
  Server, SquareTerminal, type LucideIcon
} from 'lucide-react'

const marks: Record<string, LucideIcon> = {
  'AI Chatbot': Bot,
  'Retrieval Augmented Generation': FileSearch,
  'API Integration': Plug,
  'Full-Stack Development': Layers,
  'Python': SquareTerminal,
  'Next.js': PanelsTopLeft,
  'TypeScript': FileType,
  'OpenAI API': Network,
  'Node.js': Server,
  'Google Cloud Platform': Cloud,
  'WordPress': FilePenLine,
  'Elementor': LayoutTemplate,
  'Web Development': CodeXml,
  'UX & UI Design': PenTool,
  'Three.js': Box,
  'AI Model Integration': BrainCircuit
}

export default function ProjectSkills({skills}: {skills: string[]}) {
  return <>
    <h2 className="skill-folder" id="project-skills">
      <svg aria-hidden="true" viewBox="0 0 26 20" fill="currentColor" shapeRendering="crispEdges">
        <path d="M0 2h2V0h8v2h2v1h8v2h2v3h4v4h-1v3h-1v3h-2v2H1v-2H0z"/>
        <path fill="var(--paper)" d="M2 2h7v2h2v1h9v3H5v2H4v3H3v3H2zm4 8h18v1h-1v3h-1v3h-1v1H4v-2h1v-3h1z"/>
      </svg>
      Skills
    </h2>
    <ul className="skill-tree" role="list" aria-labelledby="project-skills">
      {skills.map(skill=>{
        const Icon=marks[skill] ?? Braces
        return <li key={skill}><Icon aria-hidden="true"/><span>{skill}</span></li>
      })}
    </ul>
  </>
}
