import { useRef } from 'react'
import {
  ArrowUpRight,
  ArrowRight,
  X,
  GraduationCap,
  Plus,
  Check,
  CodeXml,
  Layers,
  Network,
  Database,
  Wrench,
  Cpu,
} from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'
import { education, profile, internships, projects, skills, type Project } from '../data'

export function Reveal({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '80px' }}
      transition={{ duration: 0.46, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  )
}
export function Title({
  label,
  children,
}: {
  label: string
  children: ReactNode
}) {
  return (
    <div>
      <div className="micro marker">{label}</div>
      <h2>{children}</h2>
    </div>
  )
}
export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags flex flex-wrap gap-2">
      {items.map((text) => (
        <li key={text}>{text}</li>
      ))}
    </ul>
  )
}
export function External({
  href,
  children,
}: {
  href: string
  children: ReactNode
}) {
  return (
    <a className="link" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={16} />
    </a>
  )
}

const stats = [
  ['Academic CGPA', profile.cgpa],
  ['Internships', String(internships.length)],
  ['Featured projects', String(projects.length)],
  ['Core focus', 'Software Engineering'],
]
export function About() {
  return (
    <section id="about" className="wrap section">
      <Reveal className="split">
        <Title label="01 / About">A Little About Me.</Title>
        <div className="bio">
          <p className="micro mb-3">Software Engineer / Full-Stack Developer</p>
          <p>
            I’m in my final year of a BE in Information Technology at KBT
            College of Engineering in Nashik. I enjoy turning everyday problems
            on campus into software my classmates can use.
          </p>
          <p>
            Working with the MERN stack has taught me how decisions in the
            database shape the experience on screen. I’m building on that
            foundation through programming, problem-solving and projects that
            can grow with their users.
          </p>
        </div>
      </Reveal>
      <dl className="stats grid grid-cols-2 md:grid-cols-4">
        {stats.map(([key, value]) => (
          <div key={key} className="flex flex-col-reverse justify-end gap-2">
            <dt className="micro">{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
function Internship({ item }: { item: (typeof internships)[number] }) {
  return (
    <article className="job">
      <h3>{item.company}</h3>
      <div className="role">
        {item.role}
        {item.duration && <span className="micro block mt-2">{item.duration}</span>}
      </div>
      <p>{item.overview}</p>
      <ul className="contributions">
        {item.contributions.map(({ area, detail }) => (
          <li key={area}>
            <strong>{area}</strong> — {detail}
          </li>
        ))}
      </ul>
      <Tags items={item.tags} />
    </article>
  )
}
export function Experience() {
  return (
    <section id="experience" className="wrap section">
      <Reveal className="split">
        <Title label="02 / Internships">Experience.</Title>
        <div className="timeline">
          {internships.map((item) => (
            <Internship key={item.company} item={item} />
          ))}
        </div>
      </Reveal>
    </section>
  )
}
function ProjectLinks({ item }: { item: Project }) {
  return (
    <>
      {item.repo && <External href={item.repo}>GitHub Repository</External>}
      {item.demo && <External href={item.demo}>Live Demo</External>}
    </>
  )
}
function ProjectCard({ item, index }: { item: Project; index: number }) {
  const modal = useRef<HTMLDialogElement>(null)
  function open() {
    modal.current?.showModal()
  }
  const number = '0' + (index + 1)
  return (
    <article className="work">
      <button
        className="preview"
        onClick={open}
        aria-label={'View ' + item.name + ' details'}
      >
        <img
          loading="lazy"
          src={item.preview}
          width={900}
          height={610}
          alt={item.alt}
        />
        <span>
          <Plus size={20} />
        </span>
      </button>
      <div className="worktext">
        <div className="micro">
          Project {number}
          {item.status && '  /  ' + item.status}
        </div>
        <h3>{item.name}</h3>
        <p className="role">{item.subtitle}</p>
        <p>{item.summary}</p>
        <Tags items={item.stack} />
        <div className="worklinks flex items-center flex-wrap">
          <button className="link details" onClick={open}>
            View Details <ArrowRight size={16} />
          </button>
          <ProjectLinks item={item} />
        </div>
      </div>
      <dialog
        ref={modal}
        aria-labelledby={'title' + number}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close()
        }}
      >
        <div>
          <div className="modalbar flex items-center justify-between">
            <span className="micro">
              Project {number} / {item.name}
            </span>
            <button
              onClick={() => modal.current?.close()}
              aria-label="Close details"
            >
              <X />
            </button>
          </div>
          <img
            loading="lazy"
            src={item.preview}
            width={900}
            height={610}
            alt={item.alt}
          />
          <div className="modalbody">
            <h3 id={'title' + number}>{item.name}</h3>
            <p className="role">{item.subtitle}</p>
            <p>{item.summary}</p>
            <h4 className="micro mt-6">
              {item.status ? 'Project scope' : 'Features'}
            </h4>
            <ul className="features">
              {item.features.map((f) => (
                <li key={f}>
                  <Check size={15} />
                  {f}
                </li>
              ))}
            </ul>
            <Tags items={item.stack} />
            <div className="worklinks flex flex-wrap">
              <ProjectLinks item={item} />
            </div>
          </div>
        </div>
      </dialog>
    </article>
  )
}
export function Projects() {
  return (
    <section id="projects" className="section wrap">
      <Title label="03 / Projects">Selected Works.</Title>
      {projects.map((item, i) => (
        <Reveal key={item.name}>
          <ProjectCard item={item} index={i} />
        </Reveal>
      ))}
    </section>
  )
}
const icons = [CodeXml, Layers, Network, Database, Wrench, Cpu]
export function Skills() {
  return (
    <>
      <section id="skills" className="section wrap">
        <Title label="04 / Skills">Technical Arsenal.</Title>
        <Reveal className="matrix grid md:grid-cols-2 lg:grid-cols-3">
          {skills.map(([category, ...items], i) => {
            const Icon = icons[i]
            return (
              <article key={category}>
                <Icon size={24} />
                <h3>{category}</h3>
                <ul>
                  {items.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </article>
            )
          })}
        </Reveal>
      </section>
      <section id="education" className="section wrap">
        <Reveal className="split">
          <Title label="05 / Academics">Education.</Title>
          <div className="education">
            <GraduationCap size={32} className="mb-6" aria-hidden="true" />
            {education.map((entry) => (
              <article key={entry.qualification}>
                <h3>{entry.qualification}</h3>
                <div className="role">{entry.program}</div>
                <p>{entry.institution}</p>
                <div className="micro mt-5">
                  {entry.result}
                  {entry.period && ' / ' + entry.period}
                </div>
              </article>
            ))}
          </div>
        </Reveal>
      </section>
    </>
  )
}
