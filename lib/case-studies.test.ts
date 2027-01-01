import { describe, expect, it } from 'vitest'
import { caseStudies, homeCaseStudies } from './case-studies'
import { contrast, parseColor } from './color'

// The darker end of the light theme's paper (--neutral-200)
const LIGHT_PAPER = parseColor('#F0EEEB')

describe('case studies', () => {
  it('are listed newest first', () => {
    const dates = caseStudies.map(study => Number(study.meta.date))
    expect(dates).toEqual([...dates].sort((a, b) => b - a))
  })

  it('on the home page are all in the full list', () => {
    homeCaseStudies.forEach(study => expect(caseStudies).toContain(study))
  })

  it.each(caseStudies.map(study => [study.slug, study.theme] as const))('%s has a title that reads on light paper', (_, theme) => {
    // Titles are large text, which needs 3:1
    expect(contrast(parseColor(theme.colorSecondary ?? theme.colorPrimary), LIGHT_PAPER)).toBeGreaterThanOrEqual(3)
  })
})
