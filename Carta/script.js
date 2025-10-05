const envelope = document.getElementById('envelope');
const card = document.getElementById('card');
const musica = document.getElementById('musica');
const pop = document.getElementById('pop');
const body = document.body;

let cartaAberta = false;

// Ação: abrir o envelope
envelope.addEventListener('click', () => {
  envelope.classList.add('open');
  pop.currentTime = 0;
  pop.play(); // som do "pop"

  setTimeout(() => {
    envelope.style.display = 'none';
    card.classList.add('visible');
    cartaAberta = true;
    iniciarMusica();
  }, 800);
});

// Música suave inicia ao abrir a carta
function iniciarMusica() {
  musica.volume = 0;
  musica.play().then(() => {
    // fade-in do volume
    let v = 0;
    const fade = setInterval(() => {
      if (v < 0.4) {
        v += 0.02;
        musica.volume = v;
      } else {
        clearInterval(fade);
      }
    }, 150);
  }).catch(err => {
    console.warn('Usuário precisa interagir para liberar o som:', err);
  });
}

// Corações flutuantes após abrir a carta
body.addEventListener('click', (e) => {
  if (!cartaAberta) return;
  criarCoracao(e.clientX, e.clientY);
});

function criarCoracao(x, y) {
  const heart = document.createElement('div');
  heart.className = 'heart';
  heart.textContent = Math.random() > 0.5 ? '❤️' : '♡';
  heart.style.left = `${x}px`;
  heart.style.top = `${y}px`;
  document.body.appendChild(heart);

  // força reflow e anima
  requestAnimationFrame(() => {
    heart.style.transform = `translateY(-120px) scale(1.3)`;
    heart.style.opacity = '0';
  });

  setTimeout(() => heart.remove(), 1200);
}
