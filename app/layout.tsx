import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { Header, Footer, Skip } from '@/components/Chrome'
import { profile } from '@/content/site'
import { pictures } from '@/content/pictures'
import './globals.css'
import './refresh.css'
import './surface.css'
import './dialog.css'
import './experience.css'
import './motion.css'
import './cv.css'
import './profile.css'
import './repositories.css'
import './glass.css'
import LiquidLight from '@/components/LiquidLight'

export const metadata: Metadata = {
  metadataBase: new URL(profile.origin),
  title: { default: 'Mina Tamer · Full-Stack Software Engineer', template: '%s · Mina Tamer' },
  description: 'Mina Tamer, a full-stack software engineer in Cairo building web and mobile apps with React, Next.js, Python and AI integrations.',
  openGraph: { siteName: 'Mina Tamer', images: [pictures['media/mina.jpg'].src] },
}
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-theme="dark" className={GeistSans.variable}>
    <body id="top">
      <LiquidLight/>
      <Skip/>
      <Header />
      <main id="main" className="wrap">{children}</main>
      <Footer />
    </body>
  </html>
}
