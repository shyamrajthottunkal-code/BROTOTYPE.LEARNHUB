const API = 'http://localhost:3000/api';

let currentUser = localStorage.getItem('broto_user') ? JSON.parse(localStorage.getItem('broto_user')) : null;
let userToken = localStorage.getItem('broto_token') || null;
let courses = [];
let currentCourseForEnroll = null;

document.addEventListener('DOMContentLoaded', async function () {
  updateAuthUI();
  await loadCourses();
  setupEventListeners();
  document.getElementById('year').textContent = new Date().getFullYear();
});

async function loadCourses() {
  try {
    const res = await fetch(`${API}/courses`);
    courses = await res.json();
    renderCourses();
  } catch (err) {
    console.error('Failed to load courses', err);
  }
}

function renderCourses() {
  const grid = document.getElementById('courses-grid');
  grid.innerHTML = courses.map(course => `
    <article class="course-card" data-course-id="${course.id}">
      <div class="card-inner">
        <div class="card-icon">${course.icon}</div>
        <div class="card-top">
          <h3>${course.name}</h3>
          <span class="price">$${course.price}</span>
        </div>
        <p class="short">${course.desc}</p>
        <div class="card-footer">${course.weeks} weeks</div>
        <div class="card-overlay">
          <div class="overlay-content">
            <h4>${course.name} — Course Details</h4>
            <ul>
              <li>Duration: ${course.weeks} weeks</li>
              <li>Lessons: ${course.lessons}</li>
              <li>Projects: ${course.projects}</li>
            </ul>
            <div class="enroll-action">
              <button class="btn primary full-width enroll-trigger" data-course-id="${course.id}">Enroll Now</button>
            </div>
          </div>
        </div>
        <div class="bottom-border"></div>
      </div>
    </article>
  `).join('');

  // Add event listeners to enroll buttons
  document.querySelectorAll('.enroll-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const courseId = parseInt(btn.dataset.courseId);
      const course = courses.find(c => c.id === courseId);
      if (!currentUser) {
        openModal('login-modal');
      } else {
        showEnrollModal(course);
      }
    });
  });
}

function showEnrollModal(course) {
  currentCourseForEnroll = course;
  const detail = document.getElementById('enroll-course-detail');
  detail.innerHTML = `
    <h3>Enroll in ${course.name}</h3>
    <p><strong>Price:</strong> $${course.price}</p>
    <p><strong>Duration:</strong> ${course.weeks} weeks</p>
    <p><strong>Lessons:</strong> ${course.lessons}</p>
    <p><strong>Projects:</strong> ${course.projects}</p>
  `;
  document.getElementById('enroll-message').textContent = '';
  openModal('enroll-modal');
}

function setupEventListeners() {
  // Auth modals
  document.getElementById('open-signin').addEventListener('click', () => openModal('signin-modal'));
  document.getElementById('open-login').addEventListener('click', () => openModal('login-modal'));

  // Modal closes
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.addEventListener('click', (e) => closeModal(e.target.closest('.modal')));
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => closeModal(e.target.closest('.modal')));
  });

  // Sign up form
  document.getElementById('signup-form').addEventListener('submit', handleSignup);

  // Log in form
  document.getElementById('login-form').addEventListener('submit', handleLogin);

  // Enroll button
  document.getElementById('enroll-btn').addEventListener('click', handleEnroll);

  // User menu
  document.getElementById('logout').addEventListener('click', handleLogout);
  document.getElementById('view-mycourses').addEventListener('click', viewMyCourses);

  // Mobile nav
  const navToggle = document.querySelector('.nav-toggle');
  const navList = document.querySelector('.nav-list');
  if (navToggle && navList) {
    navToggle.addEventListener('click', () => {
      if (navList.style.display === 'flex' || navList.style.display === 'block') {
        navList.style.display = 'none';
      } else {
        navList.style.display = 'flex';
      }
    });
  }
}

