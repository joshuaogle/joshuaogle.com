import BackLink from './back-link'
import LetsTalk from './lets-talk'
import SiteNav from './site-nav'
import styles from '../styles/components/_header.module.css'

const Header = () => {
  return (
    <header className={styles.header}>
      <BackLink />
      <SiteNav />
      <LetsTalk />
    </header>
  )
}

export default Header
