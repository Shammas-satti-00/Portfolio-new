import { useState, useEffect } from 'react'

const GITHUB_OWNER = 'Shammas-satti-00'
const REPO_CACHE_KEY = 'gh_repo_visibility_v1'
const REPO_CACHE_TTL_MS = 30 * 60 * 1000 // 30 minutes

const getRepoKey = (url) => {
  if (!url) return null
  const match = url.match(/github\.com\/([^/]+\/[^/?#]+)/i)
  return match ? match[1].replace(/\/+$/, '').toLowerCase() : null
}

const PROJECTS = [
  // ── Spotlight Games (Published on Play Store) ──
  {
    id: 7,
    title: "Mars Vanguard",
    description: "3D space shooter in Unity with wave-based enemy combat, modular ship weapons, and chunk-based environments.",
    image: "/Mars vanguard.webp",
    video: "/folder/mars.mp4",
    technologies: ["Unity 3D", "C#", "Modular Weapons", "Optimization"],
    category: "Games",
    tier: "spotlight",
    badge: "Google Play",
    linkType: "playstore",
    projectUrl: "https://play.google.com/store/apps/details?id=com.veeivs.marsvanguard",
  },
  {
    id: 8,
    title: "Airplane Skybound Simulator",
    description: "Flight simulator built in Unity with aircraft physics, checkpoints, mission flow, and low-end optimization.",
    image: "/Airplane skybound simulaotr.png",
    video: "/folder/airplane skybound.mp4",
    technologies: ["Unity 3D", "C#", "Flight Physics", "Missions"],
    category: "Games",
    tier: "spotlight",
    badge: "Google Play",
    linkType: "playstore",
    projectUrl: "https://play.google.com/store/apps/details?id=com.vgl.airplane.skybound.simulator.game&pli=1",
  },

  // ── Featured Games ──
  {
    id: 15,
    title: "Shadow Runner",
    description: "Browser 3D endless runner built with Three.js and WebGL with obstacles, power-ups, and Web3 reward logic.",
    image: "/vr.jpeg",
    video: "/folder/shaddow_runner.mp4",
    technologies: ["Three.js", "WebGL", "JavaScript", "Web3"],
    category: "Games",
    tier: "featured",
    linkType: "github",
    projectUrl: "https://github.com/Shammas-satti-00/Shadow-Runner",
  },
  {
    id: 16,
    title: "Grid Battle Arena",
    description: "Two-player turn-based 2D game in Unity on a 5×5 grid where players compete to claim tiles.",
    image: "/vr.jpeg",
    video: "/folder/grid_battle.mp4",
    technologies: ["Unity", "C#", "2D Strategy"],
    category: "Games",
    tier: "featured",
    linkType: "github",
    projectUrl: "https://github.com/Shammas-satti-00/Grid-Battle-Arena-Unity-3D",
  },
  {
    id: 12,
    title: "Furious Driving",
    description: "Quad-bike racing game with physics-based handling, checkpoints, timers, and multi-scene levels.",
    image: "/vr.jpeg",
    video: "/folder/furious.mp4",
    technologies: ["Unity 3D", "C#", "Vehicle Physics"],
    category: "Games",
    tier: "featured",
    linkType: "github",
    projectUrl: "https://github.com/Shammas-satti-00/Furious-Racer-Unity-3d",
  },

  // ── Prototypes & Archive ──
  {
    id: 17,
    title: "RGB Prototype",
    description: "Short gameplay prototype testing color-based mechanics and visual feedback in Unity.",
    image: "/vr.jpeg",
    video: "/folder/RGB_prototype.mp4",
    technologies: ["Unity", "C#", "Prototype"],
    category: "Prototypes",
    tier: "prototype",
    linkType: "demo",
    projectUrl: "",
  },
  {
    id: 9,
    title: "Tick-Tack Multiplayer",
    description: "Online 2-player Tic-Tac-Toe built in Unity 2D with Photon PUN lobbies and turn sync.",
    image: "/tictac-multi.jpg",
    video: "",
    technologies: ["Unity 2D", "C#", "Photon PUN"],
    category: "Prototypes",
    tier: "prototype",
    linkType: "github",
    projectUrl: "https://github.com/Shammas-satti-00/Tick-Tack-Multiplayer-Unity-3D",
  },
  {
    id: 13,
    title: "Atiana Lego",
    description: "Multi-level 3D adventure prototype based on a LEGO Microgame with coins and level flow.",
    image: "/vr.jpeg",
    video: "/folder/Atiana lego.mp4",
    technologies: ["Unity 3D", "C#", "Levels"],
    category: "Prototypes",
    tier: "prototype",
    linkType: "github",
    projectUrl: "https://github.com/Shammas-satti-00/Atiana-Lego-Adventure-Unity-3d",
  },
  {
    id: 11,
    title: "Kachujin Action",
    description: "3D endless runner focusing on character animation states, movement, and obstacle dodging.",
    image: "/vr.jpeg",
    video: "/folder/kachujin.mp4",
    technologies: ["Unity 3D", "C#", "Animation"],
    category: "Prototypes",
    tier: "prototype",
    linkType: "github",
    projectUrl: "https://github.com/Shammas-satti-00/Kachujin-Endless-Runner-Unity-3d",
  },
  {
    id: 14,
    title: "Terrain Exploration",
    description: "3D terrain scene in Unity built to practice sculpting, shaders, and outdoor lighting.",
    image: "/vr.jpeg",
    video: "/folder/Terrian.mp4",
    technologies: ["Unity 3D", "Shaders", "Terrain"],
    category: "Prototypes",
    tier: "prototype",
    linkType: "github",
    projectUrl: "https://github.com/Shammas-satti-00/Terrain-World-Environment-Unity",
  },
  {
    id: 1,
    title: "Compound Environment",
    description: "3D environment practice scene in Unity focused on layout, physics controls, and scene setup.",
    image: "/vr.jpeg",
    video: "/folder/Compound Env.mp4",
    technologies: ["Unity 3D", "C#", "Physics"],
    category: "Prototypes",
    tier: "prototype",
    linkType: "github",
    projectUrl: "https://github.com/Shammas-satti-00/Unity-3D-learner-Projects",
  },
  {
    id: 3,
    title: "Cube Run",
    description: "First Unity project: a simple endless obstacle-dodging game with collision handling.",
    image: "/shape.png",
    video: "/folder/cube ran.mp4",
    technologies: ["Unity 3D", "C#"],
    category: "Prototypes",
    tier: "prototype",
    linkType: "github",
    projectUrl: "https://github.com/Shammas-satti-00/Cube-Runner-my-1st-",
  },
  {
    id: 2,
    title: "Super Performer",
    description: "2D platform runner in Unity with jump physics, obstacles, and score progression.",
    image: "/mario.jpeg",
    video: "/folder/super rn.mp4",
    technologies: ["Unity 2D", "C#", "Physics"],
    category: "Prototypes",
    tier: "prototype",
    linkType: "github",
    projectUrl: "https://github.com/Shammas-satti-00/Super-Performer-2D-Unity-3d",
  },

  // ── Full Stack & AI (visibility auto-synced from GitHub) ──
  {
    id: 6,
    title: "Deepfake Detection System",
    description: "Video deepfake detection and sentiment analysis app using Python, PyTorch, OpenCV, Next.js, and Flask.",
    image: "/deepfake-ui.jpg",
    video: "",
    technologies: ["Next.js", "Python", "ResNet", "NLP"],
    category: "fullstack",
    tier: "fullstack",
    linkType: "github",
    privateReason: "Set to private for security and confidentiality reasons.",
    projectUrl: "https://github.com/Shammas-satti-00/AI-Powered-Deepfake-Detection-with-Sentiment-Analysis",
  },
  {
    id: 5,
    title: "AI Skill Matcher",
    description: "Resume-to-job matching tool using NLP skill extraction with a Flask backend and React frontend.",
    image: "/skill-matcher-ui.jpg",
    video: "",
    technologies: ["Python", "Flask", "React", "MongoDB"],
    category: "fullstack",
    tier: "fullstack",
    linkType: "github",
    privateReason: "Set to private for security and confidentiality reasons.",
    projectUrl: "https://github.com/Shammas-satti-00/Ai-Powered-Skill-Matcher",
  },
  {
    id: 4,
    title: "E-Library Website",
    description: "Multi-page digital library website built with HTML, CSS/SCSS, and JavaScript.",
    image: "/elibrary-ui.jpg",
    video: "",
    technologies: ["HTML", "CSS", "JavaScript"],
    category: "fullstack",
    tier: "fullstack",
    linkType: "github",
    privateReason: "Set to private for security and confidentiality reasons.",
    projectUrl: "https://github.com/Shammas-satti-00/Web-Development-Project",
  }
]

const Projects = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [activeFilter, setActiveFilter] = useState('Games')
  const [showAllGames, setShowAllGames] = useState(false)
  const [privateModalProject, setPrivateModalProject] = useState(null)
  const [demoModalProject, setDemoModalProject] = useState(null)
  const [copiedId, setCopiedId] = useState(null)
  const [repoVisibility, setRepoVisibility] = useState({})
  const [visibilitySource, setVisibilitySource] = useState('snapshot')

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setIsVisible(true)
      },
      { threshold: 0.1 }
    )
    const element = document.getElementById('projects')
    if (element) observer.observe(element)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setPrivateModalProject(null)
        setDemoModalProject(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Automated repo visibility sync:
  // 1) Load static snapshot (/repo-status.json, updated daily by GitHub Actions — zero rate limits)
  // 2) Refresh via a single cached GitHub API call (30 min TTL) for near-real-time updates
  useEffect(() => {
    let cancelled = false

    const syncVisibility = async () => {
      try {
        const snapRes = await fetch('/repo-status.json', { cache: 'no-store' })
        if (snapRes.ok) {
          const snapData = await snapRes.json()
          if (snapData && snapData.repos && typeof snapData.repos === 'object') {
            if (!cancelled) {
              setRepoVisibility(snapData.repos)
              setVisibilitySource('snapshot')
            }
          }
        }
      } catch {
        // Snapshot unavailable; continue to cache/live check
      }

      try {
        const raw = localStorage.getItem(REPO_CACHE_KEY)
        if (raw) {
          const cached = JSON.parse(raw)
          if (cached?.checkedAt && Date.now() - cached.checkedAt < REPO_CACHE_TTL_MS && cached.repos) {
            if (!cancelled) {
              setRepoVisibility((prev) => ({ ...prev, ...cached.repos }))
              setVisibilitySource('live')
            }
            return
          }
        }
      } catch {
        // Ignore storage errors
      }

      try {
        const apiRes = await fetch(
          `https://api.github.com/users/${GITHUB_OWNER}/repos?per_page=100`,
          { headers: { Accept: 'application/vnd.github+json' } }
        )
        if (!apiRes.ok) return

        const publicRepos = await apiRes.json()
        if (!Array.isArray(publicRepos) || publicRepos.length === 0 || publicRepos.length >= 100) return

        const publicSet = new Set(
          publicRepos
            .filter((repo) => !repo.private && repo.full_name)
            .map((repo) => repo.full_name.toLowerCase())
        )

        const liveMap = {}
        const ownerPrefix = `${GITHUB_OWNER.toLowerCase()}/`
        PROJECTS.forEach((project) => {
          if (project.linkType !== 'github') return
          const key = getRepoKey(project.projectUrl)
          if (key && key.startsWith(ownerPrefix)) {
            liveMap[key] = publicSet.has(key) ? 'public' : 'private'
          }
        })
        publicSet.forEach((fullName) => {
          liveMap[fullName] = 'public'
        })

        try {
          localStorage.setItem(
            REPO_CACHE_KEY,
            JSON.stringify({ checkedAt: Date.now(), repos: liveMap })
          )
        } catch {
          // Ignore storage errors
        }

        if (!cancelled) {
          setRepoVisibility((prev) => ({ ...prev, ...liveMap }))
          setVisibilitySource('live')
        }
      } catch {
        // Rate-limited or offline — gracefully keep snapshot status
      }
    }

    syncVisibility()
    return () => {
      cancelled = true
    }
  }, [])

  const spotlightGames = PROJECTS.filter((p) => p.tier === 'spotlight')
  const featuredGames = PROJECTS.filter((p) => p.tier === 'featured')
  const prototypeProjects = PROJECTS.filter((p) => p.category === 'Prototypes')
  const fullstackProjects = PROJECTS.filter((p) => p.category === 'fullstack')

  const filters = [
    { id: 'Games', label: 'Games', count: spotlightGames.length + featuredGames.length },
    { id: 'Prototypes', label: 'Prototypes', count: prototypeProjects.length },
    { id: 'fullstack', label: 'Full Stack & AI', count: fullstackProjects.length }
  ]

  const getRepoPrivateState = (project) => {
    if (project.linkType !== 'github') return false
    const key = getRepoKey(project.projectUrl)
    const detected = key ? repoVisibility[key] : null
    return detected ? detected === 'private' : project.repoStatus === 'private'
  }

  const handleRequestAccessScroll = () => {
    setPrivateModalProject(null)
    const contactEl = document.getElementById('contact')
    if (contactEl) contactEl.scrollIntoView({ behavior: 'smooth' })
  }

  const handleCopyRequest = async (project) => {
    const msg = `Hi Shammas, I viewed "${project.title}" on your portfolio and would like to request access or a walkthrough of the private repository.`
    try {
      await navigator.clipboard.writeText(msg)
      setCopiedId(project.id)
      setTimeout(() => setCopiedId(null), 2200)
    } catch {
      // Ignore clipboard errors
    }
  }

  const renderCard = (project, index, variant = 'standard') => {
    const isPrivate = getRepoPrivateState(project)
    const isDemo = project.linkType === 'demo'
    const isPlayStore = project.linkType === 'playstore'

    return (
      <article
        key={project.id}
        className={`project-card card-${variant} ${isVisible ? 'slide-up' : ''}`}
        style={{ animationDelay: `${Math.min(index, 6) * 0.05}s` }}
      >
        <div
          className="card-media"
          onClick={() => {
            if (isPrivate) setPrivateModalProject(project)
            else if (isDemo) setDemoModalProject(project)
          }}
        >
          {project.video ? (
            <video
              src={project.video}
              className="media-video"
              autoPlay
              muted
              loop
              playsInline
            />
          ) : (
            <img src={project.image} alt={project.title} className="media-image" />
          )}

          <div className="media-scrim" />

          {isPrivate && (
            <button
              type="button"
              className="status-pill status-private"
              onClick={(e) => {
                e.stopPropagation()
                setPrivateModalProject(project)
              }}
            >
              <span className="status-dot" />
              <span>Private</span>
            </button>
          )}

          {project.badge && (
            <span className="status-pill status-live">{project.badge}</span>
          )}

          {project.video && !isDemo && (
            <button
              type="button"
              className="expand-preview-btn"
              aria-label={`Preview ${project.title}`}
              title="Open full video preview"
              onClick={(e) => {
                e.stopPropagation()
                setDemoModalProject(project)
              }}
            >
              ⤢
            </button>
          )}

          <div className="media-hover">
            {isPrivate ? (
              <button
                type="button"
                className="project-link"
                onClick={(e) => {
                  e.stopPropagation()
                  setPrivateModalProject(project)
                }}
              >
                Request Access →
              </button>
            ) : isDemo ? (
              <button
                type="button"
                className="project-link"
                onClick={(e) => {
                  e.stopPropagation()
                  setDemoModalProject(project)
                }}
              >
                Watch Demo →
              </button>
            ) : (
              <a
                href={project.projectUrl}
                className="project-link"
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                {isPlayStore ? 'Play Store →' : 'View Source →'}
              </a>
            )}
          </div>
        </div>

        <div className="card-body">
          <div className="card-copy">
            <h3 className="project-title">{project.title}</h3>
            <p className="project-description">{project.description}</p>
          </div>

          <div className="project-tech">
            {project.technologies.map((tech, techIndex) => (
              <span key={techIndex} className="tech-tag">{tech}</span>
            ))}
          </div>
        </div>
      </article>
    )
  }

  return (
    <section id="projects" className="projects-section">
      <div className="section-container">

        <div className="projects-header">
          <div className="header-content">
            <h2 className="section-title">Projects</h2>
          </div>

          <div className={`filter-buttons ${isVisible ? 'fade-in' : ''}`}>
            {filters.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className={`filter-btn ${activeFilter === filter.id ? 'active' : ''}`}
                onClick={() => {
                  setActiveFilter(filter.id)
                  if (filter.id !== 'Games') setShowAllGames(false)
                }}
              >
                {filter.label}
                <span className="filter-count">{filter.count}</span>
              </button>
            ))}
          </div>
        </div>

        {/* ── Games View: 2-col Spotlight + 3-col Featured + expandable 4-col Prototypes ── */}
        {activeFilter === 'Games' && (
          <>
            <div className="spotlight-grid">
              {spotlightGames.map((project, index) => renderCard(project, index, 'spotlight'))}
            </div>

            <div className="featured-grid">
              {featuredGames.map((project, index) => renderCard(project, index + 2, 'standard'))}
            </div>

            <div className="archive-section">
              {showAllGames && (
                <>
                  <div className="archive-divider">
                    <span>More Games & Prototypes</span>
                  </div>
                  <div className="prototypes-grid">
                    {prototypeProjects.map((project, index) => renderCard(project, index, 'compact'))}
                  </div>
                </>
              )}

              <div className="archive-toggle-wrap">
                <button
                  type="button"
                  className="archive-toggle-btn"
                  onClick={() => setShowAllGames((prev) => !prev)}
                >
                  {showAllGames
                    ? 'Show Less ↑'
                    : `More Prototypes & Demos (+${prototypeProjects.length}) ↓`}
                </button>
              </div>
            </div>
          </>
        )}

        {activeFilter === 'Prototypes' && (
          <div className="prototypes-grid">
            {prototypeProjects.map((project, index) => renderCard(project, index, 'compact'))}
          </div>
        )}

        {activeFilter === 'fullstack' && (
          <div className="featured-grid">
            {fullstackProjects.map((project, index) => renderCard(project, index, 'standard'))}
          </div>
        )}

      </div>

      {/* ── Private Repository Modal ── */}
      {privateModalProject && (
        <div
          className="modal-backdrop"
          onClick={() => setPrivateModalProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="private-modal-title"
        >
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setPrivateModalProject(null)}
              aria-label="Close modal"
            >
              ×
            </button>

            <div className="modal-status-row">
              <span className="modal-lock-badge">
                <span className="status-dot" />
                Repository Private
              </span>
              <span className="modal-visibility-tag">
                GitHub · {visibilitySource === 'live' ? 'Live Checked' : 'Auto-Detected'}
              </span>
            </div>

            <h3 id="private-modal-title" className="modal-title">
              {privateModalProject.title}
            </h3>
            <p className="modal-text">
              This repository is currently private ({privateModalProject.privateReason || 'security and confidentiality'}). Source access is restricted, but feel free to ask for a walkthrough or access.
            </p>

            <div className="modal-tech-row">
              {privateModalProject.technologies.map((tech, idx) => (
                <span key={idx} className="modal-tech-chip">{tech}</span>
              ))}
            </div>

            <div className="modal-actions">
              <button
                type="button"
                className="btn btn-primary modal-action-btn"
                onClick={handleRequestAccessScroll}
              >
                Request Access →
              </button>
              <button
                type="button"
                className="btn btn-secondary modal-action-btn"
                onClick={() => handleCopyRequest(privateModalProject)}
              >
                {copiedId === privateModalProject.id ? '✓ Copied!' : 'Copy Note'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Full Video Preview Modal ── */}
      {demoModalProject && (
        <div
          className="modal-backdrop"
          onClick={() => setDemoModalProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
        >
          <div className="modal-card modal-video-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="modal-close"
              onClick={() => setDemoModalProject(null)}
              aria-label="Close preview"
            >
              ×
            </button>
            <div className="modal-status-row">
              <span className="modal-demo-badge">▶ Gameplay Preview</span>
            </div>
            <h3 id="demo-modal-title" className="modal-title">
              {demoModalProject.title}
            </h3>
            <div className="modal-video-wrap">
              <video
                src={demoModalProject.video}
                controls
                autoPlay
                loop
                playsInline
                className="modal-video-player"
              />
            </div>
            <p className="modal-text modal-video-caption">
              {demoModalProject.description}
            </p>
          </div>
        </div>
      )}

      <style jsx>{`
        .projects-section {
          background: var(--bg-secondary);
          padding: 96px 0;
          position: relative;
        }

        .section-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }

        .projects-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 2.5rem;
          gap: 1.5rem;
          flex-wrap: wrap;
        }

        .section-title {
          font-size: 2.75rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.03em;
          line-height: 1;
          margin: 0;
          text-align: left;
        }

        .section-title::after {
          margin: 12px 0 0;
        }

        .filter-buttons {
          display: flex;
          gap: 0.25rem;
          flex-wrap: wrap;
          background: var(--card-bg);
          padding: 5px;
          border-radius: 12px;
          border: 1px solid var(--border-color);
          box-shadow: var(--shadow-light);
        }

        .filter-btn {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.5rem 1.1rem;
          border: none;
          background: transparent;
          color: var(--text-secondary);
          border-radius: 8px;
          font-size: 0.85rem;
          font-weight: 600;
          font-family: var(--font-sans);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .filter-btn:hover {
          color: var(--text-primary);
        }

        .filter-btn.active {
          background: var(--btn-primary-bg);
          color: var(--btn-primary-text);
        }

        .filter-count {
          font-size: 0.7rem;
          font-family: var(--font-mono);
          opacity: 0.65;
        }

        /* ── Spacious Balanced Grids ── */
        .spotlight-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 2.25rem;
          margin-bottom: 2.5rem;
        }

        .featured-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        .prototypes-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        /* ── Card Design ── */
        .project-card {
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          opacity: 0;
          transform: translateY(18px);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1),
                      border-color 0.3s ease,
                      box-shadow 0.35s ease;
          box-shadow: var(--shadow-light);
        }

        .card-spotlight {
          border-radius: 18px;
        }

        .project-card:hover {
          transform: translateY(-5px);
          border-color: rgba(100, 116, 139, 0.45);
          box-shadow: var(--shadow-glow);
        }

        [data-theme="dark"] .project-card:hover {
          border-color: rgba(148, 163, 184, 0.3);
        }

        .card-media {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          background: #0b0d12;
          overflow: hidden;
        }

        .card-spotlight .card-media {
          aspect-ratio: 16 / 9;
        }

        .media-image, .media-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.55s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .project-card:hover .media-image,
        .project-card:hover .media-video {
          transform: scale(1.03);
        }

        .media-scrim {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(9, 9, 11, 0.28) 0%, transparent 45%);
          pointer-events: none;
        }

        /* ── Classic Centered Rectangular Hover Button ── */
        .media-hover {
          position: absolute;
          inset: 0;
          z-index: 2;
          background: rgba(9, 9, 11, 0.46);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.28s ease;
        }

        .project-card:hover .media-hover {
          opacity: 1;
        }

        .project-link {
          padding: 0.78rem 1.85rem;
          border: 1px solid #ffffff;
          border-radius: 0;
          font-weight: 700;
          font-size: 0.8rem;
          font-family: var(--font-sans);
          color: #ffffff;
          background: rgba(9, 9, 11, 0.35);
          backdrop-filter: blur(4px);
          text-transform: uppercase;
          letter-spacing: 0.1em;
          text-decoration: none;
          cursor: pointer;
          transition: background 0.2s ease, color 0.2s ease;
        }

        .project-link:hover {
          background: #ffffff;
          color: #09090b;
        }

        .status-pill {
          position: absolute;
          top: 12px;
          left: 12px;
          z-index: 3;
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.28rem 0.68rem;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(9, 9, 11, 0.72);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          color: #f8fafc;
          font-size: 0.66rem;
          font-weight: 700;
          font-family: var(--font-mono);
          letter-spacing: 0.04em;
          text-transform: uppercase;
          cursor: default;
        }

        .status-private {
          cursor: pointer;
          transition: background 0.2s ease;
        }

        .status-private:hover {
          background: rgba(9, 9, 11, 0.92);
        }

        .status-live {
          border-color: rgba(16, 185, 129, 0.45);
          color: #a7f3d0;
        }

        .status-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #f59e0b;
          box-shadow: 0 0 8px #f59e0b;
          display: inline-block;
        }

        .expand-preview-btn {
          position: absolute;
          top: 12px;
          right: 12px;
          z-index: 3;
          width: 30px;
          height: 30px;
          border-radius: 4px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(9, 9, 11, 0.65);
          backdrop-filter: blur(8px);
          color: #ffffff;
          font-size: 0.9rem;
          line-height: 1;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          opacity: 0;
          transition: opacity 0.25s ease, background 0.2s ease;
        }

        .project-card:hover .expand-preview-btn {
          opacity: 1;
        }

        .expand-preview-btn:hover {
          background: rgba(9, 9, 11, 0.92);
        }

        .card-body {
          padding: 1.55rem 1.65rem 1.45rem;
          display: flex;
          flex-direction: column;
          flex-grow: 1;
          gap: 1.15rem;
        }

        .card-spotlight .card-body {
          padding: 1.75rem 1.85rem 1.65rem;
        }

        .card-copy {
          flex-grow: 1;
        }

        .project-title {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
          line-height: 1.25;
          margin: 0 0 0.6rem;
          letter-spacing: -0.01em;
        }

        .card-spotlight .project-title {
          font-size: 1.5rem;
        }

        .project-description {
          font-size: 0.92rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 0;
        }

        .project-tech {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          margin-top: auto;
          padding-top: 0.95rem;
          border-top: 1px solid var(--border-color);
        }

        .tech-tag {
          font-size: 0.72rem;
          font-weight: 700;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.04em;
          color: var(--text-secondary);
        }

        .tech-tag:not(:last-child)::after {
          content: "•";
          margin: 0 0.5rem;
          color: var(--text-muted);
        }

        /* ── Expandable Archive ── */
        .archive-section {
          margin-top: 2.5rem;
        }

        .archive-divider {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin: 0 0 1.5rem;
          font-size: 0.74rem;
          font-weight: 700;
          font-family: var(--font-mono);
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.1em;
        }

        .archive-divider::before,
        .archive-divider::after {
          content: '';
          flex: 1;
          height: 1px;
          background: var(--border-color);
        }

        .archive-toggle-wrap {
          display: flex;
          justify-content: center;
          margin-top: 2rem;
        }

        .archive-toggle-btn {
          padding: 0.78rem 1.7rem;
          border-radius: 999px;
          border: 1px solid var(--border-color);
          background: var(--card-bg);
          color: var(--text-primary);
          font-size: 0.86rem;
          font-weight: 700;
          font-family: var(--font-sans);
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: var(--shadow-light);
        }

        .archive-toggle-btn:hover {
          transform: translateY(-2px);
          background: var(--btn-primary-bg);
          color: var(--btn-primary-text);
          border-color: var(--btn-primary-bg);
        }

        /* ── Modals ── */
        .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 1000;
          background: rgba(9, 9, 11, 0.68);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: fadeBackdrop 0.2s ease;
        }

        @keyframes fadeBackdrop {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .modal-card {
          position: relative;
          width: 100%;
          max-width: 480px;
          background: var(--card-bg);
          border: 1px solid var(--border-color);
          border-radius: 20px;
          padding: 2rem;
          box-shadow: 0 25px 60px rgba(0, 0, 0, 0.35);
          animation: modalPop 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .modal-video-card {
          max-width: 820px;
        }

        @keyframes modalPop {
          from { opacity: 0; transform: scale(0.96) translateY(10px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }

        .modal-close {
          position: absolute;
          top: 14px;
          right: 16px;
          width: 34px;
          height: 34px;
          border-radius: 50%;
          border: 1px solid var(--border-color);
          background: var(--bg-secondary);
          color: var(--text-primary);
          font-size: 1.3rem;
          line-height: 1;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .modal-close:hover {
          background: var(--btn-primary-bg);
          color: var(--btn-primary-text);
        }

        .modal-status-row {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          flex-wrap: wrap;
          margin-bottom: 0.9rem;
        }

        .modal-lock-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.45rem;
          padding: 0.28rem 0.75rem;
          border-radius: 999px;
          background: rgba(245, 158, 11, 0.14);
          border: 1px solid rgba(245, 158, 11, 0.35);
          color: #b45309;
          font-size: 0.7rem;
          font-weight: 700;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        [data-theme="dark"] .modal-lock-badge {
          color: #fbbf24;
        }

        .modal-demo-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.4rem;
          padding: 0.28rem 0.75rem;
          border-radius: 999px;
          background: rgba(59, 130, 246, 0.12);
          border: 1px solid rgba(59, 130, 246, 0.3);
          color: var(--accent-secondary);
          font-size: 0.7rem;
          font-weight: 700;
          font-family: var(--font-mono);
          text-transform: uppercase;
          letter-spacing: 0.04em;
        }

        .modal-visibility-tag {
          font-size: 0.72rem;
          font-family: var(--font-mono);
          color: var(--text-muted);
        }

        .modal-title {
          font-size: 1.4rem;
          font-weight: 800;
          color: var(--text-primary);
          letter-spacing: -0.02em;
          margin-bottom: 0.65rem;
          padding-right: 2rem;
        }

        .modal-text {
          font-size: 0.92rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1.2rem;
        }

        .modal-tech-row {
          display: flex;
          flex-wrap: wrap;
          gap: 0.45rem;
          margin-bottom: 1.4rem;
        }

        .modal-tech-chip {
          font-size: 0.7rem;
          font-weight: 600;
          font-family: var(--font-mono);
          padding: 0.22rem 0.6rem;
          border-radius: 999px;
          background: var(--bg-tertiary);
          color: var(--text-secondary);
          border: 1px solid var(--border-color);
        }

        .modal-actions {
          display: flex;
          gap: 0.7rem;
          flex-wrap: wrap;
        }

        .modal-action-btn {
          flex: 1;
          min-width: 150px;
          padding: 0.72rem 1.15rem;
          border-radius: 10px;
          font-size: 0.85rem;
          font-weight: 700;
          font-family: var(--font-sans);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .modal-video-wrap {
          border-radius: 12px;
          overflow: hidden;
          background: #000;
          margin-bottom: 1rem;
        }

        .modal-video-player {
          width: 100%;
          max-height: 65vh;
          object-fit: contain;
          display: block;
        }

        .modal-video-caption {
          margin-bottom: 0;
        }

        .slide-up {
          animation: slideUpFade 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        @keyframes slideUpFade {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media (max-width: 900px) {
          .featured-grid,
          .prototypes-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 680px) {
          .projects-section { padding: 64px 0; }
          .section-title { font-size: 2.2rem; }
          .spotlight-grid,
          .featured-grid,
          .prototypes-grid {
            grid-template-columns: 1fr;
          }
          .media-hover {
            opacity: 1;
            background: rgba(9, 9, 11, 0.26);
          }
          .expand-preview-btn {
            opacity: 1;
          }
          .modal-card { padding: 1.5rem; }
        }
      `}</style>
    </section>
  )
}

export default Projects
