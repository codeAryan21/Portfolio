import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'projects', 'skills', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const projects = [
    {
      name: 'VidTube Backend',
      tech: 'Node.js, Express.js, JavaScript',
      description: 'Scalable backend for a YouTube-like video streaming platform with user authentication, video upload & storage, comments/likes system, and streaming endpoints.',
      github: 'https://github.com/codeAryan21'
    },
    {
      name: 'Blogify',
      tech: 'JavaScript, MERN Stack, AI APIs',
      description: 'AI-powered blogging platform with content generation, rich text editor, and intelligent content suggestions for modern content creators.',
      github: 'https://github.com/codeAryan21'
    },
    {
      name: 'Career Crafter',
      tech: 'MERN Stack',
      description: 'Full-stack job portal connecting seekers and recruiters with job search, application tracking, and role-based dashboards.',
      github: 'https://github.com/codeAryan21'
    },
    {
      name: 'AttendSync',
      tech: 'JavaScript, MongoDB',
      description: 'Offline-first attendance management system with automatic sync for low-network environments, built with secure backend architecture.',
      github: 'https://github.com/codeAryan21'
    }
  ];

  const skills = {
    'Frontend': ['HTML', 'CSS', 'JavaScript', 'React', 'Next.js', 'Bootstrap', 'Tailwind'],
    'Backend': ['Node.js', 'Express', 'RESTful APIs', 'TypeScript'],
    'Database': ['MongoDB', 'MySQL'],
    'DevOps': ['AWS', 'CI/CD', 'GitHub', 'Postman']
  };

  return (
    <div className="App">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="brand-bracket">&lt;</span>
          AS
          <span className="brand-bracket">/&gt;</span>
        </div>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
          <span className={menuOpen ? 'open' : ''}></span>
        </button>
        <div className={`nav-links ${menuOpen ? 'active' : ''}`}>
          {['home', 'about', 'projects', 'skills', 'contact'].map(section => (
            <a
              key={section}
              href={`#${section}`}
              className={activeSection === section ? 'active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              <span className="nav-number">0{['home', 'about', 'projects', 'skills', 'contact'].indexOf(section) + 1}.</span>
              {section.charAt(0).toUpperCase() + section.slice(1)}
            </a>
          ))}
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-content">
          <div className="glitch" data-text="ARYAN SINGH">ARYAN SINGH</div>
          <p className="hero-subtitle">Full Stack Developer | DevOps Enthusiast | Cloud Computing</p>
          <p className="hero-summary">
            Passionate developer crafting scalable web applications with modern tech stacks. 
            Specialized in building end-to-end solutions from cloud infrastructure to seamless user experiences. 
            AWS certified with a focus on performance, security, and innovation.
          </p>
          <div className="hero-roles">
            <span>MERN</span>
            <span>MEAN</span>
            <span>DevOps</span>
            <span>AWS</span>
          </div>
          <div className="social-links">
            <a href="https://github.com/codeAryan21" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/aryan-singh-3405a8351" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://leetcode.com/u/aryansingh100" target="_blank" rel="noopener noreferrer">LeetCode</a>
            <a href="mailto:2303031300040@paruluniversity.ac.in">Email</a>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-card">
            <h3>Education</h3>
            <p className="university">Parul University</p>
            <p>BTech CSE - Cloud Computing</p>
            <p>2023 - 2027 | CGPA: 8.45</p>
          </div>
          <div className="about-card">
            <h3>Certifications</h3>
            <div className="cert">
              <span>🎓</span>
              <div>
                <p>NPTEL</p>
                <small>Computer Networks & Internet Protocols</small>
              </div>
            </div>
            <div className="cert">
              <span>☁️</span>
              <div>
                <p>AWS Cloud Practitioner</p>
                <small>Amazon Web Services</small>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projects" className="section">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-number">0{index + 1}</div>
              <h3>{project.name}</h3>
              <p className="project-tech">{project.tech}</p>
              <p className="project-desc">{project.description}</p>
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="project-link">
                View Code →
              </a>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="section">
        <h2 className="section-title">Tech Stack</h2>
        <div className="skills-container">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category} className="skill-category">
              <h3>{category}</h3>
              <div className="skill-tags">
                {items.map((skill, index) => (
                  <span key={index} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact-section">
        <h2 className="section-title">Get In Touch</h2>
        <p className="contact-text">Open to opportunities and collaborations</p>
        <div className="contact-links">
          <a href="mailto:2303031300040@paruluniversity.ac.in" className="contact-btn">
            Send Email
          </a>
          <a href="https://linkedin.com/in/aryan-singh-3405a8351" target="_blank" rel="noopener noreferrer" className="contact-btn">
            Connect on LinkedIn
          </a>
        </div>
      </section>

      <footer>
        <div className="footer-content">
          <div className="footer-brand">
            <span className="brand-bracket">&lt;</span>
            Aryan Singh
            <span className="brand-bracket">/&gt;</span>
          </div>
          <div className="footer-links">
            <a href="https://github.com/codeAryan21" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/aryan-singh-3405a8351" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="https://leetcode.com/u/aryansingh100" target="_blank" rel="noopener noreferrer">LeetCode</a>
            <a href="mailto:2303031300040@paruluniversity.ac.in">Email</a>
          </div>
          <p className="footer-text">Crafted with <span className="heart">♥</span> using React | © 2026</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
