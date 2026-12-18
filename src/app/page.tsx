import ContactForm from "./contact-form"
import { profile, labels, research, sections, work, education, skills } from "../data"
import { Controls } from "./controls"
import { Reveal, Timeline, Name, Typing } from "./motion"
import { Sculpture } from "./art"
import Projects from "./projects"

export const revalidate=3600

function Tags({items}:{items:readonly string[]}){
  return <div className="mt-6 flex flex-wrap gap-2">{items.map((item,i)=>
    <Reveal key={item} pop delay={.12+i*.05}><span className="tag">{item}</span></Reveal>)}</div>
}

function Section({index,children}:{index:number;children:React.ReactNode}){
  const title=sections[index]
  return <section className="wrap border-t border-text/10 py-20 md:py-28" id={title.toLowerCase()}>
    <Reveal><Reveal delay={.05}><h2><small>0{index} /</small>{title}</h2></Reveal>{children}</Reveal>
  </section>
}

export default function Home(){
  const mail="mailto:"+profile.email
  return <Controls><main>
    <section id="home" className="relative isolate overflow-hidden">
      <div className="blob"/><div className="blob second"/>
      <div className="wrap hero relative flex flex-col justify-center">
        <Sculpture/>
        <div className="intro">
          <div className="location flex items-center gap-3 font-mono uppercase">
            <span className="size-2 rounded-full bg-lime"/>{profile.location}
          </div>
          <Name/>
          <Typing/>
          <p className="tagline">{profile.tagline}</p>
          <a href="/#projects" target="_blank" rel="noopener noreferrer" aria-label={labels.projects+" (opens in a new tab)"} className="primary">{labels.projects}
            <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="2" aria-hidden><path d="M5 19L19 5M6 5h13v13"/></svg>
          </a>
        </div>
        <a href="#work" className="scroll font-mono uppercase"><span>↓</span>{labels.scroll}</a>
      </div>
    </section>
    <Section index={1}><Timeline>{work.map(job=>
      <article key={job.title} className="job relative pl-7 md:pl-12">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-3">
          <h3>{job.title}</h3><span className="font-mono text-sm text-text/65">{job.date}</span>
        </div>
        <ul className="max-w-3xl list-disc space-y-2 pl-4 leading-relaxed text-text/75 marker:text-cobalt">
          {job.bullets.map(b=><li key={b}>{b}</li>)}
        </ul><Tags items={job.tags}/>
      </article>)}</Timeline></Section>
    <Section index={2}><Projects/></Section>
    <Section index={3}><article className="card space-y-5">
      <span className="font-mono text-sm text-lime">{research.status}</span>
      <h3 className="max-w-3xl">{research.title}</h3><p className="max-w-3xl">{research.abstract}</p>
      <Tags items={research.tags}/>
    </article></Section>
    <Section index={4}>
      <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
        {skills.map(([group,items])=><article key={group} className="border-t border-cobalt/30 pt-5">
          <h3 className="text-xl">{group}</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {items.map((item,i)=><li key={item}><Reveal pop delay={i*.025}>
              <span className="rounded-md border border-text/10 bg-surface px-3 py-1.5 font-mono text-sm text-text/85">{item}</span>
            </Reveal></li>)}
          </ul>
        </article>)}
      </div>
    </Section>
    <Section index={5}>
      <div className="divide-y divide-text/10">
        {education.map(({school,degree,date})=>
          <article key={school} className="grid gap-3 py-6 md:grid-cols-[10rem_1fr] md:items-baseline">
            <span className="font-mono text-sm text-text/65">{date}</span>
            <div><h3 className="text-xl">{school}</h3><p className="mt-1">{degree}</p></div>
          </article>)}
      </div>
    </Section>
    <Section index={6}>
      <div className="flex flex-wrap items-center gap-x-7 gap-y-5">
        <ContactForm/>
        <a className="break-all" href={mail}>{profile.email}</a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">&#8599;</span></a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <span aria-hidden="true">&#8599;</span></a>
      </div>
    </Section>
  </main></Controls>
}
