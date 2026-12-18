import { useState, useEffect } from 'react'

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeCard, setActiveCard] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.15 }
    )
    const element = document.getElementById('skills')
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const skillCategories = [
    {
      title: 'Unity & Gameplay',
      code: '01',
      accent: '#3b82f6',
      desc: 'Daily tools I use to build gameplay mechanics, controls, and levels.',
      skills: [
        { name: 'Unity 3D / 2D', detail: 'Prefabs, physics setup, animations, UI Canvas, WebGL builds' },
        { name: 'C# Scripting', detail: 'OOP, events, coroutines, player and game-state managers' },
        { name: 'Combat & Controls', detail: 'Weapons, cooldowns, firing VFX, flight and vehicle handling' },
        { name: 'Level Setup', detail: '3D scenes, chunk-based layouts, checkpoints, mission flow' },
      ],
    },
    {
      title: 'Graphics & Performance',
      code: '02',
      accent: '#0ea5e9',
      desc: 'C++ basics, custom rendering, game physics math, and debugging.',
      skills: [
        { name: 'C++', detail: 'Pointers, OOP, data structures, OpenGL game projects' },
        { name: 'OpenGL & Shaders', detail: '2D/3D rendering, collisions, and basic shader work' },
        { name: 'Physics & Math', detail: 'Raycasting, Rigidbodies, vectors, drag and flight forces' },
        { name: 'Debugging & Profiling', detail: 'Unity Profiler, draw calls, frame-rate fixes, QA logs' },
      ],
    },
    {
      title: 'AI, Web & Web3',
      code: '03',
      accent: '#10b981',
      desc: 'Enemy AI, web apps, backend basics, and recent browser/Web3 work.',
      skills: [
        { name: 'Game AI', detail: 'State machines, GOAP planning, enemy tracking' },
        { name: 'Git & GitHub', detail: 'Branching, pull requests, and team repos' },
        { name: 'Python & Full-Stack', detail: 'Flask APIs, React, Node.js, MongoDB, PyTorch/OpenCV' },
        { name: 'WebGL & Web3', detail: 'Three.js browser games, Solidity, wallet and claim flows' },
      ],
    },
  ]

  const tags = [
    'Unity 3D & 2D', 'C# Gameplay', 'Flight Physics',
    'Vehicle Controllers', 'Photon PUN', 'Three.js / WebGL',
    'GOAP AI', 'State Machines', 'Unity Profiler',
    'OpenGL (C++)', 'Solidity / Web3', 'Git & GitHub',
  ]

  const activeCategory = skillCategories[activeCard]

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <div className="skills-header">
          <div>
            <h2 className="section-title">Skills & Stack</h2>
            <p className="section-subtitle">
              Tools and technologies I use across Unity games, prototypes, and web projects.
            </p>
          </div>

          {/* ── Clean Tab Switcher ── */}
          <div className={`skills-tabs ${isVisible ? 'tabs-visible' : ''}`}>
            {skillCategories.map((cat, i) => (
              <button
                key={i}
                type="button"
                className={`skill-tab ${activeCard === i ? 'skill-tab-active' : ''}`}
                onClick={() => setActiveCard(i)}
              >
                <span className="tab-code">{cat.code}</span>
                <span>{cat.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Active Skill Panel ── */}
        <div className={`skills-panel ${isVisible ? 'panel-visible' : ''}`} style={{ '--panel-accent': activeCategory.accent }}>
          <div className="panel-top-line" />

          <div key={activeCard} className="skill-panel-content">
            <div className="panel-header">
              <span className="panel-code">{activeCategory.code}</span>
              <div>
                <h3 className="panel-title">{activeCategory.title}</h3>
                <p className="panel-desc">{activeCategory.desc}</p>
              </div>
            </div>

            <div className="panel-skills-grid">
              {activeCategory.skills.map((skill, si) => (
                <div
                  key={si}
                  className="panel-skill-item"
                  style={{ animationDelay: `${si * 0.05}s` }}
                >
                  <div className="psi-marker" />
                  <div className="psi-copy">
                    <p className="psi-name">{skill.name}</p>
                    <p className="psi-detail">{skill.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Core Focus Areas (Clean Banner Header + Unobstructed Tags) ── */}
        <div className={`spec-box ${isVisible ? 'spec-visible' : ''}`}>
          <div className="spec-banner-wrap">
            <img
              src="/Build, Innovate, Explore.png"
              alt="Software Engineer, Game Developer, Simulation Enthusiast"
              className="spec-banner-img"
              loading="lazy"
            />
          </div>
          <div className="spec-content">
            <h4 className="spec-heading">Core Focus Areas</h4>
            <div className="spec-tags">
              {tags.map((tag, i) => (
                <span key={i} className="spec-tag" style={{ animationDelay: `${i * 0.025}s` }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .skills-section {
          background: var(--bg-secondary);
          padding: 96px 0;
          position: relative;
        }

        .section-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .skills-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          gap: 2rem;
          flex-wrap: wrap;
          margin-bottom: 2.5rem;
        }

        .section-title {
          font-size: 2.75rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.03em;
          line-height: 1.05;
          margin: 0 0 0.65rem;
          text-align: left;
        }

        .section-title::after {
          margin: 12px 0 0;
        }

        .section-subtitle {
          font-size: 1rem;
          color: var(--text-secondary);
          max-width: 520px;
          line-height: 1.6;
          margin: 0;
          text-align: left;
        }

        /* ── Tabs ── */
        .skills-tabs {
          display: flex;
          gap: 0.35rem;
          flex-wrap: wrap;
          background: var(--card-bg);
          padding: 5px;
          border-radius: 8px;
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-light);
          opacity: 0;
          transform: translateY(16px);
        }

        .tabs-visible {
          animation: fadeUp 0.55s ease forwards;
        }

        @keyframes fadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .skill-tab {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.58rem 1.05rem;
          background: transparent;
          border: 1px solid transparent;
          border-radius: 4px;
          font-size: 0.85rem;
          font-weight: 600;
          font-family: var(--font-sans);
          color: var(--text-secondary);
          cursor: pointer;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .skill-tab:hover {
          color: var(--text-primary);
          background: var(--bg-tertiary);
        }

        .skill-tab-active {
          background: var(--btn-primary-bg);
          color: var(--btn-primary-text);
        }

        .skill-tab-active:hover {
          background: var(--btn-primary-bg);
          color: var(--btn-primary-text);
        }

        .tab-code {
          font-size: 0.72rem;
          font-family: var(--font-mono);
          opacity: 0.65;
        }

        /* ── Active Panel ── */
        .skills-panel {
          position: relative;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 2.5rem;
          margin-bottom: 2rem;
          overflow: hidden;
          box-shadow: var(--shadow-light);
          opacity: 0;
          transform: translateY(20px);
        }

        .panel-visible {
          animation: fadeUp 0.6s 0.08s ease forwards;
        }

        .panel-top-line {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--panel-accent);
          opacity: 0.85;
          transition: background 0.3s ease;
        }

        .skill-panel-content {
          animation: panelIn 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes panelIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .panel-header {
          display: flex;
          align-items: baseline;
          gap: 1.25rem;
          margin-bottom: 2rem;
          padding-bottom: 1.35rem;
          border-bottom: 1px solid var(--border-color);
        }

        .panel-code {
          font-size: 0.85rem;
          font-weight: 700;
          font-family: var(--font-mono);
          color: var(--panel-accent);
          padding: 0.25rem 0.6rem;
          border-radius: 4px;
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          flex-shrink: 0;
        }

        .panel-title {
          font-size: 1.55rem;
          font-weight: 800;
          color: var(--text-primary);
          margin: 0 0 0.35rem;
          letter-spacing: -0.02em;
        }

        .panel-desc {
          font-size: 0.95rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin: 0;
        }

        .panel-skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.15rem;
        }

        .panel-skill-item {
          display: flex;
          gap: 1rem;
          align-items: flex-start;
          padding: 1.35rem 1.45rem;
          background: var(--bg-secondary);
          border-radius: 10px;
          border: 1px solid var(--border-color);
          transition: border-color 0.2s ease, transform 0.25s ease;
          opacity: 0;
          animation: fadeUp 0.35s ease forwards;
        }

        .panel-skill-item:hover {
          border-color: var(--panel-accent);
          transform: translateY(-2px);
        }

        .psi-marker {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--panel-accent);
          margin-top: 0.45rem;
          flex-shrink: 0;
        }

        .psi-copy {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .psi-name {
          font-size: 1rem;
          font-weight: 700;
          color: var(--text-primary);
          margin: 0;
        }

        .psi-detail {
          font-size: 0.87rem;
          color: var(--text-secondary);
          line-height: 1.5;
          margin: 0;
        }

        /* ── Core Focus Areas Card (Banner Header + Clean Tags Below) ── */
        .spec-box {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          padding: 0;
          text-align: center;
          opacity: 0;
          transform: translateY(20px);
          box-shadow: var(--shadow-medium);
          overflow: hidden;
        }

        [data-theme="dark"] .spec-box {
          background: #0a0d16;
          border-color: rgba(255, 255, 255, 0.08);
        }

        .spec-banner-wrap {
          width: 100%;
          background: #060812;
          border-bottom: 1px solid var(--border-color);
        }

        [data-theme="dark"] .spec-banner-wrap {
          border-bottom-color: rgba(255, 255, 255, 0.06);
        }

        .spec-banner-img {
          width: 100%;
          height: auto;
          display: block;
        }

        .spec-content {
          padding: 2rem 2.25rem 2.25rem;
        }

        .spec-visible {
          animation: fadeUp 0.65s 0.18s ease forwards;
        }

        .spec-heading {
          font-size: 0.78rem;
          font-weight: 700;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.12em;
          color: var(--text-muted);
          margin: 0 0 1.3rem;
        }

        .spec-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.6rem;
          justify-content: center;
          max-width: 880px;
          margin: 0 auto;
        }

        .spec-tag {
          font-size: 0.8rem;
          font-weight: 600;
          font-family: var(--font-mono);
          padding: 6px 14px;
          border-radius: 4px;
          background: var(--bg-secondary);
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
          cursor: default;
          transition: all 0.2s ease;
          opacity: 0;
          animation: fadeUp 0.35s ease forwards;
        }

        [data-theme="dark"] .spec-tag {
          background: rgba(255, 255, 255, 0.04);
          border-color: rgba(255, 255, 255, 0.1);
          color: #cbd5e1;
        }

        .spec-tag:hover {
          background: var(--btn-primary-bg);
          border-color: var(--btn-primary-bg);
          color: var(--btn-primary-text);
          transform: translateY(-2px);
        }

        @media (max-width: 900px) {
          .skills-header {
            flex-direction: column;
            align-items: flex-start;
          }
          .panel-skills-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .skills-section { padding: 64px 0; }
          .section-title { font-size: 2.15rem; }
          .skills-panel { padding: 1.5rem; }
          .panel-header {
            flex-direction: column;
            gap: 0.7rem;
          }
          .skill-tab {
            padding: 0.5rem 0.85rem;
            font-size: 0.8rem;
          }
          .spec-content {
            padding: 1.5rem 1.25rem 1.75rem;
          }
        }
      `}</style>
    </section>
  )
}

export default Skills
