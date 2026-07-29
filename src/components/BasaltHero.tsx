import React from 'react';

interface BasaltHeroProps {
  onNavigateToPortfolio: () => void;
}

export const BasaltHero: React.FC<BasaltHeroProps> = ({ onNavigateToPortfolio }) => {
  return (
    <div className="basalt-canvas">
      {/* Decorative Animated Aurora Backdrop */}
      <div className="aurora-container">
        <div className="light-blade blade-1"></div>
        <div className="light-blade blade-2"></div>
        <div className="light-blade blade-3"></div>
      </div>
      
      {/* Film-grain texture */}
      <div className="grain-overlay"></div>
      
      {/* Vignette border framing */}
      <div className="vignette-overlay"></div>

      {/* Floating Pill Nav */}
      <nav className="floating-nav">
        <div className="nav-left">
          <div className="logo-diamond"></div>
          <span className="logo-text">Basalt</span>
        </div>
        <div className="nav-center">
          <a href="#product" className="nav-link">Product</a>
          <a href="#docs" className="nav-link">Docs</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#changelog" className="nav-link">Changelog</a>
          <a href="#blog" className="nav-link">Blog</a>
        </div>
        <div className="nav-right">
          <a href="#login" className="nav-login">Log in</a>
          <button className="nav-download-pill">
            <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
              <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" style={{ display: 'none' }} />
              {/* Simple Apple Icon Path */}
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.62.71-1.16 1.85-1.01 2.96 1.09.09 2.2-.56 2.94-1.39z"/>
            </svg>
            <span>Download</span>
          </button>
        </div>
      </nav>

      {/* Main Hero Container */}
      <main className="basalt-content">
        {/* Eyebrow chip */}
        <div className="eyebrow-chip">
          <span>v2.0 – now with an AI command bar</span>
        </div>

        {/* Big H1 Headline */}
        <h1 className="basalt-headline">
          Everything you build, one <span className="basalt-gradient-word">keystroke</span> away.
        </h1>

        {/* Subtitle */}
        <p className="basalt-subtitle">
          Basalt is a unified command bar launcher for developers. Query tools, execute scripts, and manage server instances from a single, blazing-fast input field.
        </p>

        {/* Tactile Keycap Button Row */}
        <div className="keycap-row">
          <button className="keycap-btn">
            {/* Apple Logo SVG */}
            <svg viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-1 .04-2.2.67-2.92 1.49-.62.71-1.16 1.85-1.01 2.96 1.09.09 2.2-.56 2.94-1.39z" />
            </svg>
            <span>Download for Mac</span>
          </button>
          
          <button className="keycap-btn">
            {/* Windows Logo SVG */}
            <svg viewBox="0 0 24 24">
              <path d="M0 3.449L9.75 2.1v9.45H0V3.45zm0 17.1L9.75 22v-9.55H0v8.1zm10.75-18.7L24 0v11.55H10.75V1.85zM24 24l-13.25-1.85V12.45H24V24z" />
            </svg>
            <span>Download for Windows</span>
          </button>
        </div>

        {/* Install caption */}
        <p className="install-caption">
          brew install basalt — Install via homebrew or winget
        </p>

        {/* Command-Bar / Launcher Mockup */}
        <div className="launcher-mockup">
          {/* Top Search bar */}
          <div className="launcher-search-row">
            <div className="launcher-search-left">
              <svg className="launcher-search-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <div className="launcher-input-text">
                deploy staging
                <div className="launcher-caret"></div>
              </div>
            </div>
            <div className="launcher-mode-pill">Command</div>
          </div>

          {/* Result list */}
          <div className="launcher-results">
            {/* Row 1 (Active) */}
            <div className="launcher-row active">
              <div className="launcher-row-left">
                <svg className="launcher-row-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 9l3 3-3 3m5 0h3M5 20h14a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Deploy to staging</span>
                <span className="launcher-row-arg">basalt deploy staging</span>
              </div>
              <div className="launcher-shortcut">⌘ Enter</div>
            </div>

            {/* Row 2 */}
            <div className="launcher-row">
              <div className="launcher-row-left">
                <svg className="launcher-row-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
                <span>Search documentation</span>
                <span className="launcher-row-arg">~/docs/guide</span>
              </div>
              <div className="launcher-shortcut">⌘ D</div>
            </div>

            {/* Row 3 */}
            <div className="launcher-row">
              <div className="launcher-row-left">
                <svg className="launcher-row-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                </svg>
                <span>Open project directory</span>
                <span className="launcher-row-arg">~/projects/basalt</span>
              </div>
              <div className="launcher-shortcut">⌘ O</div>
            </div>

            {/* Row 4 */}
            <div className="launcher-row">
              <div className="launcher-row-left">
                <svg className="launcher-row-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
                <span>Kill active port 3000</span>
                <span className="launcher-row-arg">kill :3000</span>
              </div>
              <div className="launcher-shortcut">⌘ K</div>
            </div>
          </div>

          {/* Launcher Footer */}
          <div className="launcher-footer">
            <span className="launcher-hints">↑↓ navigate  ·  ↵ open  ·  esc dismiss</span>
            <span style={{ fontWeight: 600, letterSpacing: '0.5px' }}>BASALT</span>
          </div>
        </div>

        {/* Centered Ghost Pill Link */}
        <button className="ghost-pill-link" onClick={onNavigateToPortfolio}>
          <span>Go to Yash Gupta's Portfolio</span>
          <svg fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5" width="12" height="12">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </main>

      {/* Floating Product Hunt badge bottom right */}
      <div className="ph-badge">
        <div className="ph-logo">P</div>
        <div className="ph-text-container">
          <span className="ph-label">Featured on</span>
          <span className="ph-rank">#1 Product of the Day</span>
        </div>
      </div>
    </div>
  );
};
