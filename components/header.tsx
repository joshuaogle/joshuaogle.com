import Identity from './identity'
import LetsTalk from './lets-talk'
import SiteNav from './site-nav'
import styles from '../styles/components/_header.module.css'

const Header = () => {
  return (
    <header className={styles.header}>
      <Identity />
      <SiteNav />
      <LetsTalk />
    </header>
  )
}

export default Header
