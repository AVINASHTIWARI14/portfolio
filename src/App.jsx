import { useEffect, useRef, useState } from "react";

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
  const [startOpen, setStartOpen] = useState(false);
  const [soundMuted, setSoundMuted] = useState(true);
  const [now, setNow] = useState(() => new Date());
  const audioContextRef = useRef(null);

  useEffect(() => {
    const clock = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(clock);
  }, []);

  const handleCanvasIconClick = (event) => {
    if (soundMuted || !event.target.closest(".desktop-shortcut, .project-shortcut")) return;

    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      const audioContext = audioContextRef.current || new AudioContextClass();
      audioContextRef.current = audioContext;
      if (audioContext.state === "suspended") audioContext.resume();

      const startAt = audioContext.currentTime;

      // Short mechanical switch transient: a sharp plastic click, not a pitched beep.
      const length = Math.floor(audioContext.sampleRate * 0.022);
      const buffer = audioContext.createBuffer(1, length, audioContext.sampleRate);
      const samples = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        const decay = Math.pow(1 - i / length, 3.2);
        samples[i] = (Math.random() * 2 - 1) * decay;
      }

      const noise = audioContext.createBufferSource();
      const highPass = audioContext.createBiquadFilter();
      const lowPass = audioContext.createBiquadFilter();
      const clickGain = audioContext.createGain();
      noise.buffer = buffer;
      highPass.type = "highpass";
      highPass.frequency.setValueAtTime(1700, startAt);
      lowPass.type = "lowpass";
      lowPass.frequency.setValueAtTime(6500, startAt);
      clickGain.gain.setValueAtTime(0.0001, startAt);
      clickGain.gain.exponentialRampToValueAtTime(0.32, startAt + 0.001);
      clickGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.022);
      noise.connect(highPass);
      highPass.connect(lowPass);
      lowPass.connect(clickGain);
      clickGain.connect(audioContext.destination);
      noise.start(startAt);
      noise.stop(startAt + 0.023);

      // A tiny low body gives the transient the feel of a physical mouse switch.
      const body = audioContext.createOscillator();
      const bodyGain = audioContext.createGain();
      body.type = "sine";
      body.frequency.setValueAtTime(180, startAt);
      bodyGain.gain.setValueAtTime(0.0001, startAt);
      bodyGain.gain.exponentialRampToValueAtTime(0.045, startAt + 0.001);
      bodyGain.gain.exponentialRampToValueAtTime(0.0001, startAt + 0.012);
      body.connect(bodyGain);
      bodyGain.connect(audioContext.destination);
      body.start(startAt);
      body.stop(startAt + 0.013);
    } catch {
      // Sound is optional; keep desktop interactions working if audio is unavailable.
    }
  };

  const [aboutOpen, setAboutOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);
  const [projectsPosition, setProjectsPosition] = useState(null);
  const [aboutPosition, setAboutPosition] = useState(null);
  const dragStart = useRef(null);

  return (
    <main className="portfolio-background" aria-label="Portfolio" onClick={handleCanvasIconClick}>
      <div className="desktop-icons" aria-label="Desktop shortcuts">
        <button className="desktop-shortcut" type="button" aria-label="Open About Me" onClick={() => setAboutOpen(true)}>
          <span className="about-icon" aria-hidden="true">
            <span className="about-icon-window">
              <span className="about-icon-titlebar"><i /><i /><i /></span>
              <span className="about-icon-content">
                <span className="about-icon-avatar">
                  <i className="about-icon-head" />
                  <i className="about-icon-shoulders" />
                </span>
                <span className="about-icon-lines"><i /><i /><i /></span>
              </span>
            </span>
          </span>
          <span className="desktop-shortcut-label">About Me</span>
        </button>
        <button className="desktop-shortcut" type="button" aria-label="Open Projects" title="Projects" onClick={() => setProjectsOpen(true)}>
          <span className="projects-icon" aria-hidden="true">
            <span className="projects-folder-back" />
            <span className="projects-folder-paper"><i /><i /><i /></span>
            <span className="projects-folder-front" />
          </span>
          <span className="desktop-shortcut-label">Projects</span>
        </button>
        <button className="desktop-shortcut" type="button" aria-label="Open LeetCode" title="LeetCode" onClick={() => window.open("https://leetcode.com/u/AVINASH-TIWARI/", "_blank", "noopener,noreferrer")}>
          <span className="leetcode-icon" aria-hidden="true">
            <span className="leetcode-bracket leetcode-bracket-left" />
            <span className="leetcode-bracket leetcode-bracket-right" />
            <span className="leetcode-bar leetcode-bar-top" />
            <span className="leetcode-bar leetcode-bar-bottom" />
          </span>
          <span className="desktop-shortcut-label">LeetCode</span>
        </button>
        <button className="desktop-shortcut" type="button" aria-label="Open GitHub" title="GitHub" onClick={() => window.open("https://github.com/AVINASHTIWARI14", "_blank", "noopener,noreferrer")}>
          <span className="github-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" role="img">
              <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.08c-3.1.67-3.76-1.32-3.76-1.32-.51-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15.99 1.7 2.6 1.21 3.23.93.1-.72.39-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.21 1.15-2.99-.12-.28-.5-1.42.11-2.95 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.67.11 2.95.72.78 1.15 1.77 1.15 2.99 0 4.29-2.61 5.24-5.1 5.51.4.35.75 1.02.75 2.06v3.05c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z"/>
            </svg>
          </span>
          <span className="desktop-shortcut-label">GitHub</span>
        </button>
        <button className="desktop-shortcut" type="button" aria-label="Open Gmail" title="Gmail" onClick={() => window.open("https://mail.google.com/mail/?view=cm&fs=1&to=avinashtiwari2005ws%40gmail.com", "_blank", "noopener,noreferrer")}>
          <span className="gmail-icon" aria-hidden="true">
            <svg viewBox="0 0 48 36">
              <path d="M4 4 24 20 44 4" fill="none" stroke="#4285f4" strokeWidth="7" strokeLinejoin="round"/>
              <path d="M4 5v27" stroke="#34a853" strokeWidth="7"/>
              <path d="M44 5v27" stroke="#ea4335" strokeWidth="7"/>
              <path d="M4 32h40" stroke="#fbbc04" strokeWidth="7"/>
            </svg>
          </span>
          <span className="desktop-shortcut-label">Gmail</span>
        </button>
        <button className="desktop-shortcut" type="button" aria-label="Open LinkedIn" title="LinkedIn" onClick={() => window.open("https://www.linkedin.com/in/avinash-tiwari-95b5932a6/", "_blank", "noopener,noreferrer")}>
          <span className="linkedin-icon" aria-hidden="true">
            <svg viewBox="0 0 48 48">
              <rect x="3" y="3" width="42" height="42" rx="5" fill="#0a66c2"/>
              <path d="M13 19h6v17h-6zm3-8a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7m7 8h6v2.4c1.1-1.8 3-2.9 5.5-2.9 5 0 6.5 3.2 6.5 8V36h-6v-8.4c0-2.5-.5-4.1-2.9-4.1-2.5 0-3.1 1.9-3.1 4.1V36h-6z" fill="#fff"/>
            </svg>
          </span>
          <span className="desktop-shortcut-label">LinkedIn</span>
        </button>
      </div>

      {aboutOpen && (
        <div className="window-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setAboutOpen(false);
        }}>
          <section className="about-code-window" role="dialog" aria-modal="true" aria-label="About Me" style={aboutPosition ? { left: aboutPosition.x, top: aboutPosition.y, transform: "none" } : undefined}>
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
              <strong>About Me - Notepad</strong>
              <button type="button" aria-label="Close About Me window" onClick={() => setAboutOpen(false)}>×</button>
            </header>
            <div className="card-container">
              <div className="card">
                <div className="card-header">
                  <div className="card-tabs">
                    <div className="card-tab active">about-me.js</div>
                  </div>
                </div>
                <div className="card-body">
                  <div className="line-numbers">
                    {aboutLines.map((line) => <span key={line.n}>{line.n}</span>)}
                  </div>
                  <pre className="code-content"><code>{aboutLines.map((line) => <span className="code-line" key={line.n}>{line.html}{"\n"}</span>)}</code></pre>
                </div>
                <div className="card-footer">
                  <span className="language-name">JavaScript · UTF-8</span>
                  <span className="language-name">Ln 1, Col 1</span>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {projectsOpen && (
        <div className="window-overlay" onMouseDown={(event) => {
          if (event.target === event.currentTarget) setProjectsOpen(false);
        }}>
          <section
            className="projects-window"
            role="dialog"
            aria-modal="true"
            aria-label="Projects"
            style={projectsPosition ? { left: projectsPosition.x, top: projectsPosition.y, transform: "none" } : undefined}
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
              <strong>Projects</strong>
              <button type="button" aria-label="Close Projects window" onClick={() => setProjectsOpen(false)}>×</button>
            </header>
            <div className="projects-blank-area" aria-label="Projects">
              <button className="project-shortcut" type="button" aria-label="Open JuriBrief live website" onClick={() => window.open("https://legal-ease-ai-sand.vercel.app/", "_blank", "noopener,noreferrer")}>
                <span className="project-app-icon juribrief-app-icon">
                  <img src="/images/juribrief.png" alt="JuriBrief logo" />
                </span>
                <span>JuriBrief.exe</span>
              </button>
              <button className="project-shortcut" type="button" aria-label="Open Suplai live website" onClick={() => window.open("https://supl-ai.vercel.app/", "_blank", "noopener,noreferrer")}>
                <span className="project-app-icon suplai-app-icon">
                  <img src="/images/suplai.jpg" alt="Suplai logo" />
                </span>
                <span>Suplai.exe</span>
              </button>
            </div>
          </section>
        </div>
      )}

      {startOpen && (
        <section className="xp-start-menu" aria-label="Start menu">
          <div className="xp-menu-header">
            <span className="xp-user-avatar">A</span>
            <strong>Avinash</strong>
          </div>
          <div className="xp-menu-body">
            <div className="xp-menu-column xp-menu-left">
              <div className="xp-menu-entry">
                <span className="xp-menu-icon">🖥️</span>
                <span><strong>My Portfolio</strong><small>Desktop</small></span>
              </div>
              <div className="xp-menu-entry">
                <span className="xp-menu-icon">📁</span>
                <span><strong>My Projects</strong><small>Work and builds</small></span>
              </div>
              <div className="xp-menu-entry">
                <span className="xp-menu-icon">📄</span>
                <span><strong>DSA Journey</strong><small>Learning progress</small></span>
              </div>
            </div>
            <div className="xp-menu-column xp-menu-right">
              <div className="xp-menu-entry">
                <span className="xp-menu-icon">👤</span>
                <span><strong>About Me</strong></span>
              </div>
              <div className="xp-menu-entry">
                <span className="xp-menu-icon">✉️</span>
                <span><strong>Contact</strong></span>
              </div>
            </div>
          </div>
          <div className="xp-menu-footer">
            <span>Windows XP style desktop</span>
            <button type="button" onClick={() => setStartOpen(false)}>Close</button>
          </div>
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
    </main>
  );
}
