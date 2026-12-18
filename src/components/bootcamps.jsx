import { useState, useEffect } from 'react'

const Bootcamps = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true) },
      { threshold: 0.15 }
    )
    const element = document.getElementById('bootcamps')
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  const bootcamps = [
    {
      id: 1,
      title: 'Game Design Bootcamp & Game Jam',
      issuer: 'The Burujan Technologies',
      date: 'May 10, 2026',
      status: 'Certificate of Achievement',
      certId: 'GDB-2026-001',
      icon: '🏆',
      certificateUrl: '/bootcamp.pdf',
      verifyUrl: 'https://theburujan.tech/verify/GDB-2026-001',
      description:
        'Completed a hands-on Game Design Bootcamp & Game Jam featuring a 2-hour rapid build challenge in Unity.',
      highlights: [
        'Built a playable 3D Unity prototype within a 2-hour deadline.',
        'Focused on core gameplay mechanics and simple player controls first.',
        'Tested and adjusted physics and pacing quickly to finish on time.',
      ],
      tags: ['Unity 3D', 'Rapid Prototyping', 'Game Jam'],
    },
  ]

  return (
    <section id="bootcamps" className="bootcamps-section">
      <div className="section-container">
        <div className="section-header-row">
          <div>
            <h2 className="section-title">Bootcamps & Game Jams</h2>
            <p className="section-subtitle">
              Game jams and workshops focused on building playable prototypes under tight deadlines.
            </p>
          </div>
        </div>

        <div className={`bootcamps-list ${isVisible ? 'bootcamps-visible' : ''}`}>
          {bootcamps.map((item) => (
            <article key={item.id} className="bootcamp-card">
              <div className="bootcamp-accent-bar" />

              <div className="bootcamp-layout">
                {/* Left Column: Meta & Credentials */}
                <div className="bootcamp-side">
                  <div className="bootcamp-top-meta">
                    <div className="bootcamp-icon-wrap" aria-hidden="true">
                      <span className="bootcamp-icon">{item.icon}</span>
                    </div>
                    <span className="bootcamp-status">
                      <span className="status-dot" />
                      {item.status}
                    </span>
                  </div>

                  <p className="bootcamp-issuer">{item.issuer}</p>
                  <p className="bootcamp-date">{item.date}</p>

                  {item.certId && (
                    <div className="cert-id-block">
                      <span className="cert-id-label">Credential ID</span>
                      <code className="cert-id-value">{item.certId}</code>
                    </div>
                  )}
                </div>

                {/* Right Column: Details & Actions */}
                <div className="bootcamp-main">
                  <h3 className="bootcamp-title">{item.title}</h3>
                  <p className="bootcamp-desc">{item.description}</p>

                  <ul className="bootcamp-highlights">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx}>
                        <span className="hl-marker" aria-hidden="true" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="bootcamp-footer">
                    <div className="bootcamp-tags">
                      {item.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="bootcamp-tag">{tag}</span>
                      ))}
                    </div>

                    <div className="bootcamp-actions">
                      {item.certificateUrl && (
                        <a
                          href={item.certificateUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-cert btn-primary-cert"
                        >
                          View Certificate <span className="btn-arrow">↗</span>
                        </a>
                      )}
                      {item.verifyUrl && (
                        <a
                          href={item.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-cert btn-verify-cert"
                        >
                          Verify Online <span className="btn-arrow">↗</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <style jsx>{`
        .bootcamps-section {
          background: var(--bg-primary);
          padding: 96px 0;
          position: relative;
        }

        .section-container {
          max-width: 1120px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .section-header-row {
          margin-bottom: 2.75rem;
        }

        .section-title {
          font-size: 2.5rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.03em;
          line-height: 1.15;
          margin-bottom: 0.65rem;
          text-align: left;
        }

        .section-title::after {
          margin: 12px 0 0;
        }

        .section-subtitle {
          font-size: 1rem;
          color: var(--text-secondary);
          max-width: 600px;
          line-height: 1.6;
          text-align: left;
          margin: 0;
        }

        .bootcamps-list {
          display: flex;
          flex-direction: column;
          gap: 1.75rem;
          opacity: 0;
          transform: translateY(20px);
          transition: opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1),
                      transform 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .bootcamps-visible {
          opacity: 1;
          transform: translateY(0);
        }

        .bootcamp-card {
          position: relative;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          overflow: hidden;
          box-shadow: var(--shadow-light);
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.3s ease,
                      box-shadow 0.3s ease;
        }

        .bootcamp-card:hover {
          transform: translateY(-4px);
          border-color: rgba(100, 116, 139, 0.45);
          box-shadow: var(--shadow-medium);
        }

        [data-theme="dark"] .bootcamp-card:hover {
          border-color: rgba(148, 163, 184, 0.28);
        }

        .bootcamp-accent-bar {
          position: absolute;
          top: 0;
          left: 0;
          bottom: 0;
          width: 4px;
          background: var(--btn-primary-bg);
        }

        .bootcamp-layout {
          display: grid;
          grid-template-columns: 260px 1fr;
        }

        /* ── Left Metadata Column ── */
        .bootcamp-side {
          padding: 2.25rem 2rem 2.25rem 2.5rem;
          background: var(--bg-secondary);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .bootcamp-top-meta {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 0.9rem;
          margin-bottom: 0.35rem;
        }

        .bootcamp-icon-wrap {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.65rem;
          box-shadow: var(--shadow-light);
        }

        .bootcamp-status {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          align-self: flex-start;
          padding: 0.28rem 0.65rem;
          border-radius: 4px;
          border: 1px solid rgba(16, 185, 129, 0.32);
          background: rgba(16, 185, 129, 0.08);
          color: #059669;
          font-size: 0.66rem;
          font-weight: 700;
          font-family: var(--font-mono);
          letter-spacing: 0.04em;
          text-transform: uppercase;
        }

        [data-theme="dark"] .bootcamp-status {
          color: #34d399;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #10b981;
          flex-shrink: 0;
        }

        .bootcamp-issuer {
          font-size: 0.92rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.35;
          margin: 0;
        }

        .bootcamp-date {
          font-size: 0.82rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
          margin: 0;
        }

        .cert-id-block {
          margin-top: auto;
          padding-top: 1.25rem;
          border-top: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .cert-id-label {
          font-size: 0.68rem;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-muted);
        }

        .cert-id-value {
          font-size: 0.85rem;
          font-family: var(--font-mono);
          font-weight: 700;
          color: var(--text-primary);
        }

        /* ── Right Content Column ── */
        .bootcamp-main {
          padding: 2.25rem 2.5rem;
          display: flex;
          flex-direction: column;
        }

        .bootcamp-title {
          font-size: 1.55rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          line-height: 1.25;
          margin: 0 0 0.75rem;
        }

        .bootcamp-desc {
          font-size: 0.96rem;
          color: var(--text-secondary);
          line-height: 1.65;
          margin: 0 0 1.4rem;
        }

        .bootcamp-highlights {
          list-style: none;
          padding: 0;
          margin: 0 0 1.75rem;
          display: flex;
          flex-direction: column;
          gap: 0.65rem;
        }

        .bootcamp-highlights li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          font-size: 0.92rem;
          color: var(--text-secondary);
          line-height: 1.55;
        }

        .hl-marker {
          width: 5px;
          height: 5px;
          border-radius: 50%;
          background: var(--text-primary);
          opacity: 0.55;
          margin-top: 0.55rem;
          flex-shrink: 0;
        }

        .bootcamp-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 1.25rem;
          flex-wrap: wrap;
          margin-top: auto;
          padding-top: 1.25rem;
          border-top: 1px solid var(--border-color);
        }

        .bootcamp-tags {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
        }

        .bootcamp-tag {
          font-size: 0.72rem;
          font-weight: 700;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--text-secondary);
        }

        .bootcamp-tag:not(:last-child)::after {
          content: "•";
          margin: 0 0.5rem;
          color: var(--text-muted);
        }

        .bootcamp-actions {
          display: flex;
          align-items: center;
          gap: 0.65rem;
          flex-wrap: wrap;
        }

        .btn-cert {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.65rem 1.2rem;
          font-size: 0.82rem;
          font-weight: 700;
          font-family: var(--font-sans);
          letter-spacing: 0.01em;
          border-radius: 4px;
          text-decoration: none;
          transition: all 0.2s ease;
          white-space: nowrap;
        }

        .btn-primary-cert {
          background: var(--btn-primary-bg);
          color: var(--btn-primary-text);
          border: 1px solid var(--btn-primary-bg);
        }

        .btn-primary-cert:hover {
          background: var(--btn-primary-hover);
          border-color: var(--btn-primary-hover);
          transform: translateY(-1px);
        }

        .btn-verify-cert {
          background: transparent;
          color: var(--text-primary);
          border: 1px solid var(--border-color);
        }

        .btn-verify-cert:hover {
          border-color: var(--text-primary);
          background: var(--bg-tertiary);
          transform: translateY(-1px);
        }

        .btn-arrow {
          font-size: 0.85rem;
          transition: transform 0.2s ease;
        }

        .btn-cert:hover .btn-arrow {
          transform: translate(2px, -2px);
        }

        @media (max-width: 820px) {
          .bootcamp-layout {
            grid-template-columns: 1fr;
          }
          .bootcamp-side {
            padding: 1.75rem 1.5rem 1.5rem 2rem;
            border-right: none;
            border-bottom: 1px solid var(--border-color);
          }
          .cert-id-block {
            margin-top: 0.5rem;
            padding-top: 0.85rem;
            flex-direction: row;
            align-items: center;
            justify-content: space-between;
          }
          .bootcamp-main {
            padding: 1.75rem 1.5rem 1.75rem 2rem;
          }
        }

        @media (max-width: 540px) {
          .bootcamps-section { padding: 64px 0; }
          .section-title { font-size: 2rem; }
          .bootcamp-title { font-size: 1.3rem; }
          .bootcamp-footer {
            flex-direction: column;
            align-items: flex-start;
          }
          .bootcamp-actions {
            width: 100%;
          }
          .btn-cert {
            flex: 1;
            justify-content: center;
          }
        }
      `}</style>
    </section>
  )
}

export default Bootcamps
