import type { Metadata } from 'next'
import CaseStudies from '@/components/case-studies'

export const metadata: Metadata = {
  title: 'All case studies',
  description: 'Every product design case study by Joshua Ogle, from HashiCorp Vault and Boundary to consulting work.',
}

export default function Work() {
  return <CaseStudies all />
}
