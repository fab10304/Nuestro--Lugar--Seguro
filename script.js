const config = {
  names: {
    him: "Fabián",
    her: "Paula",
    nickname: "Cosa"
  },
  passwords: ["tangamandapio", "27/07/2025", "27072025", "27-07-2025"],
  welcomeText: "Llevaba tiempo queriendo tener este detalle contigo. No es sencillo plasmar de esta forma todo lo que siento y todo lo que quisiera decir, pero aquí está, después de tanta espera. Antes de continuar, quiero que tengas muy presente que te amo mucho y que quiero cumplir muchos meses más a tu lado. Gracias por ser mi apoyo incondicional, gracias por estar a mi lado sin importar lo que suceda.",
};

const loveCards = [
  {
    title: "Tu forma de ser",
    text: "Amo tu forma de ser, es algo maravilloso que me hace sentir que contigo puedo estar tranquilo y ser yo."
  },
  {
    title: "Tu corazón noble",
    text: "Amo el corazón tan tierno y noble que tienes. Esa forma tuya de sentir y de cuidar lo que amas es una de las cosas que más admiro de ti."
  },
  {
    title: "Tus ojos hermosos",
    text: "Amo tus ojos porque con una sola mirada tienen la capacidad de hacerse eternos en mi memoria. A veces mirarte es suficiente para que el mundo se detenga"
  },
  {
    title: "Verte feliz",
    text: "Amo verte feliz porque tu alegría cambia el ambiente. Tu sonrisa siempre suma."
  },
  {
    title: "Tu sonrisa",
    text: "Amo tu sonrisa porque hace que muchos momentos sencillos se queden en mi memoria."
  },
  {
    title: "La manera en que me tratas",
    text: "Amo la manera en que me tratas, porque me haces sentir querido, acompañado y valorado."
  },
  {
    title: "Tu inteligencia",
    text: "Amo tus capacidades intelectuales. Me gusta saber que estoy con alguien que piensa, aprende, crea y tiene tanto por dentro."
  },
  {
    title: "Tu lado artístico",
    text: "Amo tus capacidades artísticas, esa sensibilidad que tienes para ver y crear cosas que otras personas tal vez no notarían."
  },
  {
    title: "Nuestra confianza",
    text: "Amo la confianza que existe entre nosotros. Incluso antes de ser novios había algo bonito que nos acercaba."
  },
  {
    title: "Lo simple contigo",
    text: "Amo que contigo puedo jugar, cocinar, hablar chismesito, ver comediantes y disfrutar cosas simples sin forzarlas."
  }
];

