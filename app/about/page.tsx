import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from 'next/link'
import styles from '@/styles/components/_about.module.css'

export const metadata: Metadata = {
  title: 'About',
  description: 'Joshua Ogle is a Principal Product Designer in Denver with a background in fine art and front-end development.',
}

type RowProps = {
  label: ReactNode
  title?: string
  children: ReactNode
}

// A label in the margin, with a short story or note beside it
const Row = ({ label, title, children }: RowProps) => {
  return (
    <div className={styles.row}>
      <div className={styles.label}>{label}</div>
      <div>
        {title && <h3 className={styles.title}>{title}</h3>}
        <p>{children}</p>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <div className="centered">
      <section>
        <h1>About</h1>
        <p className={styles.lead}>
          I studied painting, learned to code, and ended up designing security tools.
          I live in Denver, Colorado.
        </p>
      </section>

      {/* Headings say what happened rather than stating a principle */}
      <section>
        <h2>A few things I've learned</h2>

        <Row
          label={<Link href="/work/boundary-transparent-sessions">Transparent Sessions</Link>}
          title="The best version was invisible">
          People wanted to open their tools and get to work, without thinking about proxy addresses.
          So we moved the security out of sight.
          One admin told us their users “don't even realize they're using a security tool.”
        </Row>

        <Row
          label={<Link href="/work/boundary-session-recording">Session Recording</Link>}
          title="Our most inventive idea came from a cab ride">
          On the way to the airport, our backend lead and I came up with a waveform
          that shows what happened in a session at a glance.
          It never made it into the product,
          but you can <Link href="/work/boundary-session-recording">still try it</Link>.
        </Row>

        <Row
          label={<Link href="/work/vault">Vault</Link>}
          title="We were wrong about the cloud">
          We expected most customers to move to a managed Vault.
          Then we asked them, and just as many said they would always host it themselves
          to meet compliance rules. We designed for both.
        </Row>

        <Row
          label={<Link href="/work/structure">Structure</Link>}
          title="A design system is mostly meetings">
          Long, noisy ones, with a lot of friendly debate.
          Product roadmaps always came first, so my job was to make it easy for designers
          to contribute whatever time they had. It grew to cover six products.
        </Row>

        <Row
          label={<Link href="/work/armada">Armada</Link>}
          title="We tested it on our own cars">
          When the first GPS trackers were ready, we plugged them in and watched the maps fill in live.
          I still try to get something real in front of people as early as I can.
        </Row>
      </section>

      <section>
        <h2>Outside the case studies</h2>

        <Row label="Art">
          I studied painting at the University of Oklahoma, then graphic art at the
          University of Central Oklahoma, where I earned a Bachelor of Fine Arts.
        </Row>

        <Row label="Code">
          I led front-end development as well as design at Brightbit, the consultancy I co-founded,
          and on client projects at thoughtbot. I built this site too,
          and <a href="https://github.com/joshuaogle/joshuaogle.com">the code is on GitHub</a>.
        </Row>

        <Row label="AI">
          I built Samwise, an agent that works from my own notes.
          It names the note behind every fact and asks before anything leaves my machine.
          Each week it suggests improvements to my bots, and nothing changes until I approve it.
        </Row>

        <Row label="Teaching">
          I love mentoring new designers, especially when it means helping designers get more technical
          or our partners get more creative. I also <Link href="/articles">write about design</Link>.
        </Row>

        <Row label="Contact">
          Email me at <a href="mailto:joshua@joshuaogle.com">joshua@joshuaogle.com</a>,
          find me on <a href="https://linkedin.com/in/joshuaogle">LinkedIn</a>,
          or read my <a href="/files/joshuaogle-resume.pdf">resume</a>.
        </Row>
      </section>
    </div>
  )
}
