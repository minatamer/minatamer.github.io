import CvPreview from './CvPreview'
import {CodeLink} from './PublicCode'
import {Stamp} from './Stamp'
import {Terminal, Briefcase, GraduationCap, ThesisBook} from './CareerMarks'
import '@/app/timeline.css'

const experience=[
  {role:'Full-Stack Software Engineer',where:'Independent · Upwork',mark:<Terminal/>,
    when:<><time dateTime="2025-10">Oct 2025</time> – <span>Present</span></>,
    paragraphs:[
      'I lead web and mobile projects for international clients, handling both engineering and project management. I define the scope with each client, set milestones and manage the delivery schedule. I show clients working features early so their feedback shapes what I build next.',
      'I design the system architecture and responsive user interfaces, build the frontend and REST APIs, and integrate AI tools and payments. Before handoff, I test complete workflows, deploy the app and configure the client’s domain.'
    ]},
  {role:'Full-Stack Developer',where:'O-Projects',mark:<Briefcase/>,
    when:<><time dateTime="2023-06">Jun 2023</time> – <time dateTime="2024-11">Nov 2024</time></>,
    paragraphs:['I built React interfaces and PHP/Laravel APIs across multiple projects. I integrated Stripe, Paymob and Opayo for payments and Twilio for messaging. I also ran manual QA and automated tests with Appium and Selenium.']}
]
const stack=[
  {name:'Web & mobile',icon:'devices',items:['TypeScript','React','Next.js','React Native','Flutter','Three.js']},
  {name:'Backend & data',icon:'data',items:['Python','FastAPI','Node.js','Express','PHP','Laravel','PostgreSQL','MongoDB']},
  {name:'AI & media',icon:'signal',items:['OpenAI','Gemini','LlamaIndex','ElevenLabs','FFmpeg']},
  {name:'Infrastructure & QA',icon:'cloud',items:['Google Cloud Run','Docker','Kubernetes','Git','Appium','Selenium']}
] as const

export default function Experience(){
  return <>
    <section id="experience" className="section" aria-labelledby="career-heading">
      <div className="title"><h2 id="career-heading">Work history</h2><CvPreview/></div>
      <ol className="timeline" role="list">
        {experience.map(job=><li key={job.where}>
          <div className="job-date">{job.when}</div>
          <div className="job-marker" aria-hidden>{job.mark}</div>
          <div className="job-details">
            <h3>{job.role}</h3>
            <b>{job.where}</b>
            {job.paragraphs.map(text=><p key={text}>{text}</p>)}
          </div>
        </li>)}
      </ol>
    </section>
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="title"><h2 id="education-heading">Education</h2></div>
      <div className="entry">
        <small><GraduationCap/>Graduated Jun 2025</small>
        <div>
          <h3><span aria-hidden className="guc-symbol"/>German University in Cairo</h3>
          <p>Computer Science and Engineering (MET)</p>
          <b>GPA 1.23 · Excellent on the German grading scale</b>
        </div>
      </div>
      <div className="entry">
        <small><ThesisBook/>Thesis · A+</small>
        <div>
          <h3>Navigation app for visually impaired people</h3>
          <p>I reviewed over 40 research papers and built a React Native app with a Python and Flask backend. The app combines YOLO object detection, voice commands and the phone camera to help people navigate.</p>
          <CodeLink thesis/>
        </div>
      </div>
    </section>
    <section id="skills" className="section"><div className="title"><h2>Skills</h2></div>
      <div className="skills">{stack.map(({name,icon,items})=><div className="capability" key={name}><Stamp name={icon}/><h3>{name}</h3><p>{items.join(', ')}</p></div>)}</div>
      <div className="capability language-title"><Stamp name="languages"/><h3>Languages</h3></div>
      <div className="skills langs">
        {[['Arabic','Native'],['English','Fluent'],['French','Low-intermediate'],['German','Low-intermediate']].map(([name,level])=><div key={name}><b>{name}</b><p>{level}</p></div>)}
      </div>
    </section>
  </>
}
