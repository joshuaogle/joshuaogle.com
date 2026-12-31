import BackLink from './back-link'
import SiteNav from './site-nav'
import styles from '../styles/components/_header.module.css'

const Header = () => {
  return (
    <header className={styles.header}>
      <BackLink />
      <SiteNav />

      <a
        className={styles.headerButton}
        href="mailto:joshua@joshuaogle.com"
        aria-label="Let's talk">
        👋 <span className={styles.headerButtonText}>Let's talk</span>
      </a>
    </header>
  )
}

export default Header
