import Image from 'next/image'
import Link from 'next/link'
import styles from '../styles/components/_identity.module.css'

// Joshua's picture and name in the header of every page, which also lead home
const Identity = () => {
  return (
    <Link href="/" className={styles.identity} aria-label="Joshua Ogle, home">
      <span className={styles.portraitContainer} data-ripple-origin>
        <Image
          src="/images/portrait.png"
          height="512"
          width="512"
          alt=""
          className={styles.portrait}
          sizes="48px"
          priority
        />
      </span>
      <span className={styles.text}>
        <span className={styles.name}>Joshua Ogle</span>
        <span className={styles.title}>Product Designer</span>
      </span>
    </Link>
  )
}

export default Identity
