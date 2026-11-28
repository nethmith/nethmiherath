import type { Metadata } from 'next'
import { Manrope, JetBrains_Mono } from 'next/font/google'
import { links } from '@/lib/data'
import './globals.css'

const f1 = Manrope({ subsets: ['latin'], variable: '--f1' })
const f2 = JetBrains_Mono({ subsets: ['latin'], variable: '--f2' })
const site = (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, '')
const title = 'Nethmi Herath | Software Engineer, Web Developer and QA'
const description = 'Nethmi Herath is a software engineering undergraduate at SLIIT and a web developer building React and Next.js apps, with research on cost-aware AI agents for cloud incident response.'
const profiles = [links.github, links.linkedin, links.medium, links.youtube, links.instagram, links.facebook]

export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: title, template: '%s | Nethmi Herath' },
  description,
  keywords: ['Nethmi Herath', 'Nethmi Herath portfolio', 'Nethmi Herath software engineer', 'Nethmi Herath SLIIT', 'software engineer Sri Lanka', 'web developer Sri Lanka', 'React developer', 'Next.js developer', 'QA engineer'],
  authors: [{ name: 'Nethmi Herath', url: site }],
  creator: 'Nethmi Herath',
  alternates: { canonical: '/' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1 } },
  openGraph: { title, description, url: '/', siteName: 'Nethmi Herath', type: 'website', locale: 'en_US', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Nethmi Herath, Software Engineer' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/og.png'] },
  verification: { google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION },
}

const ld = JSON.stringify({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person', '@id': site + '/#person', name: 'Nethmi Herath', url: site, image: site + '/portrait.webp',
      jobTitle: 'Web Developer and Software Engineer', email: 'mailto:' + links.email,
      worksFor: { '@type': 'Organization', name: 'Coloxo Labs' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Sri Lanka Institute of Information Technology' },
      knowsAbout: ['Web development', 'React', 'Next.js', 'TypeScript', 'Software testing', 'AI agents'],
      sameAs: profiles,
    },
    { '@type': 'WebSite', '@id': site + '/#website', url: site, name: 'Nethmi Herath', publisher: { '@id': site + '/#person' } },
  ],
})
const themeInit = "try{var t=localStorage.getItem('th');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}"

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${f1.variable} ${f2.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ld }} />
      </head>
      <body>{children}</body>
    </html>
  )
}
