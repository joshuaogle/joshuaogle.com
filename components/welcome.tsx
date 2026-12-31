import Link from 'next/link'
import styles from '../styles/components/_welcome.module.css'

// A short introduction, so the work starts on the first screen. It reads as one headline;
// only the first sentence is the page's h1.
const Welcome = () => {
  return (
    <div className={styles.intro + " centered"}>
      <h1>
        Hi, I'm Joshua, a Principal Product Designer for security infrastructure and developer tools
        at HashiCorp, an IBM company.
      </h1>{' '}
      <p>
        I'm the lead designer on our biggest project and set the design practices for the whole
        suite, including <Link href="/work/vault">Vault</Link> and{' '}
        <Link href="/work/boundary-session-recording">Boundary</Link>.
      </p>
    </div>
  )
}

export default Welcome
