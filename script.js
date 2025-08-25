const menuBtn = document.getElementById('menu-btn');
const sidebar = document.getElementById('sidebar');
const userBtn = document.getElementById('user-btn');
const loginModal = document.getElementById('login-modal');
const closeLogin = document.getElementById('close-login');
const darkmodeBtn = document.getElementById('darkmode-btn');

const loginForm = document.getElementById('login-form');
const loginMessage = document.getElementById('login-message');
const registerBtn = document.getElementById('register-btn');
const logoutBtn = document.getElementById('logout-btn');

if (localStorage.getItem('dark-mode') === 'enabled') {
  document.body.classList.add('dark-mode');
}

if (loginModal) {
  loginModal.classList.add('hidden');
  loginModal.classList.remove('show');
}

if (menuBtn && sidebar) {
  menuBtn.addEventListener('click', () => {
    sidebar.classList.toggle('hidden');
    menuBtn.classList.toggle('active');
  });
}

if (userBtn && loginModal) {
  userBtn.addEventListener('click', () => {
    loginModal.classList.add('show');
    loginModal.classList.remove('hidden');

    if (!sidebar.classList.contains('hidden')) {
      sidebar.classList.add('hidden');
      menuBtn.classList.remove('active');
    }
  });
}

if (closeLogin && loginModal) {
  closeLogin.addEventListener('click', () => {
    loginModal.classList.remove('show');
    loginModal.classList.add('hidden');
    clearLoginMessage();
    if (loginForm) loginForm.reset();
  });
}

if (loginModal) {
  loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
      loginModal.classList.remove('show');
      loginModal.classList.add('hidden');
      clearLoginMessage();
      if (loginForm) loginForm.reset();
    }
  });
}

function clearLoginMessage() {
  if (loginMessage) {
    loginMessage.textContent = '';
    loginMessage.classList.remove('success');
    loginMessage.classList.remove('error');
  }
}

if (darkmodeBtn) {
  darkmodeBtn.addEventListener('click', () => {
    const darkModeEnabled = document.body.classList.toggle('dark-mode');
    localStorage.setItem('dark-mode', darkModeEnabled ? 'enabled' : 'disabled');
  });
}

function showLoginMessage(msg, success) {
  if (!loginMessage) return;
  loginMessage.textContent = msg;
  loginMessage.classList.toggle('success', success);
  loginMessage.classList.toggle('error', !success);
}

function actualizarEstadoLogin() {
  const usuarioLogeado = localStorage.getItem('usuarioLogeado');
  if (usuarioLogeado) {
    userBtn.classList.add('hidden');
    logoutBtn.classList.remove('hidden');
  } else {
    userBtn.classList.remove('hidden');
    logoutBtn.classList.add('hidden');
  }
}
actualizarEstadoLogin(); 

if (logoutBtn) {
  logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('usuarioLogeado');
    actualizarEstadoLogin();
  });
}

if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const username = loginForm.querySelector('#username').value.trim();
    const password = loginForm.querySelector('#password').value.trim();

    if (!username || !password) {
      showLoginMessage('Por favor, completa todos los campos.', false);
      return;
    }

    try {
      const res = await fetch('http://localhost:3000/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok) {
        localStorage.setItem('usuarioLogeado', username);
        showLoginMessage('¡Inicio de sesión exitoso!', true);
        actualizarEstadoLogin();

        setTimeout(() => {
          clearLoginMessage();
          loginForm.reset();
          loginModal.classList.remove('show');
          loginModal.classList.add('hidden');
        }, 1500);
      } else {
        showLoginMessage(data.message || 'Error en login.', false);
      }
    } catch (error) {
      showLoginMessage('Error de conexión.', false);
      console.error(error);
    }
  });
}

if (registerBtn) {
  registerBtn.addEventListener('click', async () => {
    const username = loginForm.querySelector('#username').value.trim();
    const password = loginForm.querySelector('#password').value.trim();

    if (!username || !password) {
      showLoginMessage('Por favor completá usuario y contraseña para registrarte.', false);
      return;
    }

    try {
      const res = await fetch('http://localhost:3000/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();

      if (res.ok) {
        showLoginMessage('Usuario registrado correctamente. Ahora podés iniciar sesión.', true);
        loginForm.reset();
      } else {
        showLoginMessage(data.message || 'Error en registro.', false);
      }
    } catch (error) {
      showLoginMessage('Error de conexión.', false);
      console.error(error);
    }
  });
}
const cards = document.querySelectorAll(".analisis-card");

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("expanded");
  });
});