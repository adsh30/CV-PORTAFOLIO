import { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown, ArrowUp, ArrowUpRight, CodeXml, Database, Download, GitFork,
  GraduationCap, Mail, Map, MapPin, Menu, Server, Sparkles, X,
} from 'lucide-react'
import { courses, demos, education, email, experience, github, mggRepositories, projects, repositories, skills } from './profile'
import './styles.css'

const navigation = [
  ['sobre-mi', 'Sobre mí'],
  ['proyectos', 'Proyectos'],
  ['experiencia', 'Experiencia'],
  ['habilidades', 'Habilidades'],
  ['contacto', 'Contacto'],
]
const skillIcons = [CodeXml, Database, Server, Map, Sparkles]

function ExternalLink(props) {
  return <a target="_blank" rel="noopener noreferrer" {...props} />
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  return (
    <>
      <a className="skip" href="#contenido">Saltar al contenido</a>
      <header className="topbar" onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          menuButton.current.focus()
        }
      }}>
        <div className="shell nav-inner">
          <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
            <img src="./marca.svg" width="32" height="32" alt="" />
            Angélica Solís
          </a>
          <button ref={menuButton} className="icon-button menu-toggle" type="button" onClick={() => setOpen(!open)}
            aria-controls="navegacion" aria-expanded={open} aria-label={open ? 'Cerrar menú' : 'Abrir menú'}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav id="navegacion" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Navegación principal">
            {navigation.map(([id, label]) => (
              <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{label}</a>
            ))}
            <a className="button button-outline download" download href="./CV-ING.ANGELICA.SOLIS_.pdf" onClick={() => setOpen(false)}>
              <Download size={15} aria-hidden="true" /> Descargar CV (PDF)
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}

function Hero() {
  return (
    <section className="hero shell" id="inicio" aria-labelledby="nombre">
      <div className="hero-intro">
        <h1 id="nombre">Angélica Daniela <span>Solís Hernández</span></h1>
        <p className="role">Ingeniera de Sistemas · Desarrolladora Full Stack <span>(AI-Driven Development)</span></p>
        <p className="location"><MapPin size={17} aria-hidden="true" /> Puerto Ordaz, Edo. Bolívar, Venezuela</p>
      </div>
      <div className="portrait">
        <div className="portrait-orbit" aria-hidden="true" />
        <img src="./retrato-angelica.webp" width="960" height="720" alt="Retrato de Angélica Solís" fetchPriority="high" />
        <ul className="portrait-stack" aria-label="Tecnologías principales">
          <li><CodeXml size={16} aria-hidden="true" /> React</li>
          <li><Server size={16} aria-hidden="true" /> Node.js</li>
          <li><Database size={16} aria-hidden="true" /> Supabase</li>
        </ul>
      </div>
      <div className="hero-content">
        <p className="hero-summary">Lidero el desarrollo y la puesta en producción de sistemas empresariales y plataformas web con React, Node.js, Tailwind CSS y Supabase. Mi experiencia en servidores e infraestructura abarca todo el ciclo, desde la implementación hasta la operación.</p>
        <div className="flex flex-wrap gap-3">
          <a className="button button-primary" href="#proyectos">Ver proyectos <ArrowDown size={17} aria-hidden="true" /></a>
          <a className="button button-outline" href="#contacto">Contactar <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <p className="availability"><span aria-hidden="true" /> Disponible para trabajo remoto</p>
        <div className="hero-social flex flex-wrap gap-x-5 gap-y-2">
          <ExternalLink href={github}><GitFork size={16} aria-hidden="true" /> GitHub</ExternalLink>
          <a href={'mailto:' + email}><Mail size={16} aria-hidden="true" /> Correo</a>
        </div>
      </div>
    </section>
  )
}

function Section({ id, title, children, className = '' }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={id + '-titulo'} className={'shell section ' + className}>
      <h2 id={id + '-titulo'}>{title}</h2>
      {children}
    </section>
  )
}

