import type { ReactNode } from 'react'
import Footer from './Footer'
import Nav, { type NavPage } from './Nav'

/** Every page: the nav, its content, the footer */
export default function SiteLayout({ page, children }: { page: NavPage; children: ReactNode }) {
  return (
    <>
      <Nav page={page} />
      <main>{children}</main>
      <Footer />
    </>
  )
}