const letters = [
  {
    title: "Cuando me extrañes",
    label: "Abrir cuando me extrañes",
    text: `Amor, si estás leyendo esto porque me extrañas, quiero que recuerdes que también hay momentos en los que yo quisiera tenerte cerca, molestarte, abrazarte o simplemente estar contigo sin hacer nada.

Extrañarte no es bonito, pero sí me recuerda algo: que tu presencia se volvió importante para mí. Que contigo los días tienen otra forma. Que hay partes de mi vida que se sienten mejor cuando estás tú.

Mientras volvemos a vernos, guarda esto: te pienso, te quiero cerca y te amo mucho.`
  },
  {
    title: "Cuando estés triste",
    label: "Abrir cuando estés triste",
    text: `Mi Cosa, sé que a veces hay días que pesan más de lo normal. Días en los que cuesta sonreír, hablar o explicar lo que se siente.

No quiero que sientas que tienes que poder con todo sola. Yo estoy contigo. Tal vez no siempre tenga la frase perfecta, pero sí tengo ganas de cuidarte, escucharte y recordarte lo valiosa que eres.

Tu corazón es muy bonito. No dejes que un día difícil te haga olvidar todo lo que eres.`
  },
  {
    title: "Cuando dudes de ti",
    label: "Abrir cuando dudes de ti",
    text: `Paula, hay algo que quiero que recuerdes: yo admiro muchísimo tus capacidades. Tu inteligencia, tu forma de pensar, tu lado artístico y esa sensibilidad que tienes para ver el mundo.

Si algún día dudas de ti, vuelve a leer esto: yo sí veo todo lo que vales. Veo tu esfuerzo, tu corazón y tu forma tan especial de ser.

No eres poca cosa. Eres mi Cosa, y eres increíble.`
  },
  {
    title: "Cuando quieras sonreír",
    label: "Abrir cuando quieras sonreír",
    text: `¿Estás bien?

Sí, esa frase tenía que estar aquí. Porque hay cosas que solo nosotros entendemos, y eso las hace más especiales.

Me gusta que tengamos nuestros propios códigos, nuestras palabras raras, nuestros chistes y nuestras formas de hacernos reír. Me gusta que exista un Tangamandapio en nuestra historia. Me gusta que lo nuestro tenga detalles que nadie más puede explicar.`
  },
  {
    title: "Cuando recuerdes el 27 de julio",
    label: "Abrir el 27 de julio",
    text: `El 27 de julio de 2025 no fue un día cualquiera para mí.

Ese día te pedí que fueras mi novia y, desde entonces, esa fecha tiene un lugar especial en mi vida. No porque todo haya sido perfecto desde ahí, sino porque fue el inicio de algo que quiero seguir cuidando.

Gracias por decir que sí. Gracias por quedarte. Gracias por permitirme construir contigo.`
  },
  {
    title: "Cuando tengamos un día difícil",
    label: "Abrir en un día difícil",
    text: `Amor, si algún día discutimos o nos cuesta entendernos, quiero que recuerdes algo: yo no quiero estar contigo solo en los días bonitos.

También quiero aprender a estar contigo cuando toca respirar, hablar mejor, escucharnos y corregir. Ya hemos aprendido de nuestra mala comunicación y de momentos en los que no supimos entendernos bien.

Lo importante es que no dejemos de cuidarnos. Lo nuestro merece paciencia, amor y ganas.`
  }
];

const quiz = [
  {
    question: "¿Cuál es nuestra palabra secreta?",
    options: ["Piedecuesta", "Tangamandapio", "Guitar Flash", "Shaolin"],
    answer: "Tangamandapio"
  },
  {
    question: "¿Qué frase solo nosotros entendemos?",
    options: ["¿Estás bien?", "Te llamo luego", "Qué hubo", "Hasta mañana"],
    answer: "¿Estás bien?"
  },
  {
    question: "¿Qué día empezó oficialmente nuestra historia como novios?",
    options: ["27 de julio", "14 de febrero", "31 de diciembre", "1 de enero"],
    answer: "27 de julio"
  },
  {
    question: "¿Qué juego compartimos juntos?",
    options: ["Minecraft", "Guitar Flash", "Mario Kart", "FIFA"],
    answer: "Guitar Flash"
  },
  {
    question: "¿Dónde ha pasado parte de nuestra historia?",
    options: ["Piedecuesta", "Tangamandapio", "Bucaramanga solo", "Un aeropuerto"],
    answer: "Piedecuesta"
  }
];

const app = document.getElementById('app');
const lockScreen = document.getElementById('lockScreen');
const siteContent = document.getElementById('siteContent');
const passwordForm = document.getElementById('passwordForm');
const passwordInput = document.getElementById('passwordInput');
const passwordError = document.getElementById('passwordError');
const toast = document.getElementById('toast');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalText = document.getElementById('modalText');
const closeModal = document.getElementById('closeModal');
const musicButton = document.getElementById('musicButton');
const musicStatus = document.getElementById('musicStatus');
const bgMusic = document.getElementById('bgMusic');

const relationshipStart = new Date('2025-07-27T14:00:00-05:00');

function normalize(value) {
  return value.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

passwordForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const typed = normalize(passwordInput.value);
  const valid = config.passwords.map(normalize).includes(typed);
  if (valid) unlockSite();
  else {
    passwordError.textContent = "Mmm... esa no es. Inténtalo de nuevo.";
    passwordInput.value = "";
    passwordInput.focus();
    shake(passwordForm);
  }
});

