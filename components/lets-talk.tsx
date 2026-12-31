'use client'

import { useEffect, useState } from 'react'
import { Popover, PopoverButton, PopoverPanel } from '@headlessui/react'
import { CheckIcon, ChevronDownIcon, DocumentDuplicateIcon } from '@heroicons/react/24/outline'
import { LocalTime } from './denver-clock'
import IconGithub from '../public/images/icon-github.svg'
import IconMastodon from '../public/images/icon-mastodon.svg'
import IconDribbble from '../public/images/icon-dribbble.svg'
import IconLinkedIn from '../public/images/icon-linkedin.svg'
import styles from '../styles/components/_lets-talk.module.css'

const EMAIL = 'joshua@joshuaogle.com'

const socialLinks = [
  { label: 'LinkedIn', icon: IconLinkedIn, href: 'http://linkedin.com/in/joshuaogle' },
  { label: 'GitHub', icon: IconGithub, href: 'http://github.com/joshuaogle' },
  { label: 'Dribbble', icon: IconDribbble, href: 'http://dribbble.com/joshuaogle' },
  { label: 'Mastodon', icon: IconMastodon, href: 'https://mastodon.social/@joshuaogle' },
]

const CopyEmail = () => {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const id = setTimeout(() => setCopied(false), 2000)
    return () => clearTimeout(id)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
    } catch {
      // The clipboard can be blocked; the address is still there to select
    }
  }

  const Icon = copied ? CheckIcon : DocumentDuplicateIcon
  return (
    <>
      <button type="button" className={styles.copy} onClick={copy} aria-label="Copy email address" title="Copy email address">
        <Icon aria-hidden="true" />
      </button>
      <span role="status" className="sr-only">{copied ? 'Email address copied' : ''}</span>
    </>
  )
}

// Every way to get in touch, from the header. The panel stays in the HTML while it's
// closed (unmount={false}), so search engines and AI tools can still read the links.
const LetsTalk = () => {
  return (
    <Popover className={styles.container}>
      <PopoverButton className={styles.button} aria-label="Let's talk">
        <span aria-hidden="true">👋</span>
        <span className={styles.buttonText}>Let's talk</span>
        <ChevronDownIcon className={styles.chevron} aria-hidden="true" />
      </PopoverButton>

      <PopoverPanel unmount={false} className={styles.panel}>
        <div className={styles.email}>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <CopyEmail />
        </div>
        {socialLinks.map(({ label, icon: Icon, href }) => (
          <a key={label} className={styles.link} href={href} target="_blank" rel="noopener noreferrer">
            <Icon aria-hidden="true" />
            {label}
          </a>
        ))}
        <p className={styles.time}><LocalTime /></p>
      </PopoverPanel>
    </Popover>
  )
}

export default LetsTalk
