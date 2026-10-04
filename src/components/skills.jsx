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
      title: 'Game Dev Core',
      icon: '🎮',
      color: '#0f172a',
      desc: 'Building immersive, performant gameplay using industry-standard tools.',
      skills: [
        { name: 'Unity 3D / 2D', detail: 'Game loop architecture, physics integration, prefab systems, UI Canvas' },
        { name: 'C# Scripting', detail: 'Advanced OOP, delegates, events, coroutines, clean architecture' },
        { name: 'Weapon & Combat Systems', detail: 'Modular weapons, rotation calc, cooldowns, firing VFX' },
        { name: 'Level Design', detail: '3D scene construction, chunk-based layouts, material application' },
      ],
    },
    {
      title: 'Graphics & Low-Level',
      icon: '⚡',
      color: '#3b82f6',
      desc: 'Understanding graphics pipelines, physics engines, and deep optimizations.',
      skills: [
        { name: 'C++ Programming', detail: 'Memory management, data structures, algorithm efficiency' },
        { name: 'OpenGL / Shaders', detail: '2D/3D custom graphics rendering, matrix math, coordinate spaces' },
        { name: 'Physics & Vectors', detail: 'Raycasting, rigidbodies, velocity, flight simulation movement' },
        { name: 'Optimization & Debugging', detail: 'Unity Profiler, GC reduction, level chunking, LOD systems' },
      ],
    },
    {
      title: 'AI & Workflows',
      icon: '🧠',
      color: '#0ea5e9',
      desc: 'Incorporating intelligent features, team workflows, and full-stack utilities.',
      skills: [
        { name: 'Game AI Systems', detail: 'State machines, pathfinding, NPC behavior, combat tracking' },
        { name: 'Git / Version Control', detail: 'GitHub, branching workflows, conflict resolution' },
        { name: 'Python & NLP', detail: 'Integrating sentiment models, automation scripting' },
        { name: 'Node.js & MongoDB', detail: 'Backend support, database management, simple REST APIs' },
      ],
    },
  ]

  const tags = [
    'Gameplay Programming', 'Physics Simulation', 'Level Generation',
    'Weapon Systems', 'Performance Optimization', 'Vector Mathematics',
    'Custom Tool Development', 'Chunk-Based Levels', 'Unity Profiling', 'OpenGL Rendering',
    'Photon PUN', 'State Machines',
  ]

  return (
    <section id="skills" className="skills-section">
      <div className="section-container">
        <h2 className="section-title">Skills & Expertise</h2>
        <p className="section-subtitle">
          Specialized in gameplay engineering, physics simulations, and interactive systems — built for real shipped titles.
        </p>

        {/* ── Category Tabs ── */}
        <div className={`skills-tabs ${isVisible ? 'tabs-visible' : ''}`}>
          {skillCategories.map((cat, i) => (
            <button
              key={i}
              className={`skill-tab ${activeCard === i ? 'skill-tab-active' : ''}`}
              style={{ '--tab-color': cat.color }}
              onClick={() => setActiveCard(i)}
            >
              <span className="tab-icon">{cat.icon}</span>
              <span>{cat.title}</span>
            </button>
          ))}
        </div>

        {/* ── Active Skill Panel ── */}
        <div className={`skills-panel ${isVisible ? 'panel-visible' : ''}`}>
          {skillCategories.map((cat, i) => (
            <div
              key={i}
              className={`skill-panel-content ${activeCard === i ? 'panel-active' : ''}`}
              style={{ '--panel-color': cat.color }}
            >
              <div className="panel-bg-glow"></div>
              <div className="panel-header">
                <div className="panel-icon">{cat.icon}</div>
                <div>
                  <h3 className="panel-title">{cat.title}</h3>
                  <p className="panel-desc">{cat.desc}</p>
                </div>
              </div>

              <div className="panel-skills-grid">
                {cat.skills.map((skill, si) => (
                  <div key={si} className="panel-skill-item" style={{ animationDelay: `${si * 0.07}s` }}>
                    <div className="psi-left">
                      <div className="psi-dot" style={{ background: cat.color }}></div>
                    </div>
                    <div>
                      <p className="psi-name">{skill.name}</p>
                      <p className="psi-detail">{skill.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Specialization Tags ── */}
        <div className={`spec-box ${isVisible ? 'spec-visible' : ''}`}>
          <div className="spec-glow"></div>
          <h4 className="spec-heading">Areas of Specialization</h4>
          <div className="spec-tags">
            {tags.map((tag, i) => (
              <span key={i} className="spec-tag" style={{ animationDelay: `${i * 0.04}s` }}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        .skills-section {
          background: var(--bg-secondary);
          padding: 100px 0;
          align-items: flex-start;
          position: relative;
        }

        /* ── Tabs ── */
        .skills-tabs {
          display: flex;
          gap: 0.75rem;
          margin-bottom: 2.5rem;
          flex-wrap: wrap;
          opacity: 0;
          transform: translateY(20px);
        }

        .tabs-visible {
          animation: fadeUp 0.6s ease forwards;
        }

        @keyframes fadeUp {
          to { opacity: 1; transform: translateY(0); }
        }

        .skill-tab {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.6rem;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 50px;
          font-size: 0.95rem;
          font-weight: 600;
          font-family: inherit;
          color: var(--text-muted);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .skill-tab:hover {
          color: var(--text-primary);
          border-color: var(--tab-color, var(--accent-primary));
          transform: translateY(-2px);
        }

        .skill-tab-active {
          background: var(--tab-color, var(--accent-primary));
          border-color: var(--tab-color, var(--accent-primary));
          color: white;
          box-shadow: 0 8px 24px -6px color-mix(in srgb, var(--tab-color, var(--accent-primary)) 60%, transparent);
          transform: translateY(-2px);
        }

        .tab-icon { font-size: 1.1rem; }

        /* ── Panel ── */
        .skills-panel {
          background: rgba(15, 23, 42, 0.02);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 3.5rem;
          margin-bottom: 3rem;
          min-height: 340px;
          position: relative;
          overflow: hidden;
          opacity: 0;
          transform: translateY(24px);
          box-shadow: 0 10px 40px -10px rgba(0,0,0,0.05);
        }

        [data-theme="dark"] .skills-panel {
          background: rgba(15, 23, 42, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .panel-visible {
          animation: fadeUp 0.65s 0.1s ease forwards;
        }

        .skill-panel-content {
          display: none;
          position: relative;
        }
        
        .panel-bg-glow {
          position: absolute;
          top: -30%;
          right: -10%;
          width: 50%;
          height: 100%;
          background: var(--panel-color);
          filter: blur(120px);
          opacity: 0.12;
          pointer-events: none;
          border-radius: 50%;
          transition: all 0.5s ease;
        }
        
        [data-theme="light"] .panel-bg-glow {
          opacity: 0.06;
        }

        .panel-active {
          display: block;
          animation: panelIn 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes panelIn {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .panel-header {
          display: flex;
          align-items: flex-start;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-color);
          position: relative;
          z-index: 2;
        }

        .panel-icon {
          font-size: 2.5rem;
          flex-shrink: 0;
          background: var(--bg-tertiary);
          width: 64px;
          height: 64px;
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border-color);
          box-shadow: 0 4px 12px rgba(0,0,0,0.05);
        }

        .panel-title {
          font-size: 1.7rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
          letter-spacing: -0.02em;
        }

        .panel-desc {
          font-size: 1rem;
          color: var(--text-muted);
          line-height: 1.6;
        }

        .panel-skills-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          position: relative;
          z-index: 2;
        }

        .panel-skill-item {
          display: flex;
          gap: 1.25rem;
          align-items: flex-start;
          padding: 1.25rem 1.5rem;
          background: var(--bg-secondary);
          border-radius: 16px;
          border: 1px solid var(--border-color);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          opacity: 0;
          animation: fadeUp 0.4s ease forwards;
          position: relative;
          overflow: hidden;
          z-index: 1;
        }
        
        .panel-skill-item::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, transparent, var(--panel-color));
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: -1;
        }

        .panel-active .panel-skill-item {
          opacity: 0;
          animation: fadeUp 0.4s ease forwards;
        }

        .panel-skill-item:hover {
          border-color: var(--panel-color);
          transform: translateY(-4px);
          box-shadow: 0 10px 30px -10px color-mix(in srgb, var(--panel-color) 40%, transparent);
        }
        
        .panel-skill-item:hover::before {
          opacity: 0.05;
        }

        .psi-left {
          padding-top: 6px;
          flex-shrink: 0;
        }

        .psi-dot {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          box-shadow: 0 0 10px var(--panel-color);
        }

        .psi-name {
          font-size: 1.05rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.3rem;
        }

        .psi-detail {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.5;
        }

        /* ── Spec Tags Box ── */
        .spec-box {
          background: rgba(15, 23, 42, 0.02);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border: 1px solid var(--border-color);
          border-radius: 24px;
          padding: 3rem;
          text-align: center;
          opacity: 0;
          transform: translateY(20px);
          box-shadow: 0 10px 40px -10px rgba(0,0,0,0.05);
          position: relative;
          overflow: hidden;
          z-index: 1;
        }

        .spec-glow {
          position: absolute;
          top: -50%;
          left: 50%;
          transform: translateX(-50%);
          width: 80%;
          height: 100%;
          background: var(--accent-primary);
          filter: blur(120px);
          opacity: 0.1;
          pointer-events: none;
          border-radius: 50%;
          z-index: -1;
        }

        [data-theme="dark"] .spec-box {
          background: rgba(15, 23, 42, 0.4);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        [data-theme="dark"] .spec-glow {
          opacity: 0.2;
        }

        .spec-visible {
          animation: fadeUp 0.65s 0.25s ease forwards;
        }

        .spec-heading {
          font-size: 1.2rem;
          font-weight: 800;
          color: var(--text-primary);
          margin-bottom: 1.75rem;
          letter-spacing: -0.01em;
        }

        .spec-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.8rem;
          justify-content: center;
        }

        .spec-tag {
          font-size: 0.85rem;
          font-weight: 500;
          font-family: 'JetBrains Mono', monospace;
          padding: 8px 18px;
          border-radius: 100px;
          background: rgba(15, 23, 42, 0.04);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
          cursor: default;
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
          opacity: 0;
          animation: fadeUp 0.4s ease forwards;
        }
        
        [data-theme="dark"] .spec-tag {
          background: rgba(255, 255, 255, 0.05);
          border-color: rgba(255, 255, 255, 0.1);
        }

        .spec-visible .spec-tag { opacity: 0; animation: fadeUp 0.4s ease forwards; }

        .spec-tag:hover {
          background: var(--text-primary);
          border-color: var(--text-primary);
          color: var(--bg-primary);
          transform: translateY(-3px) scale(1.02);
          box-shadow: 0 6px 16px rgba(0,0,0,0.1);
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .skills-panel { padding: 2rem; }
          .panel-skills-grid { grid-template-columns: 1fr; gap: 1rem; }
          .panel-header { flex-direction: column; gap: 1rem; margin-bottom: 2rem; padding-bottom: 1rem; }
          .skill-tab { padding: 0.6rem 1.2rem; font-size: 0.9rem; }
          .spec-box { padding: 2rem 1.5rem; }
        }

        @media (max-width: 480px) {
          .skills-tabs { gap: 0.5rem; }
          .skills-panel { padding: 1.5rem; }
          .panel-skill-item { padding: 1rem; }
          .spec-tag { padding: 6px 14px; font-size: 0.8rem; }
        }
      `}</style>
    </section>
  )
}

export default Skills
