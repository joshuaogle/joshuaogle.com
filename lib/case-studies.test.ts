import { describe, expect, it } from 'vitest'
import { caseStudyMetadata, featuredCaseStudies, unlistedCaseStudies } from './case-studies'

describe('unlisted case studies', () => {
  it('ask search engines not to index them', () => {
    unlistedCaseStudies.forEach(study => expect(caseStudyMetadata(study).robots).toEqual({ index: false }))
    featuredCaseStudies.forEach(study => expect(caseStudyMetadata(study).robots).toBeUndefined())
  })
})
