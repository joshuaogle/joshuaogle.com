import { ArrowUpIcon } from '@heroicons/react/24/outline'
import ThemeSwitch from './theme-switch'
import styles from '../styles/components/_footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.container + " centered"}>
      {/* Browsers treat #top as the top of the page */}
      <a href="#top" className={styles.returnToTop}>
        <ArrowUpIcon aria-hidden="true" />
        Return to top
      </a>

      <div className={styles.row}>
        <small className={styles.copyright}>
          &copy;
          All rights reserved.
          &nbsp;
          Made in Colorado.
        </small>

        <ThemeSwitch />
      </div>
    </footer>
  )
}

export default Footer
