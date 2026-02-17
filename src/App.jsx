import './App.css'

function App() {
  const skills = [
    'Test Automation',
    'Selenium',
    'Python',
    'JavaScript',
    'Cypress',
    'API Testing',
    'Manual Testing',
    'Bug Tracking',
    'Jira',
    'Performance Testing',
    'SQL',
    'CI/CD'
  ];

  const projects = [
    {
      title: 'Automated E-Commerce Testing Suite',
      description: 'Developed comprehensive Selenium/Python test suite covering 150+ test cases for e-commerce platform. Achieved 95% code coverage with automated regression testing.',
      technologies: ['Selenium', 'Python', 'PyTest', 'Jenkins']
    },
    {
      title: 'API Automation Framework',
      description: 'Built REST API testing framework using Cypress for microservices architecture. Implemented parallel execution reducing test time by 60%.',
      technologies: ['Cypress', 'JavaScript', 'API Testing', 'JSON Schema']
    },
    {
      title: 'Mobile App Testing Framework',
      description: 'Created mobile automation framework for iOS and Android applications. Managed test data and developed custom reporting dashboards.',
      technologies: ['Appium', 'Python', 'Mobile Testing', 'Allure Reports']
    },
    {
      title: 'Performance Testing Dashboard',
      description: 'Designed and implemented JMeter performance testing scripts. Created real-time monitoring dashboard for load testing results.',
      technologies: ['JMeter', 'Performance Testing', 'Grafana']
    }
  ];

  return (
    <>
      <div className="header">
        <h1>VeniSuvetha</h1>
        <p className="tagline">QA Engineer | Test Automation Specialist | Quality Assurance</p>
      </div>

      <section className="section">
        <h2>About Me</h2>
        <p>
          Experienced QA Engineer with 4+ years of expertise in test automation, quality assurance, and performance testing. 
          Skilled in developing robust automation frameworks and leading quality initiatives. Passionate about improving software 
          quality through strategic testing approaches and continuous automation improvements.
        </p>
      </section>

      <section className="section">
        <h2>Skills & Expertise</h2>
        <div className="skills-grid">
          {skills.map((skill) => (
            <div key={skill} className="skill-card">
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Featured Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div style={{ marginTop: '1rem', fontSize: '0.9em', color: '#646cff' }}>
                <strong>Tech Stack:</strong> {project.technologies.join(', ')}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section contact-section">
        <h2>Get In Touch</h2>
        <p>Let's collaborate on quality assurance and automation testing projects</p>
        <div className="contact-links">
          <a href="mailto:venisuvetha@example.com">Email Me</a>
          <a href="https://linkedin.com/in/venisuvetha" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com/venisuvetha" target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href="https://twitter.com/venisuvetha" target="_blank" rel="noopener noreferrer">Twitter</a>
        </div>
      </section>
    </>
  )
}

export default App
