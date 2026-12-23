import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Header, Footer, SkipLink, ScrollInk } from '@/components/Press'
import { ReposProvider } from '@/components/GitHubData'
import { profile } from '@/content/site'
import './workstation.css'
import './silhouettes.css'
import './prints.css'
import './cv.css'
import './type.css'
import './bio.css'
import './screens.css'
import './handheld.css'

export const metadata: Metadata = {
  metadataBase: new URL(profile.origin),
  title: { default: 'Mina Tamer · Full-Stack Software Engineer', template: '%s · Mina Tamer' },
  description: 'Mina Tamer, a full-stack software engineer in Cairo building web and mobile apps with React, Next.js, Python and AI integrations.',
  openGraph: { siteName: 'Mina Tamer' },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth" className={GeistSans.variable+' '+GeistMono.variable} suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{__html:"try{if(localStorage.getItem('mt.ink')==='dark')document.documentElement.dataset.mode='dark'}catch{}"}} /></head>
    <body id="top">
      <SkipLink/>
      <ScrollInk/>
      <ReposProvider><div className="wrap">
        <Header/>
        <main id="main">{children}</main>
        <Footer/>
      </div></ReposProvider>
    </body>
  </html>
}
