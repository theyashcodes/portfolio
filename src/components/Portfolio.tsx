import React, { useState } from 'react';
import { 
  ArrowRight, 
  Download, 
  ExternalLink, 
  Mail, 
  FileText, 
  Shield, 
  Cpu, 
  Layers, 
  Settings, 
  Database, 
  Award,
  Terminal,
  Grid,
  Globe
} from 'lucide-react';
import { LightBeamButton } from './LightBeamButton';
import { MagicBento } from './MagicBento';
import { TubesBackground } from './TubesBackground';

interface PortfolioProps {
}

// Custom inline SVG for GitHub Icon
const GithubIcon: React.FC<{ size?: number; style?: React.CSSProperties }> = ({ size = 20, style }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={style}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

// Custom inline SVG for LinkedIn Icon
const LinkedinIcon: React.FC<{ size?: number; style?: React.CSSProperties }> = ({ size = 20, style }) => (
  <svg 
    viewBox="0 0 24 24" 
    width={size} 
    height={size} 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    style={style}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const Portfolio: React.FC<PortfolioProps> = () => {
  // Sentinel AI screenshot view state (Dashboard vs. Login)
  const [sentinelView, setSentinelView] = useState<'dashboard' | 'login'>('dashboard');

  // Simple scroll function
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const downloadCooldownRef = React.useRef(false);
  const triggerResumeDownload = (e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
    }
    if (downloadCooldownRef.current) return;
    downloadCooldownRef.current = true;
    setTimeout(() => {
      downloadCooldownRef.current = false;
    }, 1500);

    const link = document.createElement('a');
    link.href = '/assets/yash_gupta_resume.pdf';
    link.download = 'Yash_Gupta_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <TubesBackground />
      <div className="portfolio-canvas">
      {/* Background decorations */}
      <div className="portfolio-grid-bg"></div>
      <div className="portfolio-glow-mesh"></div>
      <div className="portfolio-vignette"></div>

      {/* Main Header / Navigation */}
      <header className="portfolio-header">
        <div className="portfolio-logo">
          <div className="portfolio-logo-dot"></div>
          <span>Yash Gupta</span>
          <span className="portfolio-logo-tag">AI/ML</span>
        </div>
        
        <nav className="portfolio-nav">
          <button onClick={() => scrollToSection('about')} className="portfolio-nav-link">About</button>
          <button onClick={() => scrollToSection('stack')} className="portfolio-nav-link">Tech Stack</button>
          <button onClick={() => scrollToSection('projects')} className="portfolio-nav-link">Projects</button>
          <button onClick={() => scrollToSection('experience')} className="portfolio-nav-link">Experience</button>
          <button onClick={() => scrollToSection('contact')} className="portfolio-nav-link">Contact</button>
        </nav>
        <div className="portfolio-header-cta">
          <LightBeamButton 
            onClick={() => scrollToSection('contact')} 
            style={{ padding: '8px 18px', fontSize: '13px' }}
          >
            <span>Hire Me</span>
          </LightBeamButton>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="portfolio-hero-section">
        <div className="portfolio-hero-content">
          <div className="hero-eyebrow">
            <Cpu size={14} />
            <span>AI Engineer & Full-Stack Builder</span>
          </div>
          
          <h1 className="hero-headline">
            <span>Hi, I'm <span className="hero-headline-gradient">Yash Gupta</span>.</span>
            <span>Building AI Products</span>
            <span>That Solve <span className="hero-headline-gradient">Real Problems.</span></span>
          </h1>

          <p className="hero-subtitle">
            AI Engineer focused on Generative AI, Full Stack Development, Automation and Cyber Security. Building intelligent software with modern technologies that users love.
          </p>

          <div className="hero-btn-row">
            <LightBeamButton onClick={() => scrollToSection('projects')}>
              <span>View Projects</span>
              <ArrowRight size={16} />
            </LightBeamButton>
            
            <a 
              href="/assets/yash_gupta_resume.pdf" 
              download="Yash_Gupta_Resume.pdf"
              className="btn-secondary"
              onClick={triggerResumeDownload}
              onMouseEnter={triggerResumeDownload}
            >
              <Download size={16} />
              <span>Download Resume</span>
            </a>
          </div>
        </div>

        <div className="portrait-container">
          <div className="portrait-glow"></div>
          <div className="portrait-frame">
            <img 
              src="/assets/yash_headshot.jpg" 
              alt="Yash Gupta" 
              className="portrait-img"
            />
          </div>
          
          {/* Scroll Indicator */}
          <div className="scroll-indicator">
            <div className="scroll-line">
              <div className="scroll-line-glow"></div>
            </div>
            <span>Scroll to explore</span>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="section-wrapper">
        <div className="section-header">
          <span className="section-eyebrow">Philosophy & Profile</span>
          <h2 className="section-title">Who I Am</h2>
        </div>

        <div className="about-grid" style={{ marginBottom: '60px' }}>
          <div className="philosophy-card">
            <div className="philosophy-title">My Philosophy</div>
            <p className="philosophy-text">
              "I enjoy building software that solves practical problems. From AI automation to cybersecurity and intelligent web applications, I like creating products that people actually use."
            </p>
          </div>

          <div className="timeline-list">
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-time">Current</div>
              <div className="timeline-title">B.Tech CSE (AI & ML)</div>
              <p className="timeline-desc">Specializing in machine learning architectures, agentic workflows, and cloud-native development.</p>
            </div>
            
            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-time">Leadership</div>
              <div className="timeline-title">President — Media Scoop</div>
              <p className="timeline-desc">Managing student media operations, directing technical initiatives, and leading creative projects.</p>
            </div>

            <div className="timeline-item">
              <div className="timeline-dot"></div>
              <div className="timeline-time">Core Focus</div>
              <div className="timeline-title">Building AI Products</div>
              <p className="timeline-desc">Fusing large language models, retrieval augmented generation, and custom workflows into production systems.</p>
            </div>
          </div>
        </div>

        {/* Core Capabilities Bento Grid */}
        <div style={{ marginTop: '80px' }}>
          <span className="section-eyebrow" style={{ marginBottom: '12px', display: 'block' }}>Key Competencies</span>
          <h3 className="section-title" style={{ fontSize: '28px', marginBottom: '36px' }}>Domains of Focus</h3>
          <MagicBento 
            enableStars={true}
            enableSpotlight={true}
            enableBorderGlow={true}
            glowColor="0, 242, 254" 
          />
        </div>
      </section>

      {/* TECH STACK SECTION */}
      <section id="stack" className="section-wrapper">
        <div className="section-header">
          <span className="section-eyebrow">Skills & Capabilities</span>
          <h2 className="section-title">The baselines I build on</h2>
        </div>

        <div className="stack-grid">
          {/* Category AI */}
          <div className="stack-card">
            <div className="stack-card-header">
              <div className="stack-card-icon"><Cpu size={18} /></div>
              <h3 className="stack-card-title">Artificial Intelligence</h3>
            </div>
            <div className="stack-tags">
              <span className="stack-tag">Gemini API</span>
              <span className="stack-tag">OpenAI</span>
              <span className="stack-tag">Prompt Eng.</span>
              <span className="stack-tag">LLMs</span>
              <span className="stack-tag">RAG</span>
              <span className="stack-tag">AI Agentic Workflows</span>
            </div>
          </div>

          {/* Category Cyber Security */}
          <div className="stack-card">
            <div className="stack-card-header">
              <div className="stack-card-icon"><Shield size={18} /></div>
              <h3 className="stack-card-title">Cyber Security</h3>
            </div>
            <div className="stack-tags">
              <span className="stack-tag">URL Intel</span>
              <span className="stack-tag">QR Security</span>
              <span className="stack-tag">WHOIS & DNS</span>
              <span className="stack-tag">SSL Audits</span>
              <span className="stack-tag">Threat Detection</span>
            </div>
          </div>

          {/* Category Automation */}
          <div className="stack-card">
            <div className="stack-card-header">
              <div className="stack-card-icon"><Terminal size={18} /></div>
              <h3 className="stack-card-title">Automation</h3>
            </div>
            <div className="stack-tags">
              <span className="stack-tag">n8n Workflows</span>
              <span className="stack-tag">Gmail API</span>
              <span className="stack-tag">Google Sheets API</span>
              <span className="stack-tag">Cron Automations</span>
            </div>
          </div>

          {/* Category Frontend */}
          <div className="stack-card">
            <div className="stack-card-header">
              <div className="stack-card-icon"><Layers size={18} /></div>
              <h3 className="stack-card-title">Frontend Stack</h3>
            </div>
            <div className="stack-tags">
              <span className="stack-tag">Next.js</span>
              <span className="stack-tag">React</span>
              <span className="stack-tag">TypeScript</span>
              <span className="stack-tag">JavaScript</span>
              <span className="stack-tag">HTML5 & CSS3</span>
              <span className="stack-tag">TailwindCSS</span>
            </div>
          </div>

          {/* Category Backend */}
          <div className="stack-card">
            <div className="stack-card-header">
              <div className="stack-card-icon"><Settings size={18} /></div>
              <h3 className="stack-card-title">Backend & APIs</h3>
            </div>
            <div className="stack-tags">
              <span className="stack-tag">Node.js</span>
              <span className="stack-tag">Express.js</span>
              <span className="stack-tag">Prisma ORM</span>
              <span className="stack-tag">RESTful APIs</span>
            </div>
          </div>

          {/* Category Databases */}
          <div className="stack-card">
            <div className="stack-card-header">
              <div className="stack-card-icon"><Database size={18} /></div>
              <h3 className="stack-card-title">Databases</h3>
            </div>
            <div className="stack-tags">
              <span className="stack-tag">PostgreSQL</span>
              <span className="stack-tag">MongoDB</span>
              <span className="stack-tag">Neon DB</span>
            </div>
          </div>

          {/* Category Dev Tools */}
          <div className="stack-card">
            <div className="stack-card-header">
              <div className="stack-card-icon"><Grid size={18} /></div>
              <h3 className="stack-card-title">Developer Tools</h3>
            </div>
            <div className="stack-tags">
              <span className="stack-tag">Git & GitHub</span>
              <span className="stack-tag">Vercel Deployments</span>
              <span className="stack-tag">Postman</span>
              <span className="stack-tag">VS Code</span>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS SECTION */}
      <section id="projects" className="section-wrapper">
        <div className="section-header">
          <span className="section-eyebrow">Showcase</span>
          <h2 className="section-title">Featured Products</h2>
        </div>

        <div className="projects-list">
          {/* Project 1: Sentinel AI */}
          <div className="project-card">
            <div className="project-info">
              <div className="project-header">
                <div className="project-title-row">
                  <h3 className="project-name">Sentinel AI</h3>
                  <span className="portfolio-logo-tag" style={{ background: 'rgba(121, 40, 202, 0.1)', border: '1px solid rgba(121, 40, 202, 0.2)', color: 'var(--accent-violet)' }}>Security</span>
                </div>
                <p className="project-desc">
                  An AI-powered cyber threat intelligence platform capable of analyzing URLs, QR codes, DNS records, SSL certificates, and active phishing indicators in real-time.
                </p>
                <div className="project-tags">
                  <span className="project-tag">Next.js</span>
                  <span className="project-tag">Prisma</span>
                  <span className="project-tag">PostgreSQL</span>
                  <span className="project-tag">Gemini API</span>
                  <span className="project-tag">BetterAuth</span>
                  <span className="project-tag">Vercel</span>
                </div>
              </div>

              <div>
                {/* Embedded view toggling within the card */}
                <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
                  <button 
                    onClick={() => setSentinelView('dashboard')}
                    className={`btn-secondary`}
                    style={{ 
                      height: '28px', 
                      padding: '0 12px', 
                      fontSize: '11px', 
                      background: sentinelView === 'dashboard' ? 'rgba(255,255,255,0.06)' : 'transparent',
                      borderColor: sentinelView === 'dashboard' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)'
                    }}
                  >
                    Dashboard View
                  </button>
                  <button 
                    onClick={() => setSentinelView('login')}
                    className={`btn-secondary`}
                    style={{ 
                      height: '28px', 
                      padding: '0 12px', 
                      fontSize: '11px', 
                      background: sentinelView === 'login' ? 'rgba(255,255,255,0.06)' : 'transparent',
                      borderColor: sentinelView === 'login' ? 'rgba(255,255,255,0.2)' : 'rgba(255,255,255,0.08)'
                    }}
                  >
                    Login Screen View
                  </button>
                </div>

                <div className="project-actions">
                  <a 
                    href="https://sentinel-ai-omega-two.vercel.app/auth/sign-in" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="project-btn-primary"
                    style={{ textDecoration: 'none' }}
                  >
                    <span>Live Demo</span>
                    <Globe size={14} />
                  </a>
                  <button className="project-btn-secondary">
                    <GithubIcon size={14} />
                    <span>View GitHub</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="project-media">
              <img 
                src={sentinelView === 'dashboard' ? '/assets/sentinel_dashboard.png' : '/assets/sentinel_login.png'} 
                alt="Sentinel AI Threat Intelligence Platform Mockup" 
                className="project-img"
              />
            </div>
          </div>

          {/* Project 2: AI Lead Generation Automation */}
          <div className="project-card">
            <div className="project-info">
              <div className="project-header">
                <div className="project-title-row">
                  <h3 className="project-name">AI Lead Generation Automation</h3>
                  <span className="portfolio-logo-tag" style={{ background: 'rgba(0, 112, 243, 0.1)', border: '1px solid rgba(0, 112, 243, 0.2)', color: 'var(--accent-blue)' }}>Workflow</span>
                </div>
                <p className="project-desc">
                  An end-to-end AI automation agent built using n8n. It discovers potential business leads, researches company directories, generates highly personalized outreach templates using LLMs, and schedules drafts inside Gmail automatically.
                </p>
                <div className="project-tags">
                  <span className="project-tag">n8n</span>
                  <span className="project-tag">Gemini API</span>
                  <span className="project-tag">OpenRouter</span>
                  <span className="project-tag">Google Sheets API</span>
                  <span className="project-tag">Gmail API</span>
                </div>
              </div>

              <div className="project-actions">
                <button className="project-btn-primary">
                  <span>View Workflow</span>
                  <ExternalLink size={14} />
                </button>
                <button className="project-btn-secondary">
                  <Terminal size={14} />
                  <span>Config Details</span>
                </button>
              </div>
            </div>

            <div className="project-media">
              <img 
                src="/assets/n8n_workflow.png" 
                alt="AI Lead Generation n8n workflow graph mockup" 
                className="project-img"
              />
            </div>
          </div>

          {/* Project 3: Smart Plant Monitoring System */}
          <div className="project-card">
            <div className="project-info">
              <div className="project-header">
                <div className="project-title-row">
                  <h3 className="project-name">Smart Plant Monitoring System</h3>
                  <span className="portfolio-logo-tag" style={{ background: 'rgba(0, 242, 254, 0.1)', border: '1px solid rgba(0, 242, 254, 0.2)', color: 'var(--accent-cyan)' }}>IoT</span>
                </div>
                <p className="project-desc">
                  An IoT-based plant monitoring dashboard. It collects sensor values (ambient temperature, soil moisture, sunlight level) via hardware microcontrollers, transmits readings to a live cloud pipeline, and offers AI analytics regarding predictive plant health metrics.
                </p>
                <div className="project-tags">
                  <span className="project-tag">IoT Hardware</span>
                  <span className="project-tag">Arduino Core</span>
                  <span className="project-tag">Analog Sensors</span>
                  <span className="project-tag">AI Predictions</span>
                  <span className="project-tag">Realtime Analytics</span>
                </div>
              </div>

              <div className="project-actions">
                <button className="project-btn-primary">
                  <span>Live Feed</span>
                  <Globe size={14} />
                </button>
                <button className="project-btn-secondary">
                  <GithubIcon size={14} />
                  <span>Hardware Repo</span>
                </button>
              </div>
            </div>

            <div className="project-media">
              <img 
                src="/assets/plant_monitor.png" 
                alt="IoT Plant Monitoring Live Dashboard Mockup" 
                className="project-img"
              />
            </div>
          </div>

          {/* Project 4: Health Monitoring System */}
          <div className="project-card">
            <div className="project-info">
              <div className="project-header">
                <div className="project-title-row">
                  <h3 className="project-name">Health Monitoring System</h3>
                  <span className="portfolio-logo-tag" style={{ background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.2)', color: '#ef4444' }}>Healthcare</span>
                </div>
                <p className="project-desc">
                  A high-fidelity patient telemetry system collecting real-time patient vitals. Features include an interactive live ECG waveform graph, instant threshold breaches alerts, and a diagnostic summary drawer powered by clinical LLM logic.
                </p>
                <div className="project-tags">
                  <span className="project-tag">Telemetry API</span>
                  <span className="project-tag">WebSocket Server</span>
                  <span className="project-tag">ECG Plotter</span>
                  <span className="project-tag">LLM Diagnostics</span>
                </div>
              </div>

              <div className="project-actions">
                <a 
                  href="https://iot-project-liard.vercel.app/login" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="project-btn-primary"
                  style={{ textDecoration: 'none' }}
                >
                  <span>View Monitor</span>
                  <Globe size={14} />
                </a>
                <button className="project-btn-secondary">
                  <GithubIcon size={14} />
                  <span>System Repo</span>
                </button>
              </div>
            </div>

            <div className="project-media">
              <img 
                src="/assets/health_monitor.png" 
                alt="Healthcare Patient Monitoring System Mockup" 
                className="project-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE SECTION */}
      <section id="experience" className="section-wrapper">
        <div className="section-header">
          <span className="section-eyebrow">Professional Timeline</span>
          <h2 className="section-title">Work Experience</h2>
        </div>

        <div className="experience-list">
          <div className="exp-card">
            <div className="exp-left">
              <span className="exp-time">Current</span>
              <h3 className="exp-company">Media Scoop</h3>
              <span className="exp-role">President</span>
            </div>
            <div className="exp-desc">
              Directing technical platforms, optimizing digital infrastructure, managing a cross-functional creative team of student journalists, and administering social publications. Lead developer for publishing automation tools.
            </div>
          </div>

          <div className="exp-card">
            <div className="exp-left">
              <span className="exp-time">Summer 2025</span>
              <h3 className="exp-company">Digital Branding Agency</h3>
              <span className="exp-role">Branding Intern</span>
            </div>
            <div className="exp-desc">
              Analyzed social outreach strategies, deployed branding assets, engineered workflow systems for content analytics, and optimized multi-platform digital engagement channels.
            </div>
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS & ACHIEVEMENTS SECTION */}
      <section id="achievements" className="section-wrapper">
        <div className="section-header">
          <span className="section-eyebrow">Credentials & Milestones</span>
          <h2 className="section-title">Certifications & Achievements</h2>
        </div>

        <div className="certs-grid">
          <a 
            href="/assets/azure_ai_fundamentals.pdf" 
            target="_blank" 
            rel="noreferrer" 
            className="cert-card"
            style={{ textDecoration: 'none' }}
          >
            <div className="cert-icon"><Award size={18} /></div>
            <div className="cert-info" style={{ flexGrow: 1 }}>
              <span className="cert-title">Azure AI Fundamentals</span>
              <span className="cert-issuer">Microsoft (verify.certiport.com: cSax-uScT)</span>
            </div>
            <ExternalLink size={14} style={{ opacity: 0.4 }} />
          </a>

          <a 
            href="/assets/google_analytics.pdf" 
            target="_blank" 
            rel="noreferrer" 
            className="cert-card"
            style={{ textDecoration: 'none' }}
          >
            <div className="cert-icon"><Award size={18} /></div>
            <div className="cert-info" style={{ flexGrow: 1 }}>
              <span className="cert-title">Google Analytics Certification</span>
              <span className="cert-issuer">Google Analytics (ID: 153459610)</span>
            </div>
            <ExternalLink size={14} style={{ opacity: 0.4 }} />
          </a>

          <a 
            href="/assets/azure_fundamentals.pdf" 
            target="_blank" 
            rel="noreferrer" 
            className="cert-card"
            style={{ textDecoration: 'none' }}
          >
            <div className="cert-icon"><Award size={18} /></div>
            <div className="cert-info" style={{ flexGrow: 1 }}>
              <span className="cert-title">Azure Fundamentals</span>
              <span className="cert-issuer">Microsoft (verify.certiport.com: exYS-4TVd)</span>
            </div>
            <ExternalLink size={14} style={{ opacity: 0.4 }} />
          </a>

          <a 
            href="/assets/figma_completion.pdf" 
            target="_blank" 
            rel="noreferrer" 
            className="cert-card"
            style={{ textDecoration: 'none' }}
          >
            <div className="cert-icon"><Award size={18} /></div>
            <div className="cert-info" style={{ flexGrow: 1 }}>
              <span className="cert-title">Introduction to Figma</span>
              <span className="cert-issuer">Simplilearn (Code: 8603825)</span>
            </div>
            <ExternalLink size={14} style={{ opacity: 0.4 }} />
          </a>
        </div>

        <div className="achievements-grid">
          <div className="achievement-card">
            <div className="ach-top">
              <span className="ach-number">MS</span>
              <span className="ach-title">Media Scoop President</span>
            </div>
            <p className="ach-desc">Elected to govern media networks and head internal developer teams.</p>
          </div>

          <div className="achievement-card">
            <div className="ach-top">
              <span className="ach-number">10+</span>
              <span className="ach-title">AI Projects Built</span>
            </div>
            <p className="ach-desc">Engineered applications incorporating n8n, OpenAI/Gemini, and Pinecone vectors.</p>
          </div>

          <div className="achievement-card">
            <div className="ach-top">
              <span className="ach-number">OS</span>
              <span className="ach-title">Open Source Contributor</span>
            </div>
            <p className="ach-desc">Merged PRs in modern automation libraries and LLM agent ecosystems.</p>
          </div>


        </div>
      </section>



      {/* CONTACT SECTION */}
      <section id="contact" className="section-wrapper" style={{ marginBottom: '80px' }}>
        <div className="contact-wrapper">
          <h2 className="contact-title">Let's Build Something Amazing Together</h2>
          <p className="contact-subtitle">
            If you're looking for an engineer who builds functional, premium software products driven by generative AI integrations, I'd love to connect.
          </p>

          <div className="contact-grid">
            <a href="mailto:iamyash.200@gmail.com" className="contact-link-card">
              <Mail />
              <span>iamyash.200@gmail.com</span>
            </a>
            
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="contact-link-card">
              <LinkedinIcon />
              <span>LinkedIn /yashgupta</span>
            </a>

            <a href="https://github.com" target="_blank" rel="noreferrer" className="contact-link-card">
              <GithubIcon />
              <span>GitHub /yashgupta</span>
            </a>

            <a 
              href="/assets/yash_gupta_resume.pdf" 
              download="Yash_Gupta_Resume.pdf"
              className="contact-link-card"
              onClick={triggerResumeDownload}
              onMouseEnter={triggerResumeDownload}
            >
              <FileText />
              <span>Resume PDF</span>
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="portfolio-footer">
        <div className="footer-logo">
          <div className="portfolio-logo-dot"></div>
          <span>Yash Gupta</span>
        </div>
        <p>Designed & Developed by Yash Gupta</p>
      </footer>
    </div>
    </>
  );
};
