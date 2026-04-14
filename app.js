// ===== Shared App Utilities =====

// Scroll-triggered animations
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-in, .slide-in-left').forEach(el => observer.observe(el));
}

// Mobile sidebar toggle
function initSidebar() {
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.querySelector('.sidebar-toggle');
  const overlay = document.querySelector('.sidebar-overlay');

  if (toggle && sidebar) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('open');
      if (overlay) overlay.classList.toggle('active');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      sidebar.classList.remove('open');
      overlay.classList.remove('active');
    });
  }
}

// Public navbar hamburger
function initNavbar() {
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.navbar-links');

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }
}

// Notification count badge
function updateNotificationBadge() {
  const badge = document.querySelector('.nav-link .nav-badge');
  if (badge && typeof notifications !== 'undefined') {
    const unreadCount = notifications.filter(n => n.unread).length;
    badge.textContent = unreadCount;
    badge.style.display = unreadCount > 0 ? 'inline-block' : 'none';
  }
}

// Dashboard sidebar HTML generator
function getDashboardSidebar(activePage) {
  const pages = [
    { href: 'dashboard.html',       icon: 'fa-th-large',       label: 'Dashboard',        section: 'main' },
    { href: 'insights.html',        icon: 'fa-brain',          label: 'AI Insights',      section: 'main' },
    { href: 'notifications.html',   icon: 'fa-bell',           label: 'Notifications',    section: 'main', badge: true },
    { href: 'recommendations.html', icon: 'fa-lightbulb',      label: 'Recommendations',  section: 'main' },
    { href: 'communication.html',   icon: 'fa-comments',       label: 'Messages',         section: 'communicate' }
  ];

  let mainLinks = '';
  let commLinks = '';

  pages.forEach(p => {
    const isActive = p.href === activePage ? ' active' : '';
    const badgeHtml = p.badge ? `<span class="nav-badge">3</span>` : '';
    const link = `<a href="${p.href}" class="nav-link${isActive}"><i class="fas ${p.icon}"></i> ${p.label} ${badgeHtml}</a>`;
    if (p.section === 'main') mainLinks += link;
    else commLinks += link;
  });

  return `
    <div class="sidebar-brand">
      <i class="fas fa-graduation-cap"></i>
      <span>CampusSolution</span>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section">
        <div class="nav-section-title">Main Menu</div>
        ${mainLinks}
      </div>
      <div class="nav-section">
        <div class="nav-section-title">Communicate</div>
        ${commLinks}
      </div>
      <div class="nav-section">
        <div class="nav-section-title">Account</div>
        <a href="login.html" class="nav-link"><i class="fas fa-sign-out-alt"></i> Logout</a>
      </div>
    </nav>
    <div class="sidebar-footer">
      <div class="sidebar-user">
        <div class="avatar">RS</div>
        <div class="user-info">
          <div class="name">${typeof studentData !== 'undefined' ? studentData.parentName : 'Parent'}</div>
          <div class="role">Parent</div>
        </div>
      </div>
    </div>
  `;
}

// Generate topbar
function getTopbar(title) {
  return `
    <button class="sidebar-toggle btn-icon" aria-label="Toggle sidebar">
      <i class="fas fa-bars"></i>
    </button>
    <div class="topbar-left">
      <h2>${title}</h2>
    </div>
    <div class="topbar-right">
      <a href="notifications.html" class="btn-icon notification-btn" aria-label="Notifications">
        <i class="fas fa-bell"></i>
        <span class="badge-dot"></span>
      </a>
      <div class="btn-icon" style="background: linear-gradient(135deg, var(--primary), var(--primary-dark)); color: white; font-weight: 700; font-size: 0.8rem; border-radius: 50%;">
        RS
      </div>
    </div>
  `;
}

// Chart.js default config
function getChartDefaults() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          font: { family: "'Inter', sans-serif", size: 12, weight: '500' },
          color: '#64748b',
          padding: 16,
          usePointStyle: true,
          pointStyleWidth: 10
        }
      },
      tooltip: {
        backgroundColor: '#1e293b',
        titleFont: { family: "'Inter', sans-serif", size: 13, weight: '600' },
        bodyFont: { family: "'Inter', sans-serif", size: 12 },
        padding: 12,
        cornerRadius: 8,
        displayColors: true
      }
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { font: { family: "'Inter', sans-serif", size: 12 }, color: '#94a3b8' }
      },
      y: {
        grid: { color: '#f1f5f9' },
        ticks: { font: { family: "'Inter', sans-serif", size: 12 }, color: '#94a3b8' },
        beginAtZero: true
      }
    }
  };
}

// Count-up animation for stat numbers
function animateCountUp(element, target, duration = 1500) {
  let start = 0;
  const increment = target / (duration / 16);
  const isDecimal = target % 1 !== 0;

  function update() {
    start += increment;
    if (start >= target) {
      element.textContent = isDecimal ? target.toFixed(1) : target;
      return;
    }
    element.textContent = isDecimal ? start.toFixed(1) : Math.floor(start);
    requestAnimationFrame(update);
  }
  update();
}

// Initialize on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  initScrollAnimations();
  initSidebar();
  initNavbar();
});
