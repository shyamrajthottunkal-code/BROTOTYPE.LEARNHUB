document.addEventListener('DOMContentLoaded', function () {
  // Footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      const expanded = this.getAttribute('aria-expanded') === 'true';
      this.setAttribute('aria-expanded', String(!expanded));
      if (navList.style.display === 'flex' || navList.style.display === 'block') {
        navList.style.display = 'none';
      } else {
        navList.style.display = 'block';
        navList.style.flexDirection = 'column';
        navList.style.gap = '0';
        navList.style.background = 'white';
        navList.style.padding = '0.5rem';
        navList.style.position = 'absolute';
        navList.style.right = '1rem';
        navList.style.top = '64px';
        navList.style.borderRadius = '8px';
        navList.style.boxShadow = '0 8px 24px rgba(12,15,20,0.08)';
      }
    });
  }

  // Basic click handlers for Sign In / Log In (placeholder)
  const signin = document.getElementById('signin');
  const login = document.getElementById('login');
  if (signin) signin.addEventListener('click', () => alert('Sign In clicked — implement auth flow.'));
  if (login) login.addEventListener('click', () => alert('Log In clicked — implement auth flow.'));

  // Accessibility: allow overlay to be shown on keyboard focus
  document.querySelectorAll('.course-card').forEach(card => {
    card.setAttribute('tabindex','0');
    card.addEventListener('focus', () => card.classList.add('focused'));
    card.addEventListener('blur', () => card.classList.remove('focused'));
  });

});