function unlockSite() {
  app.classList.remove('locked');
  lockScreen.style.display = 'none';
  siteContent.setAttribute('aria-hidden', 'false');
  showToast(`Sabía que eras tú, ${config.names.nickname}. Bienvenida a nuestro lugar secreto.`);
  typeText(document.getElementById('typewriter'), config.welcomeText, 24);
  revealVisible();
}

function shake(element) {
  element.animate([
    { transform: 'translateX(0)' },
    { transform: 'translateX(-8px)' },
    { transform: 'translateX(8px)' },
    { transform: 'translateX(0)' }
  ], { duration: 260 });
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 3600);
}

function typeText(element, text, speed = 18) {
  element.textContent = '';
  let i = 0;
  const interval = setInterval(() => {
    element.textContent += text.charAt(i);
    i++;
    if (i >= text.length) clearInterval(interval);
  }, speed);
}

function createLoveCards() {
  const container = document.getElementById('loveCards');
  loveCards.forEach((card) => {
    const button = document.createElement('button');
    button.className = 'love-card';
    button.innerHTML = `
      <div class="front">
        <span class="heart">♥</span>
        <p>${card.title}</p>
      </div>
      <p class="hidden-message">${card.text}</p>
    `;
    button.addEventListener('click', () => {
      button.classList.toggle('open');
      if (button.classList.contains('open')) showHearts(5);
    });
    container.appendChild(button);
  });
}

function createLetters() {
  const container = document.getElementById('letterButtons');
  letters.forEach((letter, index) => {
    const button = document.createElement('button');
    button.className = 'letter-button';
    button.innerHTML = `<span>Carta ${String(index + 1).padStart(2, '0')}</span>${letter.label}`;
    button.addEventListener('click', () => openModal(letter.title, letter.text));
    container.appendChild(button);
  });
}

function openModal(title, text) {
  modalTitle.textContent = title;
  modalText.textContent = text;
  modal.classList.add('show');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModalFn() {
  modal.classList.remove('show');
  modal.setAttribute('aria-hidden', 'true');
}
closeModal.addEventListener('click', closeModalFn);
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModalFn();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') closeModalFn();
});

let quizIndex = 0;
let score = 0;
let selectedAnswer = null;
const quizContent = document.getElementById('quizContent');
const nextQuestion = document.getElementById('nextQuestion');

function renderQuiz() {
  selectedAnswer = null;
  const current = quiz[quizIndex];
  if (!current) {
    quizContent.innerHTML = `
      <h3>Resultado: ${score}/${quiz.length}</h3>
      <p>Resultado oficial: esta historia sí tiene buena memoria.</p>
      <p>Gracias por hacer parte de tantos detalles que solo nosotros entendemos.</p>
    `;
    nextQuestion.textContent = 'Volver a jugar';
    return;
  }
  quizContent.innerHTML = `
    <h3>${current.question}</h3>
    <div class="quiz-options">
      ${current.options.map(option => `<button class="quiz-option" data-option="${option}">${option}</button>`).join('')}
    </div>
  `;
  nextQuestion.textContent = quizIndex === quiz.length - 1 ? 'Ver resultado' : 'Responder';
  document.querySelectorAll('.quiz-option').forEach(button => {
    button.addEventListener('click', () => {
      document.querySelectorAll('.quiz-option').forEach(btn => btn.classList.remove('selected'));
      button.classList.add('selected');
      selectedAnswer = button.dataset.option;
    });
  });
}

nextQuestion.addEventListener('click', () => {
  if (quizIndex >= quiz.length) {
    quizIndex = 0;
    score = 0;
    renderQuiz();
    return;
  }
  if (!selectedAnswer) {
    showToast('Elige una respuesta para continuar.');
    return;
  }
  if (selectedAnswer === quiz[quizIndex].answer) {
    score++;
    showToast('Correcto.');
    showHearts(6);
  } else {
    showToast(`Casi. La respuesta era: ${quiz[quizIndex].answer}`);
  }
  quizIndex++;
  renderQuiz();
});

