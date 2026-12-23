import { useEffect, useRef, useState } from "react";

const aboutImageFiles = [
  "WhatsApp Image 2026-12-23 adt 2.57.46 PM.jpeg",
  "WhatsApp Image 2026-12-23 at 2.57.44 PM.jpeg",
  "WhatsApp Image 2026-12-23 at 2.57.46 PM.jpeg",
  "WhatsApp Image 2026-12-23 at 2.57.48 PM.jpeg",
  "WhatsApp Image 2026-12-23 at 2.w57.49 PM.jpeg",
  "WhatsApp Image 2026-12-23 at 3.02.15 PM.jpeg",
  "WhatsApp Image 2026-12-23 at 3.02.17 PM.jpeg",
  "WhatsApp Image 2026-12-23 at 52.57.45 PM.jpeg",
  "WhatsApp Image 2026-12-23 at s2.57.47 PM.jpeg",
  "WhatsApp Image 2026-12-23 at4 2.57.45 PM.jpeg",
  "WhatsApp Image 2026-12-23 dat 2.57.46 PM.jpeg",
  "WhatsApp Image 2026-12-23 wat 3.02.14 PM.jpeg",
  "WhatsApp Image 2026-12-233 at 2.57.44 PM.jpeg",
  "WhatsApp Image 2026-12-23w at 2.57.45 PM.jpeg",
  "WhatsApp Image 2026-12-2ss3 at 2.57.47 PM.jpeg",
  "WhatsApp Image 2026-12-423 at 2.57.45 PM.jpeg",
  "WhatsApp Image 2026-12-w23 at 2.57.49 PM.jpeg",
  "WhatsApp Image 2026-412-23 at 3.02.18 PM.jpeg",
  "WhatsApp Image 2026-ws12-23 at 2.57.48 PM.jpeg",
  "WhatsApp Image 20326-12-23 at 2.57.44 PM.jpeg",
  "WhatsApp Image 22026-12-23 at 2.57.44 PM.jpeg",
  "WhatsApp Image 2s026-12-23 at 2.57.49 PM.jpeg",
  "WhatsApp Imsage 2026-12-23 at 2.57.47 PM.jpeg"
];


const certificateImages = [
  "WhatsApp Image 2026-12-23 aft 3.42.13 PM.jpeg",
  "WhatsApp Image 2026-12-23 at 3.42.13 PM.jpeg",
  "WhatsApp Image 2026-12-236 at 3.42.13 PM.jpeg",
  "WhatsApp Image 2026-12-2ff3 at 3.42.14 PM.jpeg",
  "WhatsApp Image 20fff26-12-23 at 3.48.33 PM.jpeg",
  "WhatsApp Imagefff 2026-12-23 at 3.49.17 PM.jpeg",
];

