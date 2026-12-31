import { describe, expect, it } from 'vitest'
import { caseStudies, recentCaseStudies } from './case-studies'

describe('case study order', () => {
  it('is newest first, so the home page shows the latest', () => {
    const dates = caseStudies.map(study => Number(study.meta.date))
    expect(dates).toEqual([...dates].sort((a, b) => b - a))
    expect(recentCaseStudies).toEqual(caseStudies.slice(0, 3))
  })
})
