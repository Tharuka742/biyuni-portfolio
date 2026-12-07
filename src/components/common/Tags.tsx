export function Tags({ items, label = 'Technologies' }: { items: string[]; label?: string }) {
  if (!items.length) return null

  return (
    <ul className="tag-list" aria-label={label}>
      {items.map((item) => <li className="tag" key={item}>{item}</li>)}
    </ul>
  )
}
