import { remark } from 'remark'
import html from 'remark-html'
import remarkFrontmatter from 'remark-frontmatter'

export default async function markdownToHtml(markdown: string) {
  const result = await remark()
    .use(remarkFrontmatter)
    // The articles are our own and use HTML for images, quotes and code samples, which the default strips out
    .use(html, { sanitize: false })
    .process(markdown)
  return result.toString()
}
