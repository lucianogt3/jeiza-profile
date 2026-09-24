import { Award, GraduationCap } from "lucide-react";
import { certifications, education } from "../data/profile";

export function Education() {
  return <div className="grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
    <div className="grid gap-3">
      {education.map(item => <article key={item.title} className="education-card">
        <span className="education-icon"><GraduationCap size={19}/></span>
        <div className="min-w-0"><h3>{item.title}</h3><p>{item.org}</p><small>{item.period}</small></div>
      </article>)}
    </div>
    <article className="course-panel">
      <div className="flex items-center gap-3"><span className="education-icon"><Award size={19}/></span><div><small>APERFEIÇOAMENTO</small><h3>Cursos e temas técnicos</h3></div></div>
      <div className="mt-6 grid gap-2">{certifications.map(item => <div key={item} className="course-item">{item}</div>)}</div>
    </article>
  </div>;
}
