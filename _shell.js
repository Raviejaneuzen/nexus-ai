// Atelier Orange — icon rail sidebar with hover-to-expand
const NAV = [
  { id: 'dashboard', label: 'Dashboard',     href: 'dashboard.html', icon: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>' },
  { id: 'gtm',       label: 'Lead journey',  href: 'gtm.html',       icon: '<path d="M3 12h4l3-8 4 16 3-8h4"/>' },
  { id: 'inbox',     label: 'Inbox',         href: 'inbox.html',     icon: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>' },
  { id: 'bookings',  label: 'Bookings',      href: 'bookings.html',  icon: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>' },
];
const NAV2 = [
  { id: 'automation',label: 'Automations',   href: 'automation.html',icon: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>' },
  { id: 'reports',   label: 'Reports',       href: 'reports.html',   icon: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>' },
  { id: 'analytics', label: 'Analytics',     href: 'analytics.html', icon: '<path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 5-5"/>' },
];

const renderItem = (active, n) => `
  <a href="${n.href}" class="nav-item ${active === n.id ? 'active' : ''}" data-tip="${n.label}">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${n.icon}</svg>
    <span class="label">${n.label}</span>
  </a>`;

function renderShell() {
  const active = document.body.dataset.page;
  const html = `
    <aside class="sidebar">
      <a href="dashboard.html" class="brand-row" title="Nexus">
        <span class="brand-mark">N</span>
        <span class="brand-name">Nexus</span>
      </a>
      <a href="new-run.html" class="cta-rail" data-tip="New run">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>
        <span class="label">New run</span>
      </a>
      <div class="nav-section">Workspace</div>
      ${NAV.map(n => renderItem(active, n)).join('')}
      <div class="nav-section">Insights</div>
      ${NAV2.map(n => renderItem(active, n)).join('')}
      <div class="rail-bottom">
        <a class="nav-item" data-tip="Help & docs">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><circle cx="12" cy="17" r="0.5"/></svg>
          <span class="label">Help & docs</span>
        </a>
        <a class="avatar-rail" title="JS">
          <span class="meta">
            <span class="name">Jaswanth S.</span>
            <span class="sub">Trial · 10d</span>
          </span>
        </a>
      </div>
    </aside>`;
  document.getElementById('shell').innerHTML = html;
}
document.addEventListener('DOMContentLoaded', renderShell);
