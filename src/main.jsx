import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown, ArrowUp, ArrowUpRight, CodeXml, Database, Download, GitFork,
  GraduationCap, Mail, Map, MapPin, Menu, Server, Sparkles, X,
} from 'lucide-react'
import { courses, demos, education, email, experience, github, mggRepositories, projects, repositories, skills } from './profile'
import { english } from './english'
import './styles.css'

const Translation = createContext((text) => text)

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

function Navbar({ language, setLanguage }) {
  const t = useContext(Translation)
  const [open, setOpen] = useState(false)
  const menuButton = useRef(null)
  return (
    <>
      <a className="skip" href="#contenido">{t("Saltar al contenido")}</a>
      <header className="topbar" onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpen(false)
          menuButton.current.focus()
        }
      }}>
        <div className="shell nav-inner">
          <a className="brand" href="#inicio" onClick={() => setOpen(false)}>
            <img src="./favicon-angelica-64.png" width="36" height="36" alt="" />
            <span>{t("Ingeniero Angélica Solis")}</span>
          </a>
          <div className="nav-controls">
            <button className="icon-button language-toggle" type="button"
              aria-label={t("Idioma") + ": " + t(language === 'es' ? "Inglés" : "Español")}
              onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}>
              <span lang={language === 'es' ? 'en' : 'es'}>{language === 'es' ? 'EN' : 'ES'}</span>
            </button>
            <button ref={menuButton} className="icon-button menu-toggle" type="button" onClick={() => setOpen(!open)}
              aria-controls="navegacion" aria-expanded={open} aria-label={t(open ? 'Cerrar menú' : 'Abrir menú')}>
              {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </button>
          </div>
          <nav id="navegacion" className={open ? 'nav-links is-open' : 'nav-links'} aria-label={t("Navegación principal")}>
            {navigation.map(([id, label]) => (
              <a key={id} href={'#' + id} onClick={() => setOpen(false)}>{t(label)}</a>
            ))}
            <a className="button button-outline download" download href="./CV-ING.ANGELICA.SOLIS_.pdf" onClick={() => setOpen(false)}>
              <Download size={15} aria-hidden="true" /> {t("Descargar CV (PDF)")}
            </a>
          </nav>
        </div>
      </header>
    </>
  )
}

