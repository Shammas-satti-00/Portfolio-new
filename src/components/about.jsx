import { useState, useEffect } from 'react'

const About = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.2 }
    )
    const element = document.getElementById('about')
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const coreDomains = [
    { title: 'Gameplay Systems', desc: 'Player controllers, modular weapons, and core game loops in C#.', icon: '🎮', color: '#0f172a' },
    { title: 'Physics & Simulation', desc: 'Flight handling, vehicle movement, checkpoints, and mission flow.', icon: '✈️', color: '#3b82f6' },
    { title: 'Game Design', desc: 'Level layouts, combat pacing, difficulty balance, and controls.', icon: '🎯', color: '#f59e0b' },
    { title: 'Multiplayer & WebGL', desc: 'Photon PUN lobbies and browser-based 3D games with Three.js.', icon: '🌐', color: '#10b981' },
  ]

  const highlights = [
    'Unity 3D / 2D & C#',
    'Flight & Vehicle Physics',
    'OpenGL & WebGL (Three.js)',
    'Photon PUN Multiplayer',
    'GOAP & State Machine AI',
    'Profiling & Debugging',
  ]

  return (
    <section id="about" className="about-section">
      <div className="section-container">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">
          Computer Science graduate building games, simulations, and interactive apps.
        </p>

        <div className="about-layout">

          {/* ── Left Column ── */}
          <div className={`about-left ${isVisible ? 'about-anim-left' : ''}`}>
            <div className="about-bio-card">
              <div className="bio-label">Who I Am</div>
              <h3 className="bio-heading">
                Building <span>games and systems</span> that play well.
              </h3>
              <p className="bio-body">
                I&apos;m Shammas-ul-Islam, a Computer Science graduate working mainly with Unity, C#, and 3D gameplay systems. Most of my time goes into flight physics, combat mechanics, multiplayer prototypes, and shipping playable builds.
              </p>
              <p className="bio-body">
                Outside Unity, I also work with C++, Python, JavaScript, React, and Flask, and recently started working on WebGL games and Solidity smart contract integrations.
              </p>

              {/* Info chips */}
              <div className="bio-chips">
                <div className="bio-chip">
                  <span className="chip-icon">🎓</span>
                  <span>BS Computer Science — PMAS Arid University</span>
                </div>
                <div className="bio-chip">
                  <span className="chip-icon">📍</span>
                  <span>Islamabad, Pakistan</span>
                </div>
                <div className="bio-chip">
                  <span className="chip-icon">💼</span>
                  <span>Open to Game Dev Opportunities</span>
                </div>
              </div>

              <div className="about-actions">
                <a
                  href="/Shammas Unity Game Developer Resume.pdf"
                  download="Shammas Unity Game Developer Resume.pdf"
                  className="btn-rect btn-rect-primary"
                >
                  Resume
                </a>
                <a
                  href="/Shammas_Updated_CV.pdf"
                  download="Shammas_Updated_CV.pdf"
                  className="btn-rect"
                >
                  Standard CV
                </a>
                <a
                  href="/Shammas Europass Standarad.pdf"
                  download="Shammas Europass Standard.pdf"
                  className="btn-rect"
                >
                  Europass CV
                </a>
                <a
                  href="https://github.com/Shammas-satti-00"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-rect btn-rect-ghost"
                >
                  GitHub ↗
                </a>
              </div>
            </div>
          </div>

          {/* ── Right Column ── */}
          <div className={`about-right ${isVisible ? 'about-anim-right' : ''}`}>

            {/* Domain cards */}
            <div className="domains-grid">
              {coreDomains.map((domain, i) => (
                <div
                  key={i}
                  className="domain-card"
                  style={{ '--card-color': domain.color }}
                >
                  <div className="domain-icon-wrap">
                    <span className="domain-icon">{domain.icon}</span>
                  </div>
                  <h4 className="domain-title">{domain.title}</h4>
                  <p className="domain-desc">{domain.desc}</p>
                </div>
              ))}
            </div>

            {/* Highlights list */}
            <div className="highlights-card">
              <h4 className="highlights-heading">What I Do Best</h4>
              <ul className="highlights-list">
                {highlights.map((item, i) => (
                  <li key={i}>
                    <span className="hl-check">▸</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
          background: var(--bg-primary);
          padding: 80px 0;
          align-items: flex-start;
        }

        /* ── Grid layout ── */
        .about-layout {
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 3rem;
          align-items: start;
        }

        /* ── Animations ── */
        .about-left {
          opacity: 0;
          transform: translateX(-20px);
        }
        .about-anim-left {
          animation: slideInLeft 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .about-right {
          opacity: 0;
          transform: translateX(20px);
        }
        .about-anim-right {
          animation: slideInRight 0.6s 0.1s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes slideInLeft { to { opacity:1; transform: translateX(0); } }
        @keyframes slideInRight { to { opacity:1; transform: translateX(0); } }

        /* ── Bio Card ── */
        .about-bio-card {
          background: rgba(15, 23, 42, 0.02);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 3rem;
          position: relative;
          overflow: hidden;
          box-shadow: 0 10px 40px -10px rgba(0,0,0,0.05);
        }

        .about-bio-card::before {
          content: '';
          position: absolute;
          top: 0; left: 0; right: 0;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(15, 23, 42, 0.2) 20%, rgba(15, 23, 42, 0.2) 80%, transparent);
        }

        [data-theme="dark"] .about-bio-card {
          background: rgba(15, 23, 42, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        [data-theme="dark"] .about-bio-card::before {
          height: 1px;
          background: linear-gradient(90deg, transparent 5%, rgba(255, 255, 255, 0.15) 25%, rgba(255, 255, 255, 0.15) 75%, transparent 95%);
        }

        .bio-label {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--text-muted);
          font-family: var(--font-mono);
          margin-bottom: 1.25rem;
        }

        .bio-heading {
          font-size: 1.75rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          line-height: 1.3;
          margin-bottom: 1.2rem;
        }

        .bio-heading span {
          color: var(--text-primary);
          -webkit-text-fill-color: unset;
        }

        .bio-body {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.75;
          margin-bottom: 1rem;
        }

        .bio-chips {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          margin: 1.5rem 0;
          padding: 1.25rem;
          background: rgba(15, 23, 42, 0.03);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border-radius: 16px;
          border: 1px solid var(--border-color);
        }
        
        [data-theme="dark"] .bio-chips {
          background: rgba(255, 255, 255, 0.03);
        }

        .bio-chip {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-size: 0.88rem;
          color: var(--text-secondary);
        }

        .chip-icon {
          font-size: 1rem;
          flex-shrink: 0;
        }

        .about-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.7rem;
          margin-top: 1.75rem;
          padding-top: 1.35rem;
          border-top: 1px solid var(--border-color);
        }

        .btn-rect {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.7rem 1.35rem;
          border-radius: 4px;
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-size: 0.85rem;
          font-weight: 700;
          font-family: var(--font-sans);
          letter-spacing: 0.02em;
          text-decoration: none;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .btn-rect:hover {
          border-color: var(--text-primary);
          background: var(--bg-tertiary);
          transform: translateY(-1px);
        }

        .btn-rect-primary {
          background: var(--btn-primary-bg);
          border-color: var(--btn-primary-bg);
          color: var(--btn-primary-text);
        }

        .btn-rect-primary:hover {
          background: var(--btn-primary-hover);
          border-color: var(--btn-primary-hover);
        }

        .btn-rect-ghost {
          background: transparent;
        }

        /* ── Domain Cards ── */
        .domains-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 0.75rem;
          margin-bottom: 1rem;
        }

        .domain-card {
          background: rgba(15, 23, 42, 0.02);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 1.5rem;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          overflow: hidden;
          box-shadow: 0 4px 20px rgba(0,0,0,0.02);
        }
        
        [data-theme="dark"] .domain-card {
          background: rgba(15, 23, 42, 0.3);
          border-color: rgba(255, 255, 255, 0.05);
        }

        .domain-card::after {
          content: '';
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: var(--text-primary);
          opacity: 0;
          transition: opacity 0.2s ease;
        }

        .domain-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0, 0, 0, 0.06);
          border-color: #cbd5e1;
        }

        .domain-card:hover::after { opacity: 1; }

        .domain-icon-wrap {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: var(--bg-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.1rem;
          margin-bottom: 0.75rem;
        }

        .domain-title {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.3rem;
          font-family: var(--font-sans);
          letter-spacing: -0.01em;
        }

        .domain-desc {
          font-size: 0.78rem;
          color: var(--text-muted);
          line-height: 1.5;
          font-family: var(--font-sans);
        }

        /* ── Highlights ── */
        .highlights-card {
          background: rgba(15, 23, 42, 0.02);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 1.5rem;
          box-shadow: 0 4px 20px rgba(0,0,0,0.02);
        }
        
        [data-theme="dark"] .highlights-card {
          background: rgba(15, 23, 42, 0.3);
          border-color: rgba(255, 255, 255, 0.05);
        }

        .highlights-heading {
          font-size: 0.9rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 1rem;
          padding-bottom: 0.7rem;
          border-bottom: 1px solid var(--border-color);
          font-family: var(--font-sans);
          letter-spacing: -0.01em;
        }

        .highlights-list {
          list-style: none;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.4rem;
        }

        .highlights-list li {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.82rem;
          color: var(--text-secondary);
          padding: 0.25rem 0;
        }

        .hl-check {
          color: var(--text-muted);
          font-size: 0.7rem;
          flex-shrink: 0;
        }

        /* ── Responsive ── */
        @media (max-width: 1024px) {
          .about-layout { gap: 2rem; }
        }

        @media (max-width: 768px) {
          .about-layout { grid-template-columns: 1fr; }
          .about-right { order: -1; }
          .bio-heading { font-size: 1.5rem; }
          .highlights-list { grid-template-columns: 1fr; }
          .about-actions { justify-content: flex-start; }
        }

        @media (max-width: 540px) {
          .about-bio-card { padding: 1.5rem; }
          .bio-heading { font-size: 1.3rem; }
          .domains-grid { grid-template-columns: 1fr; }
          .btn-rect { flex: 1 1 calc(50% - 0.35rem); }
        }
      `}</style>
    </section>
  )
}

export default About