function Tags({ tags }) {
  return <ul className="tags flex flex-wrap gap-2">{tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
}

function About() {
  return (
    <Section id="sobre-mi" title="Sobre mí" className="about">
      <div className="about-copy">
        <p>Soy ingeniera de sistemas y desarrolladora Full Stack en Puerto Ordaz, Venezuela. Diseño y pongo en producción aplicaciones para equipos que necesitan reunir sus datos y simplificar tareas diarias. En Mineral Group Guayana desarrollé la web corporativa y dos sistemas ERP integrados, con módulos para tesorería, compras, nómina, inventario y mantenimiento.</p>
        <p>Mi experiencia también abarca la infraestructura que sostiene esas aplicaciones. En CVG Venalum lideré la implementación y optimización de sistemas de reducción de planta con Laravel sobre Linux. Allí administré entornos Hyper-V, gestioné redes y DHCP, y realicé mantenimiento preventivo de servidores HP y Dell.</p>
        <p>Trabajo con React, Node.js, Tailwind CSS y Supabase. Uso Claude AI como apoyo en el desarrollo, Git para el control de versiones y despliegue continuo para llevar los cambios a producción. Estoy disponible para oportunidades remotas de desarrollo Full Stack.</p>
      </div>
      <div className="stat"><strong>6</strong><span>sistemas y plataformas<br /> en producción</span></div>
    </Section>
  )
}

function ProjectPreview({ screenshot, name }) {
  return (
    <img className="project-preview" src={'./capturas/' + screenshot} width="1120" height="630"
      alt={'Captura de ' + name} loading="lazy" decoding="async" />
  )
}

function Projects() {
  return (
    <Section id="proyectos" title="Proyectos destacados">
      <div className="project-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {projects.map((project, index) => (
          <article className={'card project ' + (index < 2 ? 'lg:col-span-3' : 'lg:col-span-2')} key={project.name}>
            <ProjectPreview screenshot={project.screenshot} name={project.name} />
            <h3>{project.name}</h3>
            {project.organization && <p className="organization">{project.organization}</p>}
            <p className="project-description">{project.description}</p>
            <Tags tags={project.tags} />
            <ExternalLink className="project-link project-link-primary" href={project.url} aria-label={'Ver sitio de ' + project.name + ' (abre en otra pestaña)'}>
              Ver sitio <ArrowUpRight size={16} aria-hidden="true" />
            </ExternalLink>
          </article>
        ))}
      </div>
      <h3 className="demo-heading">Demos de GitHub</h3>
      <div className="demo-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map(({ name, description, url, source, screenshot }) => (
          <article className="card project" key={name}>
            <ProjectPreview screenshot={screenshot} name={name} />
            <h3>{name}</h3>
            <p className="project-description">{description}</p>
            <div className="demo-links flex flex-wrap gap-x-4">
              <ExternalLink className="project-link project-link-primary" href={url} aria-label={'Ver demo de ' + name + ' (abre en otra pestaña)'}>
                Ver demo <ArrowUpRight size={16} aria-hidden="true" />
              </ExternalLink>
              <ExternalLink className="project-link project-link-source" href={source} aria-label={'Ver código de ' + name + ' (abre en otra pestaña)'}>
                Código <GitFork size={16} aria-hidden="true" />
              </ExternalLink>
            </div>
          </article>
        ))}
      </div>
      <h3 id="repositorios-mgg" className="demo-heading">Repositorios de Mgg-Sistemas</h3>
      <ul aria-labelledby="repositorios-mgg" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {mggRepositories.map(({ name, description, url }) => (
          <li key={url}>
            <ExternalLink className="card repo-card" href={url}>
              <GitFork size={18} aria-hidden="true" />
              <span>
                <strong>{name}</strong>
                <small>{description}</small>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </ExternalLink>
          </li>
        ))}
      </ul>
      <h3 className="repo-heading">Otros repositorios</h3>
      <ul className="repo-links flex flex-wrap gap-x-5 gap-y-1">
        {repositories.map(({ name, url }) => (
          <li key={name}>
            <ExternalLink href={url}>{name} <ArrowUpRight size={15} aria-hidden="true" /></ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Experience() {
  return (
    <Section id="experiencia" title="Experiencia laboral">
      <ol className="timeline">
        {experience.map(({ company, role, dates, details }) => (
          <li key={company} className="timeline-entry">
            <p className="dates">{dates}</p>
            <div>
              <h3>{company}</h3>
              <p className="organization">{role}</p>
              <ul className="details">{details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="habilidades" title="Habilidades técnicas">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ title, tags }, index) => {
          const Icon = skillIcons[index]
          return (
            <article className={'card skill ' + (index === 0 ? 'lg:row-span-2' : '')} key={title}>
              <span className="card-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{title}</h3>
              <Tags tags={tags} />
            </article>
          )
        })}
      </div>
    </Section>
  )
}

function Education() {
  return (
    <Section id="formacion" title="Educación y certificaciones">
      <div className="grid gap-4 md:grid-cols-2">
        <article className="card">
          <span className="card-icon"><GraduationCap size={22} aria-hidden="true" /></span>
          <h3>Formación académica</h3>
          <ul className="education-list">
            {education.map(({ title, institution, year }) => (
              <li key={title}><div><strong>{title}</strong><span>{institution}</span></div><time>{year}</time></li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h3>Cursos</h3>
          <ul className="education-list">
            {courses.map(({ title, year }) => <li key={title}><span>{title}</span><time>{year}</time></li>)}
          </ul>
        </article>
      </div>
    </Section>
  )
}

function Contact() {
  return (
    <footer id="contacto" tabIndex={-1} className="shell section" aria-labelledby="contacto-titulo">
      <div className="contact-panel">
        <div>
          <h2 id="contacto-titulo">Hablemos de tu próximo proyecto.</h2>
          <p>Estoy disponible para oportunidades laborales remotas en desarrollo Full Stack.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className="button button-primary" href={'mailto:' + email}><Mail size={17} aria-hidden="true" /> {email}</a>
          <ExternalLink className="button button-outline" href={github}>GitHub <ArrowUpRight size={17} aria-hidden="true" /></ExternalLink>
        </div>
      </div>
      <div className="footer-line">
        <span>Angélica Solís · Puerto Ordaz, Venezuela</span>
        <a href="#inicio">Volver arriba <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}

function CursorGrid() {
  const gridRef = useRef(null)

  useEffect(() => {
    const grid = gridRef.current
    const hideGrid = () => grid.removeAttribute('data-visible')

    function moveGrid(event) {
      if (event.pointerType !== 'mouse') {
        hideGrid()
        return
      }
      grid.style.setProperty('--cursor-x', event.clientX + 'px')
      grid.style.setProperty('--cursor-y', event.clientY + 'px')
      grid.setAttribute('data-visible', '')
    }

    window.addEventListener('pointermove', moveGrid, { passive: true })
    document.documentElement.addEventListener('pointerleave', hideGrid)
    window.addEventListener('blur', hideGrid)
    return () => {
      window.removeEventListener('pointermove', moveGrid)
      document.documentElement.removeEventListener('pointerleave', hideGrid)
      window.removeEventListener('blur', hideGrid)
    }
  }, [])

  return <div ref={gridRef} className="cursor-grid" aria-hidden="true" />
}

function App() {
  return (
    <>
      <CursorGrid />
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Contact />
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
