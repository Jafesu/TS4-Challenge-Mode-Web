export function HomeHeroVisual() {
  return (
    <div className="hero-visual surface">
      <div className="panel-topline">
        <span>Core Runtime</span>
        <span>Module Registry</span>
        <span>Challenge Dashboard</span>
      </div>

      <div className="hero-visual-grid">
        <div className="surface inset-panel">
          <p className="panel-label">Framework Core</p>
          <div className="status-strip">
            <span className="signal good" />
            <span>Module loader</span>
          </div>
          <div className="status-strip">
            <span className="signal good" />
            <span>Rule engine</span>
          </div>
          <div className="status-strip">
            <span className="signal good" />
            <span>Progress tracking</span>
          </div>
          <div className="status-strip">
            <span className="signal live" />
            <span>Persistence</span>
          </div>
        </div>

        <div className="surface inset-panel">
          <p className="panel-label">Active Module</p>
          <div className="module-preview-tile">
            <span className="status-badge accent-apocalypse">Apocalypse</span>
            <strong>Glassbolt Recovery</strong>
            <p>Radiation, contamination, unlock progression, dashboard alerts.</p>
          </div>
          <div className="meter-row">
            <span>Recovery Progress</span>
            <div className="meter">
              <span style={{ width: "56%" }} />
            </div>
          </div>
          <div className="meter-row">
            <span>Hazard Pressure</span>
            <div className="meter hazard">
              <span style={{ width: "74%" }} />
            </div>
          </div>
        </div>

        <div className="surface inset-panel dashboard-panel">
          <p className="panel-label">Challenge Dashboard</p>
          <div className="dashboard-stat">
            <span>Restrictions Active</span>
            <strong>12</strong>
          </div>
          <div className="dashboard-stat">
            <span>Systems Restored</span>
            <strong>04</strong>
          </div>
          <div className="dashboard-stat">
            <span>Storm Risk</span>
            <strong>High</strong>
          </div>
          <div className="dashboard-grid">
            <span>Rules</span>
            <span>Events</span>
            <span>Hazards</span>
            <span>Unlocks</span>
          </div>
        </div>
      </div>
    </div>
  );
}