function Hero() {
  const t = useContext(Translation)
  return (
    <section className="hero shell" id="inicio" aria-labelledby="nombre">
      <div className="hero-intro">
        <h1 id="nombre">Angélica Daniela <span>Solís Hernández</span></h1>
        <p className="role">{t("Ingeniera de Sistemas · Desarrolladora Full Stack")} <span>(AI-Driven Development)</span></p>
        <p className="location"><MapPin size={17} aria-hidden="true" /> {t("Puerto Ordaz, Edo. Bolívar, Venezuela")}</p>
      </div>
      <div className="portrait">
        <div className="portrait-orbit" aria-hidden="true" />
        <CursorCode />
        <img src="./retrato-angelica.webp" width="960" height="720" alt={t("Retrato de Angélica Solís")} fetchPriority="high" />
        <ul className="portrait-stack" aria-label={t("Tecnologías principales")}>
          <li><CodeXml size={16} aria-hidden="true" /> React</li>
          <li><Server size={16} aria-hidden="true" /> Node.js</li>
          <li><Database size={16} aria-hidden="true" /> Supabase</li>
        </ul>
      </div>
      <div className="hero-content">
        <p className="hero-summary">{t("Lidero el desarrollo y la puesta en producción de sistemas empresariales y plataformas web con React, Node.js, Tailwind CSS y Supabase. Mi experiencia en servidores e infraestructura abarca todo el ciclo, desde la implementación hasta la operación.")}</p>
        <div className="flex flex-wrap gap-3">
          <a className="button button-primary" href="#proyectos">{t("Ver proyectos")} <ArrowDown size={17} aria-hidden="true" /></a>
          <a className="button button-outline" href="#contacto">{t("Contactar")} <ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
        <p className="availability"><span aria-hidden="true" /> {t("Disponible para trabajo remoto")}</p>
        <div className="hero-social flex flex-wrap gap-x-5 gap-y-2">
          <ExternalLink href={github}><GitFork size={16} aria-hidden="true" /> GitHub</ExternalLink>
          <a href={'mailto:' + email}><Mail size={16} aria-hidden="true" /> {t("Correo")}</a>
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
  const t = useContext(Translation)
  return <ul className="tags flex flex-wrap gap-2">{tags.map((tag) => <li key={tag}>{t(tag)}</li>)}</ul>
}

function About() {
  const t = useContext(Translation)
  return (
    <Section id="sobre-mi" title={t("Sobre mí")} className="about">
      <div className="about-copy">
        <p>{t("Soy ingeniera de sistemas y desarrolladora Full Stack en Puerto Ordaz, Venezuela. Diseño y pongo en producción aplicaciones para equipos que necesitan reunir sus datos y simplificar tareas diarias. En Mineral Group Guayana desarrollé la web corporativa y dos sistemas ERP integrados, con módulos para tesorería, compras, nómina, inventario y mantenimiento.")}</p>
        <p>{t("Mi experiencia también abarca la infraestructura que sostiene esas aplicaciones. En CVG Venalum lideré la implementación y optimización de sistemas de reducción de planta con Laravel sobre Linux. Allí administré entornos Hyper-V, gestioné redes y DHCP, y realicé mantenimiento preventivo de servidores HP y Dell.")}</p>
        <p>{t("Trabajo con React, Node.js, Tailwind CSS y Supabase. Uso Claude AI como apoyo en el desarrollo, Git para el control de versiones y despliegue continuo para llevar los cambios a producción. Estoy disponible para oportunidades remotas de desarrollo Full Stack.")}</p>
      </div>
      <div className="stat"><strong>6</strong><span>{t("sistemas y plataformas en producción")}</span></div>
    </Section>
  )
}

function ProjectPreview({ screenshot, name }) {
  const t = useContext(Translation)
  return (
    <img className="project-preview" src={'./capturas/' + screenshot} width="1120" height="630"
      alt={t('Captura de') + ' ' + t(name)} loading="lazy" decoding="async" />
  )
}

function Projects() {
  const t = useContext(Translation)
  return (
    <Section id="proyectos" title={t("Proyectos destacados")}>
      <div className="project-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
        {projects.map((project, index) => (
          <article className={'card project ' + (index < 2 ? 'lg:col-span-3' : 'lg:col-span-2')} key={project.name}>
            <ProjectPreview screenshot={project.screenshot} name={project.name} />
            <h3>{t(project.name)}</h3>
            {project.organization && <p className="organization">{project.organization}</p>}
            <p className="project-description">{t(project.description)}</p>
            <Tags tags={project.tags} />
            <ExternalLink className="project-link project-link-primary" href={project.url} aria-label={t('Ver sitio de') + ' ' + t(project.name) + ' ' + t('(abre en otra pestaña)')}>
              {t("Ver sitio")} <ArrowUpRight size={16} aria-hidden="true" />
            </ExternalLink>
          </article>
        ))}
      </div>
      <h3 className="demo-heading">{t("Demos de GitHub")}</h3>
      <div className="demo-grid grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {demos.map(({ name, description, url, source, screenshot }) => (
          <article className="card project" key={name}>
            <ProjectPreview screenshot={screenshot} name={name} />
            <h3>{t(name)}</h3>
            <p className="project-description">{t(description)}</p>
            <div className="demo-links flex flex-wrap gap-x-4">
              <ExternalLink className="project-link project-link-primary" href={url} aria-label={t('Ver demo de') + ' ' + t(name) + ' ' + t('(abre en otra pestaña)')}>
                {t("Ver demo")} <ArrowUpRight size={16} aria-hidden="true" />
              </ExternalLink>
              <ExternalLink className="project-link project-link-source" href={source} aria-label={t('Ver código de') + ' ' + t(name) + ' ' + t('(abre en otra pestaña)')}>
                {t("Código")} <GitFork size={16} aria-hidden="true" />
              </ExternalLink>
            </div>
          </article>
        ))}
      </div>
      <h3 id="repositorios-mgg" className="demo-heading">{t("Proyectos y repositorios de Mgg-Sistemas")}</h3>
      <ul aria-labelledby="repositorios-mgg" className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {mggRepositories.map(({ name, description, url }) => (
          <li key={url}>
            <ExternalLink className="card repo-card" href={url}>
              <GitFork size={18} aria-hidden="true" />
              <span>
                <strong>{t(name)}</strong>
                <small>{t(description)}</small>
              </span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </ExternalLink>
          </li>
        ))}
      </ul>
      <h3 className="repo-heading">{t("Otros repositorios")}</h3>
      <ul className="repo-links flex flex-wrap gap-x-5 gap-y-1">
        {repositories.map(({ name, url }) => (
          <li key={name}>
            <ExternalLink href={url}>{t(name)} <ArrowUpRight size={15} aria-hidden="true" /></ExternalLink>
          </li>
        ))}
      </ul>
    </Section>
  )
}

