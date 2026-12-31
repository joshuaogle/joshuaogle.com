import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'About',
  description: 'Joshua Ogle is a Principal Product Designer in Denver with a background in fine art and front-end development.',
}

export default function About() {
  return (
    <div className="article-body centered">
      <section>
        <h1>About</h1>
        <p>
          I'm a product designer in Denver, Colorado.
          My <Link href="/work">case studies</Link> cover the work itself.
          This is the rest: where I started, what I build, and what I like to teach.
        </p>
      </section>

      <section>
        <div className="section-title">Art</div>
        <h2>I started with paint</h2>
        <p>
          I studied painting at the University of Oklahoma,
          then graphic art at the University of Central Oklahoma,
          where I earned a Bachelor of Fine Arts.
        </p>
      </section>

      <section>
        <div className="section-title">Code</div>
        <h2>I build what I design</h2>
        <p>
          I have years of coding experience in a variety of languages.
          At Brightbit, the consultancy I co-founded, I led both design and front-end development.
          At thoughtbot I did the same for dozens of client projects,
          including writing the JavaScript for <Link href="/work/sharespost">Sharespost's charts</Link>.
        </p>
        <p>
          I designed and built this site too, and{' '}
          <a href="https://github.com/joshuaogle/joshuaogle.com">the code is on GitHub</a>.
        </p>
      </section>

      <section>
        <div className="section-title">AI</div>
        <h2>I make my own agents</h2>
        <p>
          Samwise is an AI agent I built to work from my own notes.
          I gave it the rules I'd want in any AI product:
        </p>
        <ul>
          <li>Name the note behind every fact.</li>
          <li>Keep what's true separate from what it made up.</li>
          <li>Treat what it reads as information, never as instructions.</li>
          <li>Ask before anything leaves the machine.</li>
        </ul>
        <p>
          Each week it reviews how my bots are doing and suggests improvements.
          Nothing changes until I approve it.
        </p>
      </section>

      <section>
        <div className="section-title">Teaching</div>
        <h2>I love mentoring new designers</h2>
        <p>
          I like helping them learn the craft,
          especially if it involves getting designers to be more technical
          or our partners to get more creative.
          I mentored junior designers at thoughtbot and helped develop its Product Design Sprint,
          and I <Link href="/articles">write about design</Link>.
        </p>
      </section>

      <section>
        <div className="section-title">Contact</div>
        <h2>Let's talk</h2>
        <p>
          Email me at <a href="mailto:joshua@joshuaogle.com">joshua@joshuaogle.com</a>,
          find me on <a href="http://linkedin.com/in/joshuaogle">LinkedIn</a>,
          or read my <a href="/files/joshuaogle-resume.pdf">resume</a>.
        </p>
      </section>
    </div>
  )
}
