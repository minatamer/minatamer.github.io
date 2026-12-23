import {WorkLink} from '@/components/Press'
import {ArrowRight} from 'lucide-react'
export default function NotFound(){
 return <section className="not-found">
  <p>404</p><h1>Page not found</h1>
  <p>This link may be out of date. You can still browse my work.</p>
  <div className="actions"><WorkLink>Projects <ArrowRight/></WorkLink>
  </div>
 </section>
}