async function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('signup-name').value;
  const email = document.getElementById('signup-email').value;
  const password = document.getElementById('signup-password').value;
  const msg = document.getElementById('signup-message');

  try {
    const res = await fetch(`${API}/signup`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, email, password })
    });
    const data = await res.json();

    if (res.ok) {
      currentUser = data.user;
      userToken = data.token;
      localStorage.setItem('broto_user', JSON.stringify(currentUser));
      localStorage.setItem('broto_token', userToken);
      msg.textContent = 'Success! Logged in.';
      msg.classList.add('success');
      setTimeout(() => {
        closeModal(document.getElementById('signin-modal'));
        updateAuthUI();
      }, 1000);
    } else {
      msg.textContent = data.error || 'Sign up failed';
      msg.classList.add('error');
    }
  } catch (err) {
    msg.textContent = 'Network error';
    msg.classList.add('error');
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('login-email').value;
  const password = document.getElementById('login-password').value;
  const msg = document.getElementById('login-message');

  try {
    const res = await fetch(`${API}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();

    if (res.ok) {
      currentUser = data.user;
      userToken = data.token;
      localStorage.setItem('broto_user', JSON.stringify(currentUser));
      localStorage.setItem('broto_token', userToken);
      msg.textContent = 'Success! Logged in.';
      msg.classList.add('success');
      setTimeout(() => {
        closeModal(document.getElementById('login-modal'));
        updateAuthUI();
      }, 1000);
    } else {
      msg.textContent = data.error || 'Login failed';
      msg.classList.add('error');
    }
  } catch (err) {
    msg.textContent = 'Network error';
    msg.classList.add('error');
  }
}

async function handleEnroll(e) {
  e.preventDefault();
  if (!currentCourseForEnroll) return;

  const msg = document.getElementById('enroll-message');
  try {
    const res = await fetch(`${API}/enroll`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${userToken}`
      },
      body: JSON.stringify({ courseId: currentCourseForEnroll.id })
    });
    const data = await res.json();

    if (res.ok) {
      msg.textContent = `✓ Enrolled in ${currentCourseForEnroll.name}!`;
      msg.classList.add('success');
      setTimeout(() => {
        closeModal(document.getElementById('enroll-modal'));
      }, 2000);
    } else {
      msg.textContent = data.error || 'Enrollment failed';
      msg.classList.add('error');
    }
  } catch (err) {
    msg.textContent = 'Network error';
    msg.classList.add('error');
  }
}

async function viewMyCourses() {
  if (!userToken) {
    alert('Please log in first');
    return;
  }
  try {
    const res = await fetch(`${API}/my-courses`, {
      headers: { 'Authorization': `Bearer ${userToken}` }
    });
    const myCourses = await res.json();
    alert(`Your courses:\n${myCourses.map(c => c.name).join(', ') || 'None yet'}`);
  } catch (err) {
    alert('Failed to load your courses');
  }
}

async function handleLogout() {
  currentUser = null;
  userToken = null;
  localStorage.removeItem('broto_user');
  localStorage.removeItem('broto_token');
  updateAuthUI();
}

function updateAuthUI() {
  const authBtns = document.querySelector('.auth-buttons');
  const userMenu = document.getElementById('user-menu');
  const signinBtn = document.getElementById('open-signin');
  const loginBtn = document.getElementById('open-login');

  if (currentUser) {
    signinBtn.style.display = 'none';
    loginBtn.style.display = 'none';
    userMenu.classList.remove('hidden');
    userMenu.innerHTML = `
      <div style="font-size:.9rem;color:var(--muted)">Welcome, ${currentUser.name}!</div>
      <button id="view-mycourses" class="btn ghost">My Courses</button>
      <button id="logout" class="btn ghost">Logout</button>
    `;
    document.getElementById('view-mycourses').addEventListener('click', viewMyCourses);
    document.getElementById('logout').addEventListener('click', handleLogout);
  } else {
    signinBtn.style.display = 'inline-block';
    loginBtn.style.display = 'inline-block';
    userMenu.classList.add('hidden');
  }
}

function openModal(modalId) {
  document.getElementById(modalId).classList.remove('hidden');
}

function closeModal(modal) {
  if (modal) modal.classList.add('hidden');
}
