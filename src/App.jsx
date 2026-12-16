
function App() {
  const technologies = [
    { name: 'React', category: 'Frontend' },
    { name: 'Node.js', category: 'Build environment' },
    { name: 'Docker', category: 'Containerization' },
    { name: 'Nginx', category: 'Production server' },
  ]

  const pipeline = [
    {
      number: '01',
      title: 'Source Code',
      description: 'React application and project files',
      technology: 'GitHub',
    },
    {
      number: '02',
      title: 'Build Stage',
      description: 'Install dependencies and generate dist/',
      technology: 'Node.js',
    },
    {
      number: '03',
      title: 'Production Stage',
      description: 'Copy production assets into a lightweight image',
      technology: 'Nginx',
    },
    {
      number: '04',
      title: 'Deployment',
      description: 'Run the production container and serve the application',
      technology: 'Docker',
    },
  ]

  const architecture = [
    {
      title: 'Stage 1 — Build',
      image: 'Node.js',
      details: [
        'Install npm dependencies',
        'Run Vite production build',
        'Generate dist/ directory',
      ],
    },
    {
      title: 'Stage 2 — Production',
      image: 'Nginx',
      details: [
        'Start from Nginx image',
        'Copy generated dist/ assets',
        'Serve the React application',
      ],
    },
  ]

  const cicdSteps = [
    'Developer pushes code',
    'GitHub Actions starts workflow',
    'Docker image is built',
    'Image and application are verified',
    'Production deployment',
  ]

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">D</div>
          <div>
            <h2>DockerLab</h2>
            <span>DevOps Dashboard</span>
          </div>
        </div>

        <nav className="navigation">
          <p className="nav-heading">WORKSPACE</p>
          <a className="nav-link active" href="#overview">Overview</a>
          <a className="nav-link" href="#pipeline">Build Pipeline</a>
          <a className="nav-link" href="#architecture">Architecture</a>
          <a className="nav-link" href="#cicd">CI/CD Pipeline</a>
          <a className="nav-link" href="#technologies">Technologies</a>
        </nav>

        <div className="sidebar-footer">
          <span className="status-dot"></span>
          Project Environment
          <strong>Development</strong>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / Projects /</span>
            <h3>Docker Deployment</h3>
          </div>

          <span className="environment-badge">
            <span className="status-dot"></span>
            Development
          </span>
        </header>

        <section className="welcome-section" id="overview">
          <div>
            <span className="eyebrow">DEVOPS ENGINEERING PROJECT</span>
            <h1>Docker Multi-Stage<br />Deployment Dashboard</h1>
            <p>
              Explore how a React application moves from source code
              to a lightweight Docker production container.
            </p>
          </div>
          <div className="welcome-icon">D</div>
        </section>

        <section className="stats-grid" id="technologies">
          {technologies.map((technology) => (
            <article className="stat-card" key={technology.name}>
              <span className="stat-label">{technology.category}</span>
              <h2>{technology.name}</h2>
              <span className="stat-indicator">● Project technology</span>
            </article>
          ))}
        </section>

        <section className="content-section" id="pipeline">
          <div className="section-heading">
            <div>
              <span className="eyebrow">APPLICATION LIFECYCLE</span>
              <h2>Build & Deployment Pipeline</h2>
            </div>
            <span className="section-tag">Planned workflow</span>
          </div>

          <div className="pipeline-grid">
            {pipeline.map((step, index) => (
              <article className="pipeline-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <span className="technology-tag">{step.technology}</span>
                {index !== pipeline.length - 1 && (
                  <span className="pipeline-arrow">→</span>
                )}
              </article>
            ))}
          </div>
        </section>

        <section className="content-section" id="architecture">
          <div className="section-heading">
            <div>
              <span className="eyebrow">DOCKER MULTI-STAGE BUILD</span>
              <h2>Container Architecture</h2>
            </div>
            <span className="section-tag">2 build stages</span>
          </div>

          <div className="architecture-grid">
            {architecture.map((stage, index) => (
              <article className="architecture-card" key={stage.title}>
                <div className="architecture-header">
                  <span className="stage-number">STAGE 0{index + 1}</span>
                  <span className="technology-tag">{stage.image}</span>
                </div>
                <h3>{stage.title}</h3>
                <ul>
                  {stage.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="architecture-flow">
            <span>Node.js Build Stage</span>
            <span className="flow-arrow">→</span>
            <span>dist/ assets</span>
            <span className="flow-arrow">→</span>
            <span>Nginx Production Stage</span>
          </div>
        </section>

        <section className="content-section" id="cicd">
          <div className="section-heading">
            <div>
              <span className="eyebrow">AUTOMATION WORKFLOW</span>
              <h2>CI/CD Pipeline</h2>
            </div>
            <span className="section-tag">Planned integration</span>
          </div>

          <div className="cicd-card">
            {cicdSteps.map((step, index) => (
              <div className="cicd-step" key={step}>
                <span className="cicd-number">{index + 1}</span>
                <span>{step}</span>
                {index !== cicdSteps.length - 1 && (
                  <span className="cicd-arrow">↓</span>
                )}
              </div>
            ))}
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>Docker Multi-Stage React Application</span>
          <span>Built with React + Vite</span>
        </footer>
      </main>
    </div>
  )
}

export default App
