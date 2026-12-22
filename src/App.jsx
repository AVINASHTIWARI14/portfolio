export default function App() {
  return (
    <main className="portfolio-background" aria-label="Portfolio">
      <footer className="taskbar" aria-label="Desktop taskbar">
        <button className="start-button" type="button" aria-label="Start menu">
          <span className="windows-mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <strong>Start</strong>
        </button>
        <span className="taskbar-divider" aria-hidden="true" />
        <div className="taskbar-space" />
        <div className="system-tray">
          <span className="tray-status" aria-hidden="true">▣</span>
          <span className="tray-clock">12:00 PM</span>
        </div>
      </footer>
    </main>
  );
}