function Experience() {
  const t = useContext(Translation)
  return (
    <Section id="experiencia" title={t("Experiencia laboral")}>
      <ol className="timeline">
        {experience.map(({ company, role, dates, details }) => (
          <li key={company} className="timeline-entry">
            <p className="dates">{t(dates)}</p>
            <div>
              <h3>{company}</h3>
              <p className="organization">{t(role)}</p>
              <ul className="details">{details.map((detail) => <li key={detail}>{t(detail)}</li>)}</ul>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}

function Skills() {
  const t = useContext(Translation)
  return (
    <Section id="habilidades" title={t("Habilidades técnicas")}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map(({ title, tags }, index) => {
          const Icon = skillIcons[index]
          return (
            <article className={'card skill ' + (index === 0 ? 'lg:row-span-2' : '')} key={title}>
              <span className="card-icon"><Icon size={20} aria-hidden="true" /></span>
              <h3>{t(title)}</h3>
              <Tags tags={tags} />
            </article>
          )
        })}
      </div>
    </Section>
  )
}

function Education() {
  const t = useContext(Translation)
  return (
    <Section id="formacion" title={t("Educación y certificaciones")}>
      <div className="grid gap-4 md:grid-cols-2">
        <article className="card">
          <span className="card-icon"><GraduationCap size={22} aria-hidden="true" /></span>
          <h3>{t("Formación académica")}</h3>
          <ul className="education-list">
            {education.map(({ title, institution, year }) => (
              <li key={title}><div><strong>{t(title)}</strong><span>{institution}</span></div><time>{year}</time></li>
            ))}
          </ul>
        </article>
        <article className="card">
          <h3>{t("Cursos")}</h3>
          <ul className="education-list">
            {courses.map(({ title, year }) => <li key={title}><span>{t(title)}</span><time>{year}</time></li>)}
          </ul>
        </article>
      </div>
    </Section>
  )
}

function Contact() {
  const t = useContext(Translation)
  return (
    <footer id="contacto" tabIndex={-1} className="shell section" aria-labelledby="contacto-titulo">
      <div className="contact-panel">
        <div>
          <h2 id="contacto-titulo">{t("Hablemos de tu próximo proyecto.")}</h2>
          <p>{t("Estoy disponible para oportunidades laborales remotas en desarrollo Full Stack.")}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a className="button button-primary" href={'mailto:' + email}><Mail size={17} aria-hidden="true" /> {email}</a>
          <ExternalLink className="button button-outline" href={github}>GitHub <ArrowUpRight size={17} aria-hidden="true" /></ExternalLink>
        </div>
      </div>
      <div className="footer-line">
        <span>Angélica Solís · Puerto Ordaz, Venezuela</span>
        <a href="#inicio">{t("Volver arriba")} <ArrowUp size={16} aria-hidden="true" /></a>
      </div>
    </footer>
  )
}

const codeLines = [
  'import { createRoot } from "react"',
  'const project = await loadPortfolio()',
  'export function App() {',
  '  return <Portfolio projects={project} />',
  '}',
  '// Build, test, deploy',
  'const data = await supabase.from("projects")',
  '  .select("name, stack")',
]

function CursorCode() {
  const codeRef = useRef(null)

  useEffect(() => {
    const code = codeRef.current
    const portrait = code.parentElement
    let idleTimer
    const hideCode = () => {
      clearTimeout(idleTimer)
      code.removeAttribute('data-moving')
      code.removeAttribute('data-visible')
    }

    function moveCode(event) {
      if (event.pointerType !== 'mouse') {
        hideCode()
        return
      }
      const { left, top } = portrait.getBoundingClientRect()
      code.style.setProperty('--cursor-x', (event.clientX - left) + 'px')
      code.style.setProperty('--cursor-y', (event.clientY - top) + 'px')
      code.setAttribute('data-visible', '')
      code.setAttribute('data-moving', '')
      clearTimeout(idleTimer)
      idleTimer = setTimeout(hideCode, 180)
    }

    portrait.addEventListener('pointermove', moveCode, { passive: true })
    portrait.addEventListener('pointerleave', hideCode)
    window.addEventListener('blur', hideCode)
    return () => {
      hideCode()
      portrait.removeEventListener('pointermove', moveCode)
      portrait.removeEventListener('pointerleave', hideCode)
      window.removeEventListener('blur', hideCode)
    }
  }, [])

  return (
    <div ref={codeRef} className="cursor-code" aria-hidden="true">
      <svg className="cursor-code-lines" width="100%" focusable="false">
        <defs>
          <pattern id="portfolio-code" width="380" height="168" patternUnits="userSpaceOnUse">
            {codeLines.map((line, index) => (
              <g key={line} transform={'translate(20 ' + (18 + index * 19) + ')'}>
                <clipPath id={'portfolio-code-line-' + index}>
                  <rect className="cursor-code-reveal" y="-13" width={line.length * 7.23} height="18"
                    style={{ '--characters': line.length, '--line-index': index }} />
                </clipPath>
                <text clipPath={'url(#portfolio-code-line-' + index + ')'} fill={index % 2 ? '#94c9ff' : '#ffca91'} xmlSpace="preserve">
                  {line}
                </text>
              </g>
            ))}
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#portfolio-code)" />
      </svg>
    </div>
  )
}

function App() {
  const [language, setLanguage] = useState(() => localStorage.getItem('portfolio-language') === 'en' ? 'en' : 'es')

  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'en'
      ? 'Angélica Solís | Systems Engineer and Full-Stack Developer'
      : 'Angélica Solís | Ingeniera de Sistemas y Full Stack'
    localStorage.setItem('portfolio-language', language)
  }, [language])

  const translate = (text) => language === 'en' ? (english.get(text) ?? text) : text
  return (
    <Translation.Provider value={translate}>
      <Navbar language={language} setLanguage={setLanguage} />
      <main id="contenido" tabIndex={-1}>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Contact />
    </Translation.Provider>
  )
}

createRoot(document.getElementById('root')).render(<App />)
