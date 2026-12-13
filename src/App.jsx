import { ArrowUpRight, Menu, MoveUpRight, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'
import { caseStudies, projects } from './data/projects'

const fadeUp = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function Nav() {
  return (
    <header className="site-nav">
      <a className="wordmark" href="#top" aria-label="Shaibu Abdulazeez home">
        <span className="wordmark-mark">SA</span>
        <span>Shaibu Abdulazeez</span>
      </a>
      <nav className="nav-links" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="nav-status" href="#contact"><span /> Available for select work</a>
      <button className="menu-button" aria-label="Open navigation"><Menu size={20} /></button>
    </header>
  )
}

function App() {
  return (
    <div id="top" className="app-shell">
      <Nav />
      <main>
        <section className="hero hero-centered section-wrap">
          <div className="hero-noise" />
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="hero-copy">
            <p className="eyebrow hero-eyebrow"><Sparkles size={15} /> Product Designer & Frontend Developer</p>
            <h1>I design digital products that feel <span>clear, useful and alive.</span></h1>
            <p className="hero-lede">I move between product thinking, interface design and frontend code to turn complex ideas into thoughtful experiences.</p>
            <div className="hero-actions">
              <a className="button button-primary neo-button" href="#work">Explore selected work <ArrowUpRight size={17} /></a>
              <a className="text-link" href="#contact">Let’s work together <MoveUpRight size={15} /></a>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.82 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }} className="hero-electric" aria-label="Animated abstract design and code composition">
            <div className="electric-grid" />
            <div className="electric-ring ring-a" /><div className="electric-ring ring-b" /><div className="electric-ring ring-c" />
            <div className="electric-bolt bolt-a" /><div className="electric-bolt bolt-b" />
            <div className="glass-panel glass-panel-main"><span className="card-kicker">Currently exploring</span><strong>How thoughtful systems<br />make products easier to use.</strong><span className="card-line" /></div>
            <div className="glass-panel glass-panel-note"><span>01</span><strong>design<br />→ code</strong></div>
            <div className="glass-chip chip-top">PRODUCT THINKING</div><div className="glass-chip chip-bottom">BUILD WITH INTENT</div>
          </motion.div>
        </section>

        <section id="work" className="section-wrap work-section">
          <div className="section-heading"><div><p className="eyebrow">Selected work</p><h2>A closer look at what I make.</h2></div><span className="section-index">01 / 03</span></div>
          <div className="case-grid">
            {caseStudies.map((project, index) => (
              <motion.a whileHover={{ y: -6 }} transition={{ duration: 0.2 }} className={`project-tile project-${project.accent} ${index === 0 ? 'project-featured' : ''}`} href={project.liveUrl || '#'} target={project.liveUrl ? '_blank' : undefined} rel="noreferrer" key={project.slug}>
                <div className="tile-visual"><span className="tile-number">0{index + 1}</span>{project.image ? <img className="tile-image" src={project.image} alt={`${project.title} project preview`} /> : <div className="tile-surface"><span>{project.title}</span><i /></div>}</div>
                <div className="tile-meta"><div><p className="eyebrow">{project.eyebrow}</p><h3>{project.title}</h3><p>{project.description}</p></div><ArrowUpRight size={20} /></div>
              </motion.a>
            ))}
          </div>
        </section>

        <section id="about" className="section-wrap split-section">
          <div><p className="eyebrow">The overlap</p><h2>Design the thing.<br /><em>Build the thing.</em></h2></div>
          <div className="split-copy"><p className="large-copy">The best interface is more than a beautiful surface. It gives people confidence, makes the next step obvious and holds up when real life gets messy.</p><p>I care about the details between the brief and the browser: structure, rhythm, accessibility, responsive behavior and the small moments that make a product feel considered.</p><div className="capability-list"><span>Product design</span><span>UX / UI systems</span><span>Frontend development</span><span>Prototyping</span></div></div>
        </section>

        <section className="section-wrap projects-section"><div className="section-heading"><div><p className="eyebrow">More experiments</p><h2>Small products, big lessons.</h2></div><span className="section-index">02 / 03</span></div><div className="project-list">{projects.map((project, index) => <a href="#contact" className="project-row" key={project.title}><span className="row-index">0{index + 5}</span><div><h3>{project.title}</h3><p>{project.description}</p></div><div className="row-tags">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><ArrowUpRight size={18} /></a>)}</div></section>

        <section id="contact" className="contact-section section-wrap"><p className="eyebrow">Have a good problem?</p><h2>Let’s make something<br /><em>worth using.</em></h2><a className="contact-email" href="mailto:hello@shaibuabdulazeez.com">hello@shaibuabdulazeez.com <ArrowUpRight size={20} /></a></section>
      </main>
      <footer className="site-footer section-wrap"><span>© 2026 Shaibu Abdulazeez</span><span>Designed & built with intention.</span><a href="#top">Back to top ↑</a></footer>
    </div>
  )
}

export default App
