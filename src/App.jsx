import { useState } from "react";

export default function App() {
  const [startOpen, setStartOpen] = useState(false);

  return (
    <main className="portfolio-background" aria-label="Portfolio">
      <div className="desktop-icons" aria-label="Desktop shortcuts">
        <div className="desktop-shortcut" aria-label="About Me desktop icon">
          <div className="about-icon" aria-hidden="true">
            <div className="about-icon-window">
              <div className="about-icon-titlebar"><span /><span /><span /></div>
              <div className="about-icon-content">
                <div className="about-icon-avatar">
                  <span className="about-icon-head" />
                  <span className="about-icon-shoulders" />
                </div>
                <div className="about-icon-lines"><i /><i /><i /></div>
              </div>
            </div>
          </div>
          <span className="desktop-shortcut-label">About Me</span>
        </div>
      </div>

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
      </footer>
    </main>
  );
}