const aboutLines = [
  { n: 1, html: <><span className="code-comment">// about-me.txt</span></> },
  { n: 2, html: <><span className="code-keyword">const</span> <span className="code-variable">developer</span> = {"{"}</> },
  { n: 3, html: <>  name: <span className="code-string">"Avinash Tiwari"</span>,</> },
  { n: 4, html: <>  education: <span className="code-string">"B.Tech — Computer Science & AI/ML"</span>,</> },
  { n: 5, html: <>  role: <span className="code-string">"Problem Solver · Developer"</span>,</> },
  { n: 6, html: <>{ "};" }</> },
  { n: 7, html: <></> },
  { n: 8, html: <><span className="code-keyword">const</span> <span className="code-variable">interests</span> = [</> },
  { n: 9, html: <>  <span className="code-string">"Software Development"</span>,</> },
  { n: 10, html: <>  <span className="code-string">"Artificial Intelligence"</span>,</> },
  { n: 11, html: <>  <span className="code-string">"Problem Solving"</span></> },
  { n: 12, html: <>];</> },
  { n: 13, html: <></> },
  { n: 14, html: <><span className="code-comment">// Building practical, polished applications.</span></> },
];

export default function App() {
  const [portfolioEntered, setPortfolioEntered] = useState(false);
  const [achievementsOpen, setAchievementsOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [startOpen, setStartOpen] = useState(false);
  const [soundMuted, setSoundMuted] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const clickAudioRef = useRef(null);

  useEffect(() => {
    const clock = window.setInterval(() => setNow(new Date()), 1000);
    const clickAudio = new Audio("/sounds/mouse-click.mp3");
    clickAudio.preload = "auto";
    clickAudio.volume = 0.48;
    clickAudio.load();
    clickAudioRef.current = clickAudio;

    return () => {
      window.clearInterval(clock);
      clickAudio.pause();
      clickAudioRef.current = null;
    };
  }, []);

  const handleCanvasIconPointerDown = (event) => {
    const clickedInsideStartMenu = event.target.closest(".xp-start-menu, .start-button");
    if (startOpen && !clickedInsideStartMenu) setStartOpen(false);

    if (soundMuted || !event.target.closest('button, a, [role="button"]')) return;

    const clickAudio = clickAudioRef.current;
    if (!clickAudio) return;

    clickAudio.currentTime = 0;
    clickAudio.play().catch(() => {});
  };

  const [aboutOpen, setAboutOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [aboutMinimized, setAboutMinimized] = useState(false);
  const [projectsMinimized, setProjectsMinimized] = useState(false);
  const [aboutMaximized, setAboutMaximized] = useState(false);
  const [projectsMaximized, setProjectsMaximized] = useState(false);
  const [aboutZ, setAboutZ] = useState(41);
  const [projectsZ, setProjectsZ] = useState(42);
  const windowZCounter = useRef(42);
  const focusWindow = (setter) => setter(++windowZCounter.current);
  const openAbout = () => { setAboutOpen(true); setAboutMinimized(false); focusWindow(setAboutZ); };
  const openProjects = () => { setProjectsOpen(true); setProjectsMinimized(false); focusWindow(setProjectsZ); };
  const [projectsPosition, setProjectsPosition] = useState(null);
  const [activeProjectFolder, setActiveProjectFolder] = useState(null);
  const [browserOpen, setBrowserOpen] = useState(false);
  const [browserTitle, setBrowserTitle] = useState("Internet Explorer");
  const [browserUrl, setBrowserUrl] = useState("");
  const [browserAddress, setBrowserAddress] = useState("");
  const [browserReload, setBrowserReload] = useState(0);
  const [browserPosition, setBrowserPosition] = useState(null);
  const openBrowser = (url, title) => { setBrowserUrl(url); setBrowserAddress(url); setBrowserTitle(title); setBrowserReload((v) => v + 1); setBrowserPosition(null); setBrowserOpen(true); setStartOpen(false); };
  const [aboutPosition, setAboutPosition] = useState(null);
  const [aboutView, setAboutView] = useState("root");
  const dragStart = useRef(null);

  return (
    <main className={`portfolio-background ${portfolioEntered ? "portfolio-entered" : "environment-mode"}`} aria-label="Portfolio" onPointerDownCapture={handleCanvasIconPointerDown}>
      <div className={`environment-scene${portfolioEntered ? " environment-scene-entered" : ""}`} aria-label="Retro desk environment">
        <div className="environment-wall">
          <div className="environment-board-frame">
            <div className="environment-board" aria-label="Display board">
              <div className="certificate-arrangement">
                {certificateImages.map((file, index) => (
                  <button
                    className={`certificate-frame certificate-frame-${index + 1}`}
                    type="button"
                    key={file}
                    aria-label={`Expand certificate ${index + 1}`}
                    onClick={() => setSelectedCertificate(file)}
                  >
                    <span className="certificate-mat">
                      <img src={`/images/certificate/${encodeURIComponent(file)}`} alt={`Certificate ${index + 1}`} />
                    </span>
                    <span className="certificate-pin" />
                  </button>
                ))}
              </div>
            </div>
          </div>
          <div className="environment-cable" />
          <div className="environment-lamp">
            <span className="lamp-arm lamp-arm-one" /><span className="lamp-arm lamp-arm-two" />
            <span className="lamp-shade" /><span className="lamp-bulb" /><span className="lamp-base" />
          </div>
        </div>
        <div className="environment-desk">
          <div className="desk-front-edge" />
          <div className="environment-keyboard"><span /></div>
          <div className="environment-mouse" />
          <button className="environment-monitor" type="button" aria-label="Enter portfolio through the monitor" onClick={() => setPortfolioEntered(true)}>
            <span className="monitor-bezel">
              <span className="monitor-screen">
                <span className="monitor-screen-glow" />
                <span className="monitor-screen-prompt">CLICK TO ENTER</span>
              </span>
              <span className="monitor-controls"><i /><i /><i /><i /><b /></span>
            </span>
            <span className="monitor-stand" /><span className="monitor-foot" />
          </button>
        </div>
        {selectedCertificate && (
          <div className="certificate-lightbox" role="dialog" aria-modal="true" aria-label="Expanded certificate" onClick={() => setSelectedCertificate(null)}>
            <button className="certificate-lightbox-close" type="button" aria-label="Close certificate" onClick={() => setSelectedCertificate(null)}>×</button>
            <img src={`/images/certificate/${encodeURIComponent(selectedCertificate)}`} alt="Expanded certificate" onClick={(event) => event.stopPropagation()} />
          </div>
        )}
        {achievementsOpen && (
          <div className="achievement-overlay" role="dialog" aria-modal="true" aria-label="Certificates and achievements">
            <section className="achievement-panel">
              <button className="achievement-close" type="button" aria-label="Close achievements" onClick={() => setAchievementsOpen(false)}>×</button>
              <p className="achievement-eyebrow">PERSONAL ARCHIVE</p>
              <h2>Certificates &amp; Achievements</h2>
              <div className="achievement-medals">
                <div><strong>01</strong><span>Gold medal</span></div>
                <div><strong>01</strong><span>Silver medal</span></div>
                <div><strong>02</strong><span>Bronze medals</span></div>
              </div>
              <p className="achievement-note">More certificates and achievements can be added to this board.</p>
            </section>
          </div>
        )}
      </div>
      <div className={`portfolio-canvas${portfolioEntered ? " portfolio-canvas-visible" : ""}`}>
      <div className="desktop-icons" aria-label="Desktop shortcuts">
        <button className="desktop-shortcut" type="button" aria-label="Open About Me" onClick={openAbout}>
          <span className="about-icon" aria-hidden="true"><img src="/images/aboutme.png" alt="" /></span>
          <span className="desktop-shortcut-label">About Me</span>
        </button>
        <button className="desktop-shortcut" type="button" aria-label="Open Projects" title="Projects" onClick={openProjects}>
          <span className="projects-icon" aria-hidden="true"><img src="/images/project.png" alt="" /></span>
          <span className="desktop-shortcut-label">Projects</span>
        </button>
        <button className="desktop-shortcut" type="button" aria-label="Open LeetCode" title="LeetCode" onClick={() => window.open("https://leetcode.com/u/AVINASH-TIWARI/", "_blank", "noopener,noreferrer")}>
          <span className="leetcode-icon" aria-hidden="true"><img src="/images/leetcode.png" alt="" /></span>
          <span className="desktop-shortcut-label">LeetCode</span>
        </button>
        <button className="desktop-shortcut" type="button" aria-label="Open GitHub" title="GitHub" onClick={() => window.open("https://github.com/AVINASHTIWARI14", "_blank", "noopener,noreferrer")}>
          <span className="github-icon" aria-hidden="true"><img src="/images/github.png" alt="" /></span>
          <span className="desktop-shortcut-label">GitHub</span>
        </button>
        <button className="desktop-shortcut" type="button" aria-label="Open Gmail" title="Gmail" onClick={() => window.open("https://mail.google.com/mail/?view=cm&fs=1&to=avinashtiwari2005ws%40gmail.com", "_blank", "noopener,noreferrer")}>
          <span className="gmail-icon" aria-hidden="true"><img src="/images/gmail.png" alt="" /></span>
          <span className="desktop-shortcut-label">Gmail</span>
        </button>
        <button className="desktop-shortcut" type="button" aria-label="Open LinkedIn" title="LinkedIn" onClick={() => window.open("https://www.linkedin.com/in/avinash-tiwari-95b5932a6/", "_blank", "noopener,noreferrer")}>
          <span className="linkedin-icon" aria-hidden="true"><img src="/images/linkedin.png" alt="" /></span>
          <span className="desktop-shortcut-label">LinkedIn</span>
        </button>
        <button className="desktop-shortcut instagram-shortcut" type="button" aria-label="Open Instagram" title="Instagram" onClick={() => window.open("https://www.instagram.com/vesper.commw?igsi=OWR0cDlkNWx0NHhm", "_blank", "noopener,noreferrer")}>
          <span className="instagram-icon" aria-hidden="true"><img src="/images/insta.png" alt="" /></span>
          <span className="desktop-shortcut-label">Instagram</span>
        </button>
        <button className="desktop-shortcut tap-tap-shortcut" type="button" aria-label="Open Tap Tap game" title="Tap Tap" onClick={() => openBrowser("https://avinashtiwari14.github.io/tralalelo-tralala-game/", "Tap Tap Game")}>
          <span className="tap-tap-icon" aria-hidden="true"><img src="/images/tap.png" alt="" /></span>
          <span className="desktop-shortcut-label">Tap Tap</span>
        </button>
      </div>

      {aboutOpen && !aboutMinimized && (
        <div className="window-overlay" style={{ zIndex: aboutZ }}>
          <section className={`about-code-window${aboutMaximized ? " window-maximized" : ""}`} role="dialog" aria-modal="false" aria-label="About Me" onPointerDown={() => focusWindow(setAboutZ)} style={{ ...(aboutPosition && !aboutMaximized ? { left: aboutPosition.x, top: aboutPosition.y, transform: "none" } : {}), zIndex: aboutZ }}>
            <header
              className="about-window-titlebar"
              onPointerDown={(event) => {
                if (event.target.closest("button")) return;
                const rect = event.currentTarget.parentElement.getBoundingClientRect();
                dragStart.current = { pointerX: event.clientX, pointerY: event.clientY, x: rect.left, y: rect.top };
                setAboutPosition({ x: rect.left, y: rect.top });
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerMove={(event) => {
                if (!dragStart.current) return;
                const nextX = dragStart.current.x + event.clientX - dragStart.current.pointerX;
                const nextY = dragStart.current.y + event.clientY - dragStart.current.pointerY;
                const maxX = window.innerWidth - 100;
                const maxY = window.innerHeight - 75;
                setAboutPosition({ x: Math.max(0, Math.min(nextX, maxX)), y: Math.max(0, Math.min(nextY, maxY)) });
              }}
              onPointerUp={() => { dragStart.current = null; }}
              onPointerCancel={() => { dragStart.current = null; }}
            >
              <span className="about-window-title-icon">▣</span>
              <strong>About Me</strong>
              <div className="window-controls">
                <button type="button" aria-label="Minimize About Me window" onClick={() => setAboutMinimized(true)}>_</button>
                <button type="button" aria-label="Maximize About Me window" onClick={() => setAboutMaximized((value) => !value)}>{aboutMaximized ? "❐" : "□"}</button>
                <button type="button" aria-label="Close About Me window" onClick={() => { setAboutOpen(false); setAboutMinimized(false); setAboutMaximized(false); }}>×</button>
              </div>
            </header>
            <div className="about-explorer">
              {aboutView === "root" ? (
                <div className="about-file-list">
                  <button className="about-file-item" type="button" onClick={() => setAboutView("me")}>
                    <span className="about-file-icon">📄</span>
                    <span>me.txt</span>
                  </button>
                  <button className="about-file-item" type="button" onClick={() => setAboutView("images")}>
                    <span className="about-file-icon">📁</span>
                    <span>images</span>
                  </button>
                </div>
              ) : (
                <div className="about-file-view">
                  <button className="about-back-button" type="button" onClick={() => setAboutView("root")}>← Back</button>
                  {aboutView === "me" ? (
                    <article className="about-text-content">
                      <p>
                        I'm Avinash Tiwari, a B.Tech student in Computer Science and Engineering, specialising in Artificial Intelligence and Machine Learning. I enjoy solving problems and building practical applications that combine thoughtful design with useful technology.
                      </p>
                      <p>
                        My interests include software development, artificial intelligence, and problem solving. I’m always exploring new ideas, learning new tools, and turning concepts into working projects.
                      </p>
                    </article>
                  ) : (
                    <div className="about-images-gallery">
                      {aboutImageFiles.map((file) => (
                        <a className="about-image-item" href={`/images/meimage/${encodeURIComponent(file)}`} target="_blank" rel="noreferrer" key={file}>
                          <img src={`/images/meimage/${encodeURIComponent(file)}`} alt="Personal photo" loading="lazy" />
                          <span>{file}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        </div>
      )}

      {projectsOpen && !projectsMinimized && (
        <div className="window-overlay" style={{ zIndex: projectsZ }}>
          <section
            className={`projects-window${projectsMaximized ? " window-maximized" : ""}`}
            role="dialog"
            aria-modal="false"
            aria-label="Projects"
            onPointerDown={() => focusWindow(setProjectsZ)}
            style={{ ...(projectsPosition && !projectsMaximized ? { left: projectsPosition.x, top: projectsPosition.y, transform: "none" } : {}), zIndex: projectsZ }}
          >
            <header
              className="projects-window-titlebar"
              onPointerDown={(event) => {
                if (event.target.closest("button")) return;
                const rect = event.currentTarget.parentElement.getBoundingClientRect();
                dragStart.current = { pointerX: event.clientX, pointerY: event.clientY, x: rect.left, y: rect.top };
                setProjectsPosition({ x: rect.left, y: rect.top });
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerMove={(event) => {
                if (!dragStart.current) return;
                const nextX = dragStart.current.x + event.clientX - dragStart.current.pointerX;
                const nextY = dragStart.current.y + event.clientY - dragStart.current.pointerY;
                setProjectsPosition({
                  x: Math.max(0, Math.min(nextX, window.innerWidth - 120)),
                  y: Math.max(0, Math.min(nextY, window.innerHeight - 85))
                });
              }}
              onPointerUp={() => { dragStart.current = null; }}
              onPointerCancel={() => { dragStart.current = null; }}
            >
              <span className="projects-title-icon">📁</span>
              <strong>{activeProjectFolder ? activeProjectFolder.name : "Projects"}</strong>
              <div className="window-controls">
                <button type="button" aria-label="Minimize Projects window" onClick={() => setProjectsMinimized(true)}>_</button>
                <button type="button" aria-label="Maximize Projects window" onClick={() => setProjectsMaximized((value) => !value)}>{projectsMaximized ? "❐" : "□"}</button>
                <button type="button" aria-label="Close Projects window" onClick={() => { setProjectsOpen(false); setProjectsMinimized(false); setProjectsMaximized(false); }}>×</button>
              </div>
            </header>
            <div className="projects-blank-area" aria-label={activeProjectFolder ? activeProjectFolder.name : "Projects"}>
              {activeProjectFolder ? (
                <>
                  <button className="project-back-shortcut" type="button" onClick={() => setActiveProjectFolder(null)}>⬅ Back</button>
                  <button className="project-shortcut" type="button" onClick={() => window.open(activeProjectFolder.url, "_blank", "noopener,noreferrer")}>
                    <span className="project-option-icon"><img src="/images/live.png" alt="" /></span>
                    <span>Live Site</span>
                  </button>
                  <button
                    className={`project-shortcut ${activeProjectFolder.name === "JuriBrief" || activeProjectFolder.name === "Suplai" ? "" : "project-option-disabled"}`}
                    type="button"
                    disabled={activeProjectFolder.name !== "JuriBrief" && activeProjectFolder.name !== "Suplai"}
                    title={activeProjectFolder.name === "JuriBrief" ? "Watch JuriBrief demo" : activeProjectFolder.name === "Suplai" ? "Watch Suplai demo" : "Video link not added yet"}
                    onClick={() => window.open(activeProjectFolder.name === "JuriBrief" ? "https://youtu.be/mgFznzZRvkA" : "https://youtu.be/9WQxe0l1aWE", "_blank", "noopener,noreferrer")}
                  >
                    <span className="project-option-icon"><img src="/images/demo.png" alt="" /></span>
                    <span>Video</span>
                  </button>
                  <button
                    className={`project-shortcut ${activeProjectFolder.name === "JuriBrief" || activeProjectFolder.name === "Suplai" ? "" : "project-option-disabled"}`}
                    type="button"
                    disabled={activeProjectFolder.name !== "JuriBrief" && activeProjectFolder.name !== "Suplai"}
                    title={activeProjectFolder.name === "JuriBrief" ? "Open JuriBrief repository" : activeProjectFolder.name === "Suplai" ? "Open Suplai repository" : "Repository link not added yet"}
                    onClick={() => window.open(activeProjectFolder.name === "JuriBrief" ? "https://github.com/AVINASHTIWARI14/JURIbrief" : "https://github.com/AVINASHTIWARI14/suplAI", "_blank", "noopener,noreferrer")}
                  >
                    <span className="project-option-icon"><img src="/images/repo.png" alt="" /></span>
                    <span>Repository</span>
                  </button>
                </>
              ) : (
                <>
                  <button className="project-shortcut project-folder-shortcut" type="button" aria-label="Open JuriBrief folder" onClick={() => setActiveProjectFolder({ name: "JuriBrief", url: "https://legal-ease-ai-sand.vercel.app/" })}>
                    <span className="project-folder-icon juribrief-project-icon"><img src="/images/juribrief.png" alt="" /></span>
                    <span>JuriBrief</span>
                  </button>
                  <button className="project-shortcut project-folder-shortcut" type="button" aria-label="Open Suplai folder" onClick={() => setActiveProjectFolder({ name: "Suplai", url: "https://supl-ai.vercel.app/" })}>
                    <span className="project-folder-icon suplai-project-icon"><img src="/images/suplai.png" alt="" /></span>
                    <span>Suplai</span>
                  </button>
                </>
              )}
            </div>
          </section>
        </div>
      )}

      {browserOpen && (
        <div className="window-overlay browser-overlay" style={{ zIndex: 90 }}>
          <section className="ie-window" role="dialog" aria-label={browserTitle} style={browserPosition ? { left: browserPosition.x, top: browserPosition.y, transform: "none" } : undefined}>
            <header className="ie-titlebar" onPointerDown={(event) => {
              if (event.target.closest("button")) return;
              const rect = event.currentTarget.parentElement.getBoundingClientRect();
              dragStart.current = { pointerX: event.clientX, pointerY: event.clientY, x: rect.left, y: rect.top };
              setBrowserPosition({ x: rect.left, y: rect.top });
              event.currentTarget.setPointerCapture(event.pointerId);
            }} onPointerMove={(event) => {
              if (!dragStart.current) return;
              setBrowserPosition({ x: Math.max(0, Math.min(dragStart.current.x + event.clientX - dragStart.current.pointerX, window.innerWidth - 180)), y: Math.max(0, Math.min(dragStart.current.y + event.clientY - dragStart.current.pointerY, window.innerHeight - 100)) });
            }} onPointerUp={() => { dragStart.current = null; }} onPointerCancel={() => { dragStart.current = null; }}>
              <span>🌐</span><strong>{browserTitle} — Internet Explorer</strong>
              <div className="window-controls"><button type="button" aria-label="Minimize browser" onClick={() => setBrowserOpen(false)}>_</button><button type="button" aria-label="Maximize browser" onClick={(e) => { const el=e.currentTarget.closest(".ie-window"); el?.classList.toggle("ie-maximized"); }}>□</button><button type="button" aria-label="Close browser" onClick={() => setBrowserOpen(false)}>×</button></div>
            </header>
            <div className="ie-toolbar">
              <button type="button" title="Back" onClick={() => { const frame=document.getElementById("portfolio-browser-frame"); try { frame?.contentWindow?.history.back(); } catch {} }}>◀</button>
              <button type="button" title="Forward" onClick={() => { const frame=document.getElementById("portfolio-browser-frame"); try { frame?.contentWindow?.history.forward(); } catch {} }}>▶</button>
              <button type="button" title="Refresh" onClick={() => setBrowserReload((v) => v + 1)}>↻</button>
              <form className="ie-address-form" onSubmit={(event) => { event.preventDefault(); const value=browserAddress.trim(); if(value) { const url=/^https?:\/\//i.test(value) ? value : "https://" + value; setBrowserUrl(url); setBrowserAddress(url); setBrowserTitle(new URL(url).hostname); setBrowserReload((v) => v + 1); } }}>
                <label>Address</label><input value={browserAddress} onChange={(event) => setBrowserAddress(event.target.value)} aria-label="Browser address" /><button type="submit">Go</button>
              </form>
            </div>
            <iframe id="portfolio-browser-frame" key={browserReload} className="ie-frame" src={browserUrl} title={browserTitle} allow="autoplay; fullscreen; clipboard-read; clipboard-write" />
            <div className="ie-statusbar"><span>Done</span><a href={browserUrl} target="_self" rel="noreferrer">If this site blocks embedding, open it in this tab</a></div>
          </section>
        </div>
      )}

      {startOpen && (
        <section className="xp-start-menu" aria-label="Start menu">
          <div className="xp-menu-header">
            <strong>Avinash Tiwari</strong>
          </div>
          <div className="xp-menu-body">
            <div className="xp-menu-column xp-menu-left">
              <button className="xp-menu-entry" type="button" onClick={() => { openAbout(); setStartOpen(false); }}>
                <img className="xp-menu-icon" src="/images/aboutme.png" alt="" />
                <strong>About Me</strong>
              </button>
              <button className="xp-menu-entry" type="button" onClick={() => { openProjects(); setStartOpen(false); }}>
                <img className="xp-menu-icon" src="/images/project.png" alt="" />
                <strong>Projects</strong>
              </button>
              <button className="xp-menu-entry" type="button" onClick={() => window.open("https://leetcode.com/u/AVINASH-TIWARI/", "_blank", "noopener,noreferrer")}>
                <img className="xp-menu-icon" src="/images/leetcode.png" alt="" />
                <strong>LeetCode</strong>
              </button>
              <button className="xp-menu-entry" type="button" onClick={() => window.open("https://www.linkedin.com/in/avinash-tiwari-95b5932a6/", "_blank", "noopener,noreferrer")}>
                <img className="xp-menu-icon" src="/images/linkedin.png" alt="" />
                <strong>LinkedIn</strong>
              </button>
              <button className="xp-menu-entry" type="button" onClick={() => window.open("https://mail.google.com/mail/?view=cm&fs=1&to=avinashtiwari2005ws%40gmail.com", "_blank", "noopener,noreferrer")}>
                <img className="xp-menu-icon" src="/images/gmail.png" alt="" />
                <strong>Gmail</strong>
              </button>
              <button className="xp-menu-entry" type="button" onClick={() => window.open("https://github.com/AVINASHTIWARI14", "_blank", "noopener,noreferrer")}>
                <img className="xp-menu-icon" src="/images/github.png" alt="" />
                <strong>GitHub</strong>
              </button>
              <button className="xp-menu-entry" type="button" onClick={() => window.open("https://www.instagram.com/vesper.commw?igsi=OWR0cDlkNWx0NHhm", "_blank", "noopener,noreferrer")}>
                <img className="xp-menu-icon" src="/images/insta.png" alt="" />
                <strong>Instagram</strong>
              </button>
              <button className="xp-menu-entry" type="button" onClick={() => openBrowser("https://avinashtiwari14.github.io/tralalelo-tralala-game/", "Tap Tap Game")}>
                <img className="xp-menu-icon" src="/images/tap.png" alt="" />
                <strong>Tap Tap</strong>
              </button>
            </div>
          </div>
          <div className="xp-menu-footer"><button className="xp-shutdown-button" type="button" onClick={() => { setPortfolioEntered(false); setAchievementsOpen(false); setStartOpen(false); setAboutOpen(false); setProjectsOpen(false); setBrowserOpen(false); setAboutMinimized(false); setProjectsMinimized(false); setAboutMaximized(false); setProjectsMaximized(false); setActiveProjectFolder(null); }}><span className="shutdown-icon" aria-hidden="true">⏻</span><span>Shut Down</span></button></div>
        </section>
      )}
      <footer className="taskbar" aria-label="Desktop taskbar">
        <button
          className={`start-button${startOpen ? " start-button-open" : ""}`}
          type="button"
          aria-label="Toggle Start menu"
          aria-expanded={startOpen}
          onClick={() => setStartOpen((open) => !open)}
        >
          <span className="windows-mark" aria-hidden="true">
            <i /><i /><i /><i />
          </span>
          <strong>Start</strong>
        </button>
        <span className="taskbar-divider" aria-hidden="true" />
        {aboutOpen && <button className={`taskbar-window-button${!aboutMinimized && (!projectsOpen || projectsMinimized || aboutZ > projectsZ) ? " taskbar-window-active" : ""}`} type="button" title="About Me" aria-label="Restore About Me" onClick={() => { setAboutMinimized(false); focusWindow(setAboutZ); }}>
          <img src="/images/aboutme.png" alt="" /><span>About Me</span>
        </button>}
        {browserOpen && <button className="taskbar-window-button taskbar-window-active" type="button" title={browserTitle} aria-label="Browser window" onClick={() => setBrowserOpen(true)}><span>🌐 {browserTitle}</span></button>}
        {projectsOpen && <button className={`taskbar-window-button${!projectsMinimized && (!aboutOpen || aboutMinimized || projectsZ > aboutZ) ? " taskbar-window-active" : ""}`} type="button" title="Projects" aria-label="Restore Projects" onClick={() => { setProjectsMinimized(false); focusWindow(setProjectsZ); }}>
          <img src="/images/project.png" alt="" /><span>Projects</span>
        </button>}
        <div className="taskbar-space" />
        <button
          className={`taskbar-sound-button${soundMuted ? " is-muted" : ""}`}
          type="button"
          aria-label={soundMuted ? "Unmute portfolio sound effects" : "Mute portfolio sound effects"}
          aria-pressed={!soundMuted}
          title={soundMuted ? "Sound effects muted" : "Sound effects enabled"}
          onClick={() => setSoundMuted((muted) => !muted)}
        >
          <span aria-hidden="true">{soundMuted ? "🔇" : "🔊"}</span>
        </button>
        <div className="taskbar-clock" aria-label={now.toLocaleString("en-IN", { dateStyle: "full", timeStyle: "medium" })}>
          <span>{now.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}</span>
          <strong>{now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true })}</strong>
        </div>
      </footer>
      </div>
    </main>
  );
}
