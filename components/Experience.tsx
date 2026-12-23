import {ArrowUpRight,PanelsTopLeft,Database,AudioLines,CloudCog,Languages} from 'lucide-react'
import {GeistSerifRegular} from 'geist/font/serif/regular'
import {GeistMono} from 'geist/font/mono'
import CvPreview from './CvPreview'
import {Location,Social} from '@/components/Chrome'
import {profile} from '@/content/site'
import repos from '@/content/repositories.json'
const experience=[
  {role:'Full-Stack Software Engineer',where:'Independent · Upwork',when:'Oct 2025 – Present',
    text:'I build web and mobile apps for international clients. My work covers responsive interfaces, REST APIs, AI tools and payment integrations. I show clients working features early so they can give feedback before launch. I test complete workflows, deploy the app and set up the client’s domain before handoff.'},
  {role:'Full-Stack Developer',where:'O-Projects',when:'Jun 2023 – Nov 2024',
    text:'I built React interfaces and PHP/Laravel APIs across multiple projects. I integrated Stripe, Paymob and Opayo for payments and Twilio for messaging. I also ran manual QA and automated tests with Appium and Selenium.'}
]
const stack=[
  {name:'Web & mobile',icon:PanelsTopLeft,items:['TypeScript','React','Next.js','React Native','Flutter','Three.js']},
  {name:'Backend & data',icon:Database,items:['Python','FastAPI','Node.js','Express','PHP','Laravel','PostgreSQL','MongoDB']},
  {name:'AI & media',icon:AudioLines,items:['OpenAI','Gemini','LlamaIndex','ElevenLabs','FFmpeg']},
  {name:'Infrastructure & QA',icon:CloudCog,items:['Google Cloud Run','Docker','Kubernetes','Git','Appium','Selenium']}
]
export default function Experience(){
  const thesis=repos.find(p=>p.name.startsWith('Navigation-App'))!
  return <article className={['resume',GeistMono.variable,GeistSerifRegular.variable].join(' ')}>
    <div className="print-identity"><h1>Mina Tamer</h1><p className="role">Full-stack software engineer</p><Location/></div>
    <div className="cv-social"><a href={'mailto:'+profile.email}>{profile.email}</a><Social/></div>
    <section id="experience" className="career" aria-labelledby="career-heading">
      <div className="section-row">
        <h2 id="career-heading">Work history</h2>
        <CvPreview/>
      </div>
      <ol className="timeline">
        {experience.map(job=><li key={job.where}>
          <div className="job-date">{job.when}</div>
          <div className="job-details">
            <h3>{job.role}</h3>
            <div className="employer">{job.where}</div>
            <p>{job.text}</p>
          </div>
        </li>)}
      </ol>
    </section>

    <section id="education" className="education" aria-labelledby="education-heading">
      <h2 id="education-heading">Education</h2>
      <div className="studies">
        <div className="degree">
          <div className="study-label"><span aria-hidden="true" className="guc-symbol"/>Graduated Jun 2025</div>
          <h3>German University <span>in Cairo</span></h3>
          <p>Computer Science and Engineering (MET)</p>
          <p className="gpa"><strong>GPA 1.23</strong> · Excellent on the German grading scale</p>
        </div>
        <div className="thesis">
          <div className="study-label"><span>Bachelor’s thesis</span><span className="grade">A+</span><span className="study-date">Feb – Jun 2024</span></div>
          <h3><a href={thesis.source} target="_blank" rel="noreferrer">Navigation app for visually impaired <span>people <ArrowUpRight size={18}/></span></a></h3>
          <p>I reviewed over 40 research papers and built a React Native app with a Python and Flask backend. The app combines YOLO object detection, voice commands and the phone camera to help people navigate.</p>
        </div>
      </div>
    </section>

    <section id="skills" className="capabilities" aria-labelledby="skills-heading">
      <h2 id="skills-heading">Skills</h2>
      <div className="skill-groups">
        {stack.map(({name,icon:Icon,items})=><div key={name}>
          <h3><Icon size={20} aria-hidden="true"/>{name}</h3>
          <ul>{items.map(term=><li key={term}>{term}</li>)}</ul>
        </div>)}
      </div>
      <div className="languages">
        <h3><Languages size={19} aria-hidden="true"/>Languages</h3>
        <dl>
          {[
            ['Arabic','Native'],
            ['English','Fluent'],
            ['French','Low-intermediate'],
            ['German','Low-intermediate']
          ].map(([name,level])=><div key={name}>
            <dt>{name}</dt>
            <dd>{level}</dd>
          </div>)}
        </dl>
      </div>
    </section>
    <div className="print-url">Projects and demos · minatamer.com</div>
  </article>
}
