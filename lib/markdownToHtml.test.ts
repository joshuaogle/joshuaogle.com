import { describe, expect, it } from 'vitest'
import { getArticleBySlug, getArticleSlugs } from './api'
import markdownToHtml from './markdownToHtml'

describe('markdownToHtml', () => {
  it.each(getArticleSlugs())('keeps every image in %s', async (slug) => {
    const { content } = getArticleBySlug(slug)
    const written = content.match(/<img |!\[/g) ?? []
    const rendered = (await markdownToHtml(content)).match(/<img /g) ?? []

    expect(rendered).toHaveLength(written.length)
  })
})
