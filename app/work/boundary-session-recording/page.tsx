import type { Metadata } from 'next'
import CaseStudyTheme from '@/components/case-study-theme'
import Intro from '@/components/intro'
import LogoStack from '@/components/logo-stack'
import Example from '@/components/example'
import SessionWaveform from '@/components/session-waveform'
import { caseStudyMetadata, getCaseStudy } from '@/lib/case-studies'

const study = getCaseStudy('boundary-session-recording')

export const metadata: Metadata = caseStudyMetadata(study)

export default function SessionRecordingCaseStudy() {
  return (
    <>
      <CaseStudyTheme theme={study.theme} />

      <Intro
        title={study.title}
        meta={study.meta}
        theme={study.theme}
        logos={<LogoStack study={study} />}
        dek={study.dek}
        result={study.result}
      />

      <div className="article-body centered">
        <Example
          images={["case-studies/boundary-sr-playback.jpg"]}
          caption="Session Recording: playing back a recorded SSH session, with its details"
        />

        <section>
          <div className="section-title">Background</div>
          <h2>Access was only half the problem</h2>
          <p>
            Boundary had established itself as a powerful solution for secure access
            to dynamic infrastructure. But security teams still relied on separate tools
            to see how that access was being used, which some of our biggest customers required.
          </p>
        </section>

        <section>
          <div className="section-title">My role</div>
          <h2>Elevating design's impact</h2>
          <p>
            When I joined Boundary in 2021, the product was being run primarily
            by Engineering and Product Management, with design notably absent from strategic planning.
            I worked to elevate design's role, ensuring we had an equal voice in roadmap
            planning and strategy discussions. As the team grew from one to three designers,
            I implemented a philosophy I've used successfully in early-stage design teams:
            developing broad product knowledge before specializing.
          </p>
          <p>
            This approach proved particularly valuable for complex features like session recording.
            Each designer could contribute meaningful feedback across the entire user journey,
            having deep context about both access workflows and security requirements.
            We became equal partners in the Boundary Leadership Team (BLT 🥪), helping shape
            not just design execution but product strategy and direction.
          </p>
          <h3>What I did</h3>
          <ul>
            <li>Product strategy and roadmapping, as an equal partner with Product and Engineering</li>
            <li>Mentoring new designers as the team grew from one to three</li>
            <li>The research plan for Session Recording</li>
          </ul>
          <h3>With my partners</h3>
          <ul>
            <li>Backend lead: the waveform timeline concept</li>
            <li>Engineering: a recording file format that survives dropped sessions</li>
          </ul>
        </section>

        <section>
          <div className="section-title">Research and design</div>
          <h2>Understanding investigation workflows</h2>
          <p>
            We saw an opportunity to expand Boundary's role beyond basic access management
            through conversations with customers and market analysis. If this feature
            existed but was difficult to use, that would create a significant hurdle in
            getting teams to take security seriously.
          </p>
          <p>
            Rather than simply matching competitor features, we needed to understand the
            complex needs of incident response teams. I developed a comprehensive research plan
            combining qualitative interviews and detailed metrics. We conducted several major
            studies throughout the year, carefully crafting interview questions to dig deep
            into specific features while gathering broader insights about security workflows.
          </p>

          <Example
            images={["case-studies/boundary-sr-researchplan.jpg"]}
            caption="Research synthesis and journey mapping"
          />

          <p>
            Our research revealed how incident response teams work like detectives, following
            trails of activity across their infrastructure. They need to expand their investigation
            by examining other targets that share credentials, tracing user activities across
            systems, and analyzing patterns that might indicate a breach. Most critically, they
            need to correlate seemingly unrelated events that could reveal a larger security
            incident. These insights pushed our strategy <mark>beyond basic recording functionality
            to build tools supporting sophisticated investigation workflows</mark>.
          </p>

          <Example
            images={["case-studies/boundary-sr-recordingfile.png"]}
            caption="I worked with engineering team on a new recording file format"
          />

          <p>
            We would also need a new recording file format,
            based on the SSH protocol which is highly detailed
            and convoluted. We needed to be able to recover the recording
            even if disconnected in the middle of a session.
            There are a lot of things that can go wrong during
            SSH sessions and we needed to handle them gracefully
            and explain to the users what happened and support playback
            for partial recordings when possible. I helped with these discussions
            to think through edge cases and learn more about the SSH spec.
          </p>

          <p>
            Sometimes the best design solutions come from unexpected moments. During a cab ride
            to the airport after an offsite meeting, our backend lead and I found ourselves
            brainstorming ways to help users identify patterns in session activity.
            That conversation led to our most innovative idea: a waveform timeline
            that shows what happened during a session at a glance, so investigators
            could move quickly and find related patterns. It didn’t make it into the
            product, but you can try a working sketch of it here.
          </p>

          <SessionWaveform />

          <Example
            video="case-studies/boundary-sr-recording.mp4"
            caption="Session Recording in action"
          />
        </section>

        <section>
          <div className="section-title">Results</div>
          <h2>A deal leader for HashiCorp</h2>
          <p>
            Session Recording transformed Boundary's market position, helping us
            achieve recognition in Gartner's PAM category. We attracted major enterprise
            customers including several big banks and organizations like Takeda Pharmaceuticals
            and DuckDuckGo. Boundary became a "deal leader" for HashiCorp's product suite:
            its approachable design made it an entry point for teams just starting
            with dynamic infrastructure, who might not yet need Vault or Terraform.
          </p>

          <Example
            images={[
              "case-studies/boundary-sr-blog.jpg",
              "case-studies/boundary-sr-rdp.png"
            ]}
            caption="The Session Recording announcement, and RDP support, which came next"
          />
        </section>
      </div>
    </>
  )
}
