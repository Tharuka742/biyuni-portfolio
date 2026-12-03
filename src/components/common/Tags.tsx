export function Tags({ items }: { items: string[] }) {
  if (!items.length) return null

  return (
    <ul className="tag-list" aria-label="Technologies">
      {items.map((item) => <li className="tag" key={item}>{item}</li>)}
    </ul>
  )
}
