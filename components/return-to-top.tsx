'use client'

import { usePathname } from 'next/navigation'
import { ArrowUpIcon } from '@heroicons/react/24/outline'
import styles from '../styles/components/_footer.module.css'

// On every page but the home page, which is short enough without it
const ReturnToTop = () => {
  if (usePathname() === '/') {
    return null
  }

  // Browsers treat #top as the top of the page
  return (
    <a href="#top" className={styles.returnToTop}>
      <ArrowUpIcon aria-hidden="true" />
      Return to top
    </a>
  )
}

export default ReturnToTop
