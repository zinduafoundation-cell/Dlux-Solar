"use client";

import { useState } from "react";

const navigation = [
  ["▦", "Dashboard"],
  ["▣", "Point of Sale"],
  ["▤", "Inventory"],
  ["♙", "Customers & CRM"],
  ["⇄", "Suppliers & Procurement"],
  ["▧", "Finance & Accounting"],
  ["☼", "Solar Projects"],
  ["⚒", "Technicians & Services"],
  ["▤", "Documents Centre"],
  ["▥", "Reports & Analytics"],
  ["✳", "DLUX AI"],
  ["⚙", "Settings"],
];

const metrics = [
  ["Today's sales", "KSh 0.00", "Sales recorded today"],
  ["Gross profit", "KSh 0.00", "Calculated from posted sales"],
  ["Active products", "0", "Products in your catalogue"],
  ["Pending orders", "0", "Orders awaiting action"],
];

export default function Dashboard() {
  const [active, setActive] = useState("Dashboard");
  const [collapsed, setCollapsed] = useState(false);
  const [tvMode, setTvMode] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <main className={`app-shell ${tvMode ? "tv-mode" : ""}`}>
      <aside className={`sidebar ${collapsed ? "collapsed" : ""} ${mobileMenu ? "mobile-open" : ""}`}>
        <div className="brand">
          <div className="brand-mark">D</div>
          <div className="brand-copy"><strong>DLUX</strong><span>SOLAR SOLUTION</span></div>
        </div>
        <div className="menu-label">BUSINESS</div>
        <nav aria-label="Main navigation">
          {navigation.map(([icon, label]) => (
            <button
              className={`nav-item ${active === label ? "active" : ""}`}
              key={label}
              onClick={() => { setActive(label); setMobileMenu(false); }}
              title={collapsed ? label : undefined}
            >
              <span className="nav-icon">{icon}</span>
              <span className="nav-text">{label}</span>
            </button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <span className="status-dot" />
          <span className="nav-text">Workspace preview</span>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="icon-button mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)} aria-label="Toggle menu">☰</button>
            <button className="icon-button desktop-toggle" onClick={() => setCollapsed(!collapsed)} aria-label="Collapse sidebar">☷</button>
            <div><span className="eyebrow">DLUX CONTROL CENTRE</span><h1>{active}</h1></div>
          </div>
          <div className="topbar-actions">
            <button className={`mode-button ${tvMode ? "selected" : ""}`} onClick={() => setTvMode(!tvMode)}>
              {tvMode ? "Exit TV mode" : "TV display mode"}
            </button>
            <button className="profile-button" aria-label="User profile">DS</button>
          </div>
        </header>

        <div className="content">
          <section className="welcome-row">
            <div>
              <p className="eyebrow">BUSINESS OVERVIEW</p>
              <h2>Good evening.</h2>
              <p className="muted">Your solar and electrical business, in one place.</p>
            </div>
            <div className="date-chip">SYSTEM SETUP · PHASE 01</div>
          </section>

          <section className="metric-grid" aria-label="Business summary">
            {metrics.map(([label, value, note]) => (
              <article className="metric-card" key={label}>
                <p className="muted">{label}</p>
                <strong>{value}</strong>
                <span>{note}</span>
              </article>
            ))}
          </section>

          <section className="workspace-grid">
            <article className="panel sales-panel">
              <div className="panel-heading"><div><p className="eyebrow">PERFORMANCE</p><h3>Sales overview</h3></div><span className="soft-tag">Live data connection pending</span></div>
              <div className="chart-placeholder">
                <div className="chart-lines"><i /><i /><i /><i /></div>
                <div className="chart-message"><span className="chart-symbol">↗</span><strong>Sales analytics will appear here</strong><small>Connect the database and record your first transactions.</small></div>
              </div>
            </article>
            <article className="panel ai-panel">
              <div className="panel-heading"><div><p className="eyebrow">INTELLIGENCE</p><h3>DLUX AI</h3></div><span className="ai-star">✳</span></div>
              <p className="muted">Your business assistant will help you understand stock, sales, pricing and solar projects.</p>
              <div className="ai-prompt"><span>Ask DLUX AI</span><span>↗</span></div>
              <small className="muted">AI activation comes after secure backend setup.</small>
            </article>
          </section>

          <section className="panel quick-panel">
            <div className="panel-heading"><div><p className="eyebrow">WORKSPACE</p><h3>Quick access</h3></div></div>
            <div className="quick-grid">
              {[
                ["＋", "New sale", "Open checkout workspace"],
                ["▤", "Add product", "Build the solar & electrical catalogue"],
                ["⇧", "Create quotation", "Prepare a customer quotation"],
                ["☼", "Solar project", "Start a site survey or project"],
              ].map(([icon, title, desc]) => (
                <button className="quick-action" key={title} onClick={() => setActive(title)}>
                  <span className="quick-icon">{icon}</span><strong>{title}</strong><small>{desc}</small>
                </button>
              ))}
            </div>
          </section>

          <footer>DLUX SOLAR SOLUTION <span>POWERING THE FUTURE. MANAGING IT SMARTER.</span></footer>
        </div>
      </section>
    </main>
  );
}
