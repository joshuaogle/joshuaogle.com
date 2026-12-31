import Link from 'next/link'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import { caseStudies, homeCaseStudies } from '../lib/case-studies'
import CaseStudiesSketch from './case-studies-sketch'
import CaseStudyGrid from './case-study-grid'
import SketchbookCover from './sketchbook-cover'
import styles from '../styles/components/_case-studies.module.css'

type Props = {
  // Every case study, as a page of its own (/work), instead of the home page's three
  all?: boolean
}

const CaseStudies = ({ all = false }: Props) => {
  const Heading = all ? 'h1' : 'h2'
  return (
    <section className="centered" aria-labelledby="case-studies-title">
      <CaseStudiesSketch>
        <Heading id="case-studies-title" className={styles.heading} data-sketch-id="heading">
          {all ? 'All case studies' : 'Case studies'}
        </Heading>
        <CaseStudyGrid>
          {(all ? caseStudies : homeCaseStudies).map((study) => (
            <SketchbookCover key={study.slug} study={study} />
          ))}
        </CaseStudyGrid>
      </CaseStudiesSketch>
      {!all && (
        <Link href="/work" className={styles.allLink}>
          All case studies
          <ArrowRightIcon aria-hidden="true" />
        </Link>
      )}
    </section>
  )
}

export default CaseStudies
