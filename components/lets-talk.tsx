'use client'

import { useEffect, useRef, useState } from 'react'
import { ChatBubbleOvalLeftIcon, CheckIcon, ChevronDownIcon, DocumentDuplicateIcon } from '@heroicons/react/24/outline'
import LocalTime from './local-time'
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
// closed, so search engines and AI tools can still read the links.
const LetsTalk = () => {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const button = useRef<HTMLButtonElement>(null)

  // While it's open, Escape or a click or focus anywhere else closes it
  useEffect(() => {
    if (!open) return
    const onLeave = (event: Event) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false)
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      button.current?.focus()
    }
    document.addEventListener('pointerdown', onLeave)
    document.addEventListener('focusin', onLeave)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onLeave)
      document.removeEventListener('focusin', onLeave)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={root} className={styles.container}>
      <button
        ref={button}
        type="button"
        className={styles.button}
        onClick={() => setOpen(!open)}
        aria-label="Let's talk"
        aria-expanded={open}
        aria-controls="lets-talk">
        <ChatBubbleOvalLeftIcon className={styles.chat} aria-hidden="true" />
        <span className={styles.buttonText}>Let's talk</span>
        <ChevronDownIcon className={styles.chevron} aria-hidden="true" />
      </button>

      <div id="lets-talk" className={styles.panel} hidden={!open}>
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
      </div>
    </div>
  )
}

export default LetsTalk
