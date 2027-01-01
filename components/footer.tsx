import ReturnToTop from './return-to-top'
import ThemeSwitch from './theme-switch'
import styles from '../styles/components/_footer.module.css'

const Footer = () => {
  return (
    <footer className={styles.container + " centered"}>
      <ReturnToTop />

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
