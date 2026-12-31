import Link from 'next/link'
import styles from '../styles/components/_welcome.module.css'

// A short introduction, so the work starts on the first screen. It reads as one headline;
// only the first sentence is the page's h1.
const Welcome = () => {
  return (
    <div className={styles.intro}>
      <h1>
        Hi, I'm Joshua, a Principal Product Designer for security infrastructure and developer tools.
      </h1>{' '}
      <p>
        At HashiCorp, an IBM company, I'm the lead designer on our suite's biggest project,
        and I set the standards that keep <Link href="/work/vault">Vault</Link>,{' '}
        <Link href="/work/boundary-session-recording">Boundary</Link> and the rest consistent.
      </p>
    </div>
  )
}

export default Welcome
