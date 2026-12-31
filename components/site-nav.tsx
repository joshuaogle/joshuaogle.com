'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import styles from '../styles/components/_header.module.css'

const links = [
  { href: '/work', label: 'Work' },
  { href: '/articles', label: 'Writing' },
  { href: '/about', label: 'About' },
]

const SiteNav = () => {
  const pathname = usePathname()

  return (
    <nav className={styles.nav} aria-label="Main">
      {links.map(({ href, label }) => (
        <Link
          key={href}
          href={href}
          className={styles.navLink}
          // A case study or article marks its section, not just the section's own page
          aria-current={pathname === href ? 'page' : pathname.startsWith(`${href}/`) ? 'true' : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  )
}

export default SiteNav
