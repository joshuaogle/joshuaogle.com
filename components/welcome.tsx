import Image from 'next/image'
import Link from 'next/link'
import { LocalTime, Status } from './denver-clock'
import styles from '../styles/components/_welcome.module.css'

// A short introduction, so the work starts on the first screen
const Welcome = () => {
  return (
    <header className={styles.header}>
      <div className={styles.person}>
        <div className={styles.portraitContainer}>
          <Image
            src="/images/portrait.png"
            height="1200"
            width="1200"
            alt=""
            className={styles.portrait}
            sizes="64px"
            priority
          />
          <Status />
        </div>
        <div>
          <h1 className={styles.name}>Joshua Ogle</h1>
          <LocalTime />
        </div>
      </div>

      <p className={styles.tagline}>
        Principal Product Designer for security infrastructure and developer tools.{' '}
        <span className={styles.detail}>
          I set design direction across <Link href="/work/vault">Vault</Link> and{' '}
          <Link href="/work/boundary-session-recording">Boundary</Link> at HashiCorp, an IBM company.
        </span>
      </p>
    </header>
  )
}

export default Welcome
