import React from 'react'

/**
 * Minimal markdown renderer for LLM-produced travel plans.
 * Supports: ##/### headings, **bold**, *italic*, - / • / numbered lists,
 * paragraphs and --- separators. Not a full CommonMark implementation.
 */

function renderInline(text, keyPrefix) {
  // bold **x**, italic *x*, `code`
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g)
  return parts.map((p, i) => {
    const key = `${keyPrefix}-${i}`
    if (p.startsWith('**') && p.endsWith('**'))
      return <strong key={key} className="font-semibold text-navy">{p.slice(2, -2)}</strong>
    if (p.startsWith('*') && p.endsWith('*') && p.length > 2)
      return <em key={key}>{p.slice(1, -1)}</em>
    if (p.startsWith('`') && p.endsWith('`'))
      return <code key={key} className="rounded bg-navy/5 px-1.5 py-0.5 text-[0.85em]">{p.slice(1, -1)}</code>
    return <React.Fragment key={key}>{p}</React.Fragment>
  })
}

export default function Markdown({ text, className = '' }) {
  if (!text) return null
  const lines = String(text).replace(/\r/g, '').split('\n')
  const blocks = []
  let list = null
  let key = 0

  const flushList = () => {
    if (list) {
      blocks.push(
        list.ordered ? (
          <ol key={key++} className="my-3 list-decimal space-y-1.5 pl-5 marker:font-semibold marker:text-teal-dark">
            {list.items.map((it, i) => (
              <li key={i} className="text-sm leading-relaxed text-navy/75">{renderInline(it, `li-${key}-${i}`)}</li>
            ))}
          </ol>
        ) : (
          <ul key={key++} className="my-3 space-y-1.5">
            {list.items.map((it, i) => (
              <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-navy/75">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                <span>{renderInline(it, `uli-${key}-${i}`)}</span>
              </li>
            ))}
          </ul>
        ),
      )
      list = null
    }
  }

  for (const raw of lines) {
    const line = raw.trimEnd()
    const t = line.trim()

    if (!t) {
      flushList()
      continue
    }
    if (/^---+$/.test(t)) {
      flushList()
      blocks.push(<hr key={key++} className="my-5 border-navy/10" />)
      continue
    }

    const h = t.match(/^(#{1,4})\s+(.*)/)
    if (h) {
      flushList()
      const level = h[1].length
      const cls =
        level <= 2
          ? 'font-display mt-6 mb-2 text-xl font-semibold text-navy first:mt-0'
          : 'mt-4 mb-1.5 text-base font-semibold text-navy'
      blocks.push(
        level <= 2 ? (
          <h3 key={key++} className={cls}>{renderInline(h[2], `h-${key}`)}</h3>
        ) : (
          <h4 key={key++} className={cls}>{renderInline(h[2], `h-${key}`)}</h4>
        ),
      )
      continue
    }

    const bullet = t.match(/^[-•*]\s+(.*)/)
    if (bullet) {
      if (!list || list.ordered) { flushList(); list = { ordered: false, items: [] } }
      list.items.push(bullet[1])
      continue
    }

    const numbered = t.match(/^\d+[.)]\s+(.*)/)
    if (numbered) {
      if (!list || !list.ordered) { flushList(); list = { ordered: true, items: [] } }
      list.items.push(numbered[1])
      continue
    }

    flushList()
    blocks.push(
      <p key={key++} className="my-2.5 text-sm leading-relaxed text-navy/75">
        {renderInline(t, `p-${key}`)}
      </p>,
    )
  }
  flushList()

  return <div className={className}>{blocks}</div>
}
