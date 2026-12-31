import Image from 'next/image'
import Link from 'next/link'
import { Status } from './denver-clock'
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
        <h1 className={styles.name}>Joshua Ogle</h1>
      </div>

      <p className={styles.tagline}>
        Hi, I'm Joshua.<br />
        Principal Product Designer for security infrastructure and developer tools.
      </p>
      <p className={styles.detail}>
        At HashiCorp, an IBM company, I'm the lead designer on our suite's biggest project,
        and I set the standards that keep <Link href="/work/vault">Vault</Link>,{' '}
        <Link href="/work/boundary-session-recording">Boundary</Link> and the rest consistent.
      </p>
    </header>
  )
}

export default Welcome
