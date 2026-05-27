// ===== ESTADO GLOBAL =====
let currentScreen = 1;

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', () => {
  createParticles();
  startFloatingHearts();
  setupEnvelope();
});

// ===== PARTÍCULAS DE FUNDO =====
function createParticles() {
  const container = document.getElementById('particles');
  const colors = ['#f48fb1', '#f06292', '#e91e8c', '#fce4ec', '#ff80ab'];

  for (let i = 0; i < 28; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const size = Math.random() * 10 + 4;
    p.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${Math.random() * 100}%;
      background: ${colors[Math.floor(Math.random() * colors.length)]};
      animation-duration: ${Math.random() * 12 + 8}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }
}

// ===== CORAÇÕES FLUTUANTES =====
function startFloatingHearts() {
  const container = document.getElementById('hearts-container');
  const heartEmojis = ['💕', '💗', '💖', '💓', '🌸', '✨', '💝'];

  setInterval(() => {
    const h = document.createElement('div');
    h.className = 'floating-heart';
    h.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
    h.style.cssText = `
      left: ${Math.random() * 100}%;
      font-size: ${Math.random() * 1.2 + 0.8}rem;
      animation-duration: ${Math.random() * 6 + 5}s;
      animation-delay: 0s;
    `;
    container.appendChild(h);

    setTimeout(() => h.remove(), 12000);
  }, 900);
}

// ===== ENVELOPE =====
function setupEnvelope() {
  const envelope = document.getElementById('envelope');
  const wrapper = document.querySelector('.envelope-wrapper');

  wrapper.addEventListener('click', () => {
    envelope.classList.add('open');
    wrapper.style.pointerEvents = 'none';

    setTimeout(() => {
      goToScreen(2);
    }, 700);
  });
}

// ===== NAVEGAÇÃO ENTRE TELAS =====
function goToScreen(num) {
  const current = document.getElementById(`screen-${currentScreen}`);
  const next    = document.getElementById(`screen-${num}`);

  if (!next) return;

  // sai da tela atual
  current.classList.add('exit');
  current.classList.remove('active');

  setTimeout(() => {
    current.classList.remove('exit');
  }, 800);

  // entra na nova tela
  setTimeout(() => {
    next.classList.add('active');
    currentScreen = num;

    // animações especiais por tela
    if (num === 4) animateTraits();
    if (num === 6) startCelebration();
  }, 400);
}

// ===== ANIMAÇÃO DOS TRAÇOS (TELA 4) =====
function animateTraits() {
  const items = document.querySelectorAll('.trait-item');
  items.forEach((item, i) => {
    item.style.opacity = '0';
    item.style.transform = 'scale(0.7)';
    setTimeout(() => {
      item.style.transition = 'all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)';
      item.style.opacity = '1';
      item.style.transform = 'scale(1)';
    }, i * 120);
  });
}

// ===== BOTÃO "NÃO" QUE FOGE =====
function runAway(btn) {
  const maxX = window.innerWidth  - 120;
  const maxY = window.innerHeight - 60;

  const newX = Math.random() * maxX;
  const newY = Math.random() * maxY;

  btn.style.position = 'fixed';
  btn.style.left     = newX + 'px';
  btn.style.top      = newY + 'px';
  btn.style.transition = 'left 0.25s ease, top 0.25s ease';
}

// ===== RESPOSTA SIM =====
function sayYes() {
  goToScreen(6);
}

// ===== CELEBRAÇÃO (TELA 6) =====
function startCelebration() {
  // confetti
  launchConfetti();

  // spawn extra hearts rápido
  const container = document.getElementById('hearts-container');
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className = 'floating-heart';
      h.textContent = ['💕', '💗', '💖', '💓', '🌸', '✨', '💝', '🎉'][Math.floor(Math.random() * 8)];
      h.style.cssText = `
        left: ${Math.random() * 100}%;
        font-size: ${Math.random() * 2 + 1.2}rem;
        animation-duration: ${Math.random() * 4 + 3}s;
        animation-delay: 0s;
      `;
      container.appendChild(h);
      setTimeout(() => h.remove(), 8000);
    }, i * 150);
  }
}

function launchConfetti() {
  const colors = [
    '#e91e8c', '#f48fb1', '#fce4ec',
    '#fff', '#ff80ab', '#f9a825', '#c2185b'
  ];

  function burst() {
    for (let i = 0; i < 12; i++) {
      const c = document.createElement('div');
      c.className = 'confetti-piece';
      const size = Math.random() * 10 + 6;
      c.style.cssText = `
        width:  ${size}px;
        height: ${size * (Math.random() > 0.5 ? 1 : 2.5)}px;
        left:   ${Math.random() * 100}%;
        background: ${colors[Math.floor(Math.random() * colors.length)]};
        animation-duration: ${Math.random() * 2.5 + 2}s;
        animation-delay: ${Math.random() * 0.6}s;
        border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      `;
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4000);
    }
  }

  // várias rajadas
  burst();
  setTimeout(burst, 400);
  setTimeout(burst, 800);
  setTimeout(burst, 1400);
  setTimeout(burst, 2200);

  // repete de 5 em 5 segundos
  setInterval(burst, 5000);
}