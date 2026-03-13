// =====================================================
// CONFIGURAÇÃO — ALTERE AQUI SEU NÚMERO DE WHATSAPP
// =====================================================
// Formato: código do país + DDD + número (sem espaços, traços ou parênteses)
// Exemplo: 5511999999999
const WHATSAPP_NUMBER = '556796387222';
// =====================================================


/**
 * Envia mensagem para o WhatsApp com o nome do produto
 * @param {string} productName - Nome do produto de interesse
 */
function sendWhatsApp(productName) {
  let message;

  if (productName && productName.trim() !== '') {
    message = `Olá! Vim pelo site 😊 Tenho interesse no produto: *${productName}*. Poderia me enviar mais informações?`;
  } else {
    message = `Olá! Vim pelo site 😊 Gostaria de saber mais sobre os produtos da Fábio Acessórios. Podem me ajudar?`;
  }

  const encodedMessage = encodeURIComponent(message);
  const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;

  window.open(whatsappURL, '_blank');
}


// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.getElementById('navbar');

function handleNavbarScroll() {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleNavbarScroll);
handleNavbarScroll(); // run on load


// ===== MOBILE MENU TOGGLE =====
const mobileToggle = document.getElementById('mobileToggle');
const navLinks = document.getElementById('navLinks');

mobileToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Close mobile menu on link click
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});


// ===== SCROLL REVEAL ANIMATION =====
function scrollReveal() {
  const reveals = document.querySelectorAll('.reveal');

  reveals.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;
    const revealPoint = 120;

    if (elementTop < windowHeight - revealPoint) {
      el.classList.add('active');
    }
  });
}

window.addEventListener('scroll', scrollReveal);
window.addEventListener('load', scrollReveal);


// ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');

    if (targetId === '#') return;

    e.preventDefault();

    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      const navbarHeight = navbar.offsetHeight;
      const targetPosition = targetElement.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});


// ===== COUNTER ANIMATION FOR HERO STATS =====
function animateCounters() {
  const counters = document.querySelectorAll('.hero-stat-item h4');

  counters.forEach(counter => {
    const text = counter.textContent;

    // Extract number from text
    const match = text.match(/[\d,.]+/);
    if (!match) return;

    const targetText = text;
    const targetNum = parseFloat(match[0].replace(/[,.]/g, ''));

    // Only animate numbers > 10
    if (targetNum < 10 || counter.dataset.animated) return;

    counter.dataset.animated = 'true';
    const duration = 2000;
    const startTime = performance.now();

    function updateCounter(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easeOut = 1 - Math.pow(1 - progress, 3);
      const currentNum = Math.round(targetNum * easeOut);

      // Format the number back into the original text format
      let formattedNum;
      if (match[0].includes('.')) {
        formattedNum = currentNum.toLocaleString('pt-BR');
      } else if (match[0].includes(',')) {
        formattedNum = currentNum.toLocaleString('pt-BR');
      } else {
        formattedNum = currentNum.toString();
      }

      counter.textContent = targetText.replace(match[0], formattedNum);

      if (progress < 1) {
        requestAnimationFrame(updateCounter);
      }
    }

    requestAnimationFrame(updateCounter);
  });
}

// Trigger counter animation when hero is in view
const heroObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      setTimeout(animateCounters, 500);
      heroObserver.disconnect();
    }
  });
}, { threshold: 0.3 });

const heroSection = document.getElementById('hero');
if (heroSection) {
  heroObserver.observe(heroSection);
}


// ===== PRODUCT CARD TILT EFFECT (subtle) =====
document.querySelectorAll('.product-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / centerY * -3;
    const rotateY = (x - centerX) / centerX * 3;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});


// ===== PRELOAD IMAGES =====
window.addEventListener('load', () => {
  document.body.classList.add('loaded');
});