function showHearts(amount = 10) {
  for (let i = 0; i < amount; i++) {
    const heart = document.createElement('div');
    heart.className = 'floating-heart';
    heart.textContent = ['♥', '♡', '✦'][Math.floor(Math.random() * 3)];
    heart.style.left = `${Math.random() * 100}vw`;
    heart.style.bottom = `${Math.random() * 20 + 10}px`;
    heart.style.color = Math.random() > .5 ? '#d7b56d' : '#d96b93';
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2100);
  }
}

function confetti() {
  const colors = ['#d7b56d', '#d96b93', '#fff8f1', '#8d3150'];
  for (let i = 0; i < 70; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * .9}s`;
    piece.style.transform = `rotate(${Math.random() * 180}deg)`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3800);
  }
}

document.getElementById('confettiButton').addEventListener('click', () => {
  confetti();
  showToast('Este momento queda guardado en nuestro lugar secreto.');
});

document.getElementById('secretButton').addEventListener('click', () => {
  showHearts(14);
  showToast('Detalle escondido: esto también era parte de la sorpresa.');
});

document.querySelectorAll('.secret-memory').forEach(card => {
  card.addEventListener('click', () => {
    openModal('Nuestro código secreto', `${card.dataset.secret}\n\nHay cosas que nadie más necesita entender para que sean importantes. Esta es una de ellas.`);
  });
});

const menuButton = document.getElementById('menuButton');
const navLinks = document.getElementById('navLinks');
menuButton.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => navLinks.classList.remove('open')));

function updateCounter() {
  const now = new Date();
  let diff = Math.max(0, now - relationshipStart);

  const days = Math.floor(diff / 86400000);
  diff %= 86400000;
  const hours = Math.floor(diff / 3600000);
  diff %= 3600000;
  const minutes = Math.floor(diff / 60000);
  diff %= 60000;
  const seconds = Math.floor(diff / 1000);

  document.getElementById('daysTogether').textContent = days.toLocaleString('es-CO');
  document.getElementById('hoursTogether').textContent = String(hours).padStart(2, '0');
  document.getElementById('minutesTogether').textContent = String(minutes).padStart(2, '0');
  document.getElementById('secondsTogether').textContent = String(seconds).padStart(2, '0');
}

function setMusicState(state) {
  if (state === 'playing') {
    musicButton.textContent = 'Pausar The Reason';
    musicStatus.textContent = 'The Reason está sonando en volumen bajo.';
  } else if (state === 'ended') {
    musicButton.textContent = 'Reproducir The Reason';
    musicStatus.textContent = 'La canción terminó.';
  } else {
    musicButton.textContent = 'Reproducir The Reason';
    musicStatus.textContent = '';
  }
}

if (bgMusic && musicButton) {
  bgMusic.volume = 0.22;
  bgMusic.addEventListener('ended', () => {
    bgMusic.pause();
    bgMusic.currentTime = 0;
    setMusicState('ended');
  });

  bgMusic.addEventListener('error', () => {
    musicStatus.textContent = 'Para activar esta opción, agrega el archivo assets/audio/the-reason.mp3.';
    musicButton.textContent = 'Audio pendiente';
  });

  musicButton.addEventListener('click', async () => {
    try {
      if (bgMusic.paused) {
        bgMusic.volume = 0.22;
        await bgMusic.play();
        setMusicState('playing');
      } else {
        bgMusic.pause();
        setMusicState('paused');
      }
    } catch (error) {
      musicStatus.textContent = 'Para activar esta opción, agrega el archivo assets/audio/the-reason.mp3.';
      musicButton.textContent = 'Audio pendiente';
    }
  });
}

function revealVisible() {
  document.querySelectorAll('.reveal').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) el.classList.add('visible');
  });
}
window.addEventListener('scroll', revealVisible);
window.addEventListener('load', revealVisible);

createLoveCards();
createLetters();
renderQuiz();
updateCounter();
setInterval(updateCounter, 1000);
setInterval(() => {
  if (!app.classList.contains('locked')) showHearts(1);
}, 4200);
