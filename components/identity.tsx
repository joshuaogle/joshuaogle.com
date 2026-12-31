import Image from 'next/image'
import Link from 'next/link'
import { Status } from './denver-clock'
import styles from '../styles/components/_identity.module.css'

// Joshua's picture and name in the header of every page, which also lead home
const Identity = () => {
  return (
    <Link href="/" className={styles.identity} aria-label="Joshua Ogle, home">
      <span className={styles.portraitContainer} data-ripple-origin>
        <Image
          src="/images/portrait.png"
          height="1200"
          width="1200"
          alt=""
          className={styles.portrait}
          sizes="48px"
          priority
        />
        <Status />
      </span>
      <span className={styles.name}>Joshua Ogle</span>
    </Link>
  )
}

export default Identity
