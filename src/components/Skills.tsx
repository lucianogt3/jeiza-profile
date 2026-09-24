import { tools } from "../data/profile";

export function Skills() {
  return <div className="grid gap-4 md:grid-cols-2">
    {tools.map(group => <article key={group.group} className="skill-card">
      <span>{group.group}</span>
      <div className="mt-4 flex flex-wrap gap-2">{group.items.map(item => <strong key={item}>{item}</strong>)}</div>
    </article>)}
  </div>;
}
