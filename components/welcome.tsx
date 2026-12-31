import styles from '../styles/components/_welcome.module.css'

// A short introduction, so the work starts on the first screen. It reads as one headline;
// only the first sentence is the page's h1.
const Welcome = () => {
  return (
    <div className={styles.intro + " centered"}>
      <h1>
        <span className={styles.wave} aria-hidden="true">👋</span> Hi, I'm Joshua, a Principal Product Designer for security infrastructure and developer tools
        at HashiCorp, an IBM company.
      </h1>{' '}
      <p>I'm making the cloud a safer place to live.</p>
    </div>
  )
}

export default Welcome
