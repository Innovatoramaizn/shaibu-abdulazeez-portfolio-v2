import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faArrowLeft, faArrowUpRightFromSquare } from '@fortawesome/free-solid-svg-icons'
import { Link, useParams } from 'react-router-dom'
import { caseStudies } from '../data/projects'

const content = {
  ecotrees: {
    kicker: 'Product design · Frontend',
    intro: 'Designing trust into nature-based restoration for farmers, auditors and funders in Nigeria.',
    context: 'EcoTrees connects smallholder agroforestry farmers with independent verification and buyers who want to support transparent restoration.',
    challenge: 'The product needed to make a complex chain of mapping, evidence, satellite monitoring and verification feel understandable to three very different audiences.',
    contribution: 'Product direction, user flows, interface design, responsive implementation and the bridge between the Figma system and the working demo.',
    process: ['Role-based workspaces', 'Farm boundary and evidence flows', 'Auditor review systems', 'Marketplace transparency'],
    outcome: 'A working MVP that gives each role a clear next step while keeping the restoration record visible from farm to marketplace.',
  },
  mynewcase: {
    kicker: 'Product design · Frontend',
    intro: 'A new project built on the Figma prototype provided.',
    context: 'This case study explores the Figma prototype linked above, focusing on user flows and visual design.',
    challenge: 'Integrating the prototype’s interactions into a responsive frontend while maintaining design intent.',
    contribution: 'Product design, UI implementation, and frontend development based on the Figma prototype.',
    process: ['Research and discovery', 'User flow mapping', 'High‑fidelity design in Figma', 'Frontend implementation with React and Tailwind', 'Testing and iteration'],
    outcome: 'A fully functional web page that mirrors the Figma prototype and showcases the new design system.',
  },
  buildup: {
    kicker: 'Product design · Frontend',
    intro: 'A product experience shaped around helping people move from ideas to action.',
    context: 'BuildUp is an active product direction exploring how a focused digital experience can support momentum and practical progress.',
    challenge: 'The product is still being developed, so this case study will grow with the work rather than presenting unfinished decisions as final outcomes.',
    contribution: 'Product exploration, interaction direction and frontend implementation are being developed in stages.',
    process: ['Product direction', 'Interface exploration', 'Interaction patterns', 'Frontend build'],
    outcome: 'Under development — more details and a live URL will be added when the product is ready to share.',
  },
  devchat: {
    kicker: 'Frontend · Real-time product',
    intro: 'A responsive multi-room chat experience built for developers and communities.',
    context: 'DevChat is designed around the social layer of developer communities: lightweight rooms, quick conversations and visible presence.',
    challenge: 'The experience needed to feel immediate and readable across desktop and mobile while supporting real-time state changes.',
    contribution: 'Frontend architecture, responsive UI, Firebase authentication, Firestore listeners and interaction details.',
    process: ['Room structure', 'Message grouping', 'Presence indicators', 'Responsive mobile sidebar'],
    outcome: 'A real-time React experience with Google sign-in, multiple chat rooms and live online presence. The live demo is available at chat-app-for-devs.vercel.app.',
  },
  signalloop: {
    kicker: 'UX system · Product design',
    intro: 'A campus incident-management system connecting reports, triage and resolution.',
    context: 'SignalLoop helps students report campus issues while giving administrators a structured way to review, assign and resolve them.',
    challenge: 'The system had to balance an approachable student flow with a dense operational workspace for administrators.',
    contribution: 'Information architecture, workflow design, interface system and responsive screen design.',
    process: ['Student reporting flow', 'Admin triage queue', 'Department assignment', 'Resolution updates and analytics'],
    outcome: 'A connected product system spanning mobile student screens and desktop administrative workflows.',
  },
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = caseStudies.find((item) => item.slug === slug)
  const details = content[slug]

  if (!project || !details) return <main className="not-found"><p className="eyebrow">404</p><h1>That project isn’t here yet.</h1><Link className="button button-primary" to="/">Back home</Link></main>

  return (
    <main className={`case-study-page case-${project.accent}`}>
      <div className="case-study-wrap">
        <Link className="back-link" to="/"><FontAwesomeIcon icon={faArrowLeft} /> Back to selected work</Link>
        <header className="case-study-header">
          <p className="eyebrow">{details.kicker}</p>
          <div className="case-study-title-row"><h1>{project.title}</h1>{project.status && <span className="status-badge">{project.status}</span>}</div>
          <p className="case-study-intro">{details.intro}</p>
          <div className="case-study-meta"><span><b>Role</b>{project.role || 'Product Designer & Frontend Developer'}</span><span><b>Type</b>{project.status || 'Case study'}</span><span><b>Focus</b>Product systems, UI and code</span></div>
          <div className="case-study-links">{project.liveUrl && <a className="button button-primary neo-button" href={project.liveUrl} target="_blank" rel="noreferrer">View live demo <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>}{project.figmaUrl && <a className="text-link" href={project.figmaUrl} target="_blank" rel="noreferrer">Open Figma file <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>}{project.repoUrl && <a className="text-link" href={project.repoUrl} target="_blank" rel="noreferrer">View repository <FontAwesomeIcon icon={faArrowUpRightFromSquare} /></a>}</div>
        </header>
        <div className="case-study-hero-media">{project.image ? <img src={project.image} alt={`${project.title} interface`} /> : <div className="case-placeholder"><span>Case study in progress</span><strong>{project.title}</strong></div>}</div>
        <section className="case-study-grid"><div><p className="eyebrow">01 / Context</p><h2>The problem behind the interface.</h2></div><div><p>{details.context}</p><p>{details.challenge}</p></div></section>
        <section className="case-study-grid"><div><p className="eyebrow">02 / Contribution</p><h2>From product thinking to a working surface.</h2></div><div><p>{details.contribution}</p><div className="process-list">{details.process.map((step, index) => <div key={step}><span>0{index + 1}</span>{step}</div>)}</div></div></section>
        <section className="case-study-outcome"><p className="eyebrow">03 / Outcome</p><h2>{details.outcome}</h2></section>
        <Link className="case-next-link" to="/"><span>Return to portfolio</span><FontAwesomeIcon icon={faArrowUpRightFromSquare} /></Link>
      </div>
    </main>
  )
}
