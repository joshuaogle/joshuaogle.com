import type { Metadata } from 'next'
import CaseStudyTheme from '@/components/case-study-theme'
import Intro from '@/components/intro'
import LogoStack from '@/components/logo-stack'
import Example from '@/components/example'
import { caseStudyMetadata, getCaseStudy } from '@/lib/case-studies'

const study = getCaseStudy('boundary-transparent-sessions')

export const metadata: Metadata = caseStudyMetadata(study)

export default function TransparentSessionsCaseStudy() {
  return (
    <>
      <CaseStudyTheme theme={study.theme} />

      <Intro
        title={study.title}
        meta={study.meta}
        theme={study.theme}
        logos={<LogoStack study={study} />}
        dek={study.dek}
      />

      <div className="article-body centered">
        <section>
          <div className="section-title">Background</div>
          <h2>The best security is invisible</h2>
          <p>
            Every time people needed a protected resource, they faced the friction
            of launching a client, finding their target, establishing a connection,
            and copying proxy addresses.
          </p>
        </section>

        <section>
          <div className="section-title">The idea</div>
          <h2>Access that just works</h2>
          <p>
            Our vision was ambitious: what if secure access could be so seamless
            that users wouldn't even know they were using it? <mark>Instead of
            building another tool that users have to think about, we could create
            invisible infrastructure that just works</mark>.
          </p>

          <Example
            images={[
              "case-studies/boundary-ts-researchplan.jpg",
              "case-studies/boundary-ts-workflows.png"
            ]}
            caption="Traditional access workflow vs. Transparent Sessions"
          />

          <p>
            The key insight was simple: people didn't want to think about proxy
            addresses or connection protocols. They just wanted to reach their
            tools using familiar URLs. That led us to aliases, simple nicknames
            for targets that work just like regular web addresses.
          </p>

          <Example
            images={["case-studies/boundary-ts-admin.png"]}
            caption="Admin creating an alias for a target"
          />
        </section>

        <section>
          <div className="section-title">Prototyping</div>
          <h2>Making complex things simple</h2>
          <p>
            Implementing this required solving complex technical challenges.
            We needed to hijack DNS resolution to make our aliases work like
            regular domains, which meant careful coordination with other
            enterprise security tools, and compatibility testing with tools
            like ZScaler and Cisco AnyConnect.
          </p>
          <p>
            The networking would take time to build, but the experience needed
            testing now. So I built a prototype that simulated switching between
            apps, and took users through several workflows to see where they
            got stuck.
          </p>

          <Example
            images={["case-studies/boundary-ts-prototype.jpg"]}
            caption="I built a prototype simulating switching between apps"
          />

          <Example
            images={[
              "case-studies/boundary-ts-prototype-section.jpg",
              "case-studies/boundary-ts-prototype-screen.png"
            ]}
            caption="I took users through several workflows to see what they thought"
          />
        </section>

        <section>
          <div className="section-title">Results</div>
          <h2>From complexity to clarity</h2>
          <p>
            Early feedback validated the approach. One tester described aliases
            as "magical," noting how it transformed their daily workflow. Admins
            appreciated how it simplified onboarding, with one sharing that
            "users don't even realize they're using a security tool - they just
            know their stuff works."
          </p>

          <Example
            images={["case-studies/boundary-ts-quotes.jpg"]}
            caption="What people said about aliases in testing"
          />

          <ul>
            <li><strong>100%</strong> thought that aliases were easy to configure and use</li>
            <li><strong>50%</strong> stopped to ask about the <code>-name</code> and <code>-alias</code> flags in <code>alias create</code></li>
            <li><strong>80%</strong> needed more help to know how and where to use aliases</li>
            <li><strong>30%</strong> thought <code>alias.project</code> suffixes would help organize their large org</li>
          </ul>

          <Example
            images={[
              "case-studies/boundary-ts-menubar.jpg",
              "case-studies/boundary-ts-spotlight.png"
            ]}
            caption="We reimagined new form factors that Transparent Sessions enables"
          />

          <Example
            images={["case-studies/boundary-ts-blog.jpg"]}
            caption="Announcement for Transparent Sessions"
          />
        </section>
      </div>
    </>
  )
}
