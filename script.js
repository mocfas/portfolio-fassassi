/* ============================================================
   SCRIPT.JS — Portfolio Akambi Moctar FASSASSI
   Aucune dépendance externe. Tout en JS vanilla.
   ============================================================ */

'use strict';

/* ============================================================
   ÉTOILES — Fond étoilé dans le hero
   ============================================================ */
(function generateStars() {
  const container = document.getElementById('hero-stars');
  if (!container) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const count = 130;
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < count; i++) {
    const star = document.createElement('span');

    /* Taille : 80 % à 1 px, 15 % à 1.5 px, 5 % à 2 px */
    const r = Math.random();
    const size = r < 0.80 ? 1 : r < 0.95 ? 1.5 : 2;

    /* Opacité aléatoire entre 0.15 et 0.75 */
    const op = (0.15 + Math.random() * 0.60).toFixed(2);

    /* ~55 % des étoiles scintillent */
    const twinkle = !reducedMotion && Math.random() < 0.55;
    const duration = (2.5 + Math.random() * 4).toFixed(1);
    const delay    = -(Math.random() * 5).toFixed(2);

    star.className = 'star';
    star.style.cssText = [
      `left:${(Math.random() * 100).toFixed(2)}%`,
      `top:${(Math.random() * 100).toFixed(2)}%`,
      `width:${size}px`,
      `height:${size}px`,
      `--op:${op}`,
      `opacity:${op}`,
      twinkle
        ? `animation:twinkle ${duration}s ease-in-out ${delay}s infinite`
        : ''
    ].join(';');

    fragment.appendChild(star);
  }

  container.appendChild(fragment);
})();

/* ============================================================
   NAVIGATION — Effet fond au scroll
   ============================================================ */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
}, { passive: true });


/* ============================================================
   NAVIGATION — Menu burger mobile
   ============================================================ */
const burger    = document.getElementById('nav-burger');
const navLinks  = document.getElementById('nav-links');

burger.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  burger.classList.toggle('open', isOpen);
  burger.setAttribute('aria-expanded', isOpen);
});

/* Fermer le menu en cliquant sur un lien (sauf le toggle dropdown) */
navLinks.querySelectorAll('.nav-link:not(.nav-dropdown-toggle)').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

/* Fermer le menu burger en cliquant en dehors */
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target) && navLinks.classList.contains('open')) {
    navLinks.classList.remove('open');
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }
});


/* ============================================================
   NAVIGATION — Dropdown Expertises
   ============================================================ */
const dropdowns = document.querySelectorAll('.nav-dropdown');

dropdowns.forEach(dd => {
  const toggle = dd.querySelector('.nav-dropdown-toggle');

  /* Toggle au clic (mobile + accessibilité) */
  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dd.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);
  });
});

/* Fermer les dropdowns en cliquant en dehors */
document.addEventListener('click', (e) => {
  if (!e.target.closest('.nav-dropdown')) {
    dropdowns.forEach(dd => {
      dd.classList.remove('open');
      dd.querySelector('.nav-dropdown-toggle').setAttribute('aria-expanded', 'false');
    });
  }
});


/* ============================================================
   NAVIGATION — Lien actif selon la section visible
   ============================================================ */
const allSections  = document.querySelectorAll('section[id]');
const allNavLinks  = document.querySelectorAll('.nav-link');

const activeObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      allNavLinks.forEach(link => {
        link.classList.toggle('active', link.dataset.section === entry.target.id);
      });
      /* Mettre en évidence le toggle "Expertises" si une sous-section est active */
      dropdowns.forEach(dd => {
        const hasActive = [...dd.querySelectorAll('[data-section]')].some(
          l => l.dataset.section === entry.target.id
        );
        dd.querySelector('.nav-dropdown-toggle').classList.toggle('active', hasActive);
      });
    }
  });
}, {
  /* La section est considérée active quand elle occupe la zone centrale */
  rootMargin: '-40% 0px -55% 0px',
  threshold: 0
});

allSections.forEach(s => activeObserver.observe(s));


/* ============================================================
   EFFET TYPEWRITER — Nom complet
   ============================================================ */
const typeEl   = document.getElementById('typewriter-target');
const fullName = 'Akambi Moctar FASSASSI';
let charIndex  = 0;

/* Créer le curseur clignotant */
const cursor = document.createElement('span');
cursor.className = 'cursor';
cursor.setAttribute('aria-hidden', 'true');

function typeNextChar() {
  if (charIndex < fullName.length) {
    typeEl.textContent = fullName.slice(0, charIndex + 1);
    typeEl.appendChild(cursor);
    charIndex++;
    /* Vitesse légèrement variable pour un rendu naturel */
    const delay = charIndex < 7 ? 95 : (charIndex % 3 === 0 ? 85 : 65);
    setTimeout(typeNextChar, delay);
  } else {
    /* Laisser le curseur visible puis déclencher la cascade */
    setTimeout(() => {
      cursor.style.display = 'none';
      startHeroCascade();
    }, 900);
  }
}

/* Lancer le typewriter après un court délai initial */
if (typeEl) setTimeout(typeNextChar, 500);


/* ============================================================
   HERO — Révélation en cascade après le typewriter
   ============================================================ */
function startHeroCascade() {
  const items = document.querySelectorAll('.reveal-item');

  items.forEach(item => {
    const delay = parseInt(item.dataset.delay || '0', 10) * 140;

    setTimeout(() => {
      item.classList.add('visible');

      /* Stagger interne des skill-badges */
      const badges = item.querySelectorAll('.skill-badge');
      if (badges.length) {
        badges.forEach((badge, i) => {
          setTimeout(() => badge.classList.add('badge-visible'), i * 70);
        });
      }
    }, delay);
  });
}


/* ============================================================
   SCROLL REVEAL — IntersectionObserver général
   ============================================================ */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -55px 0px'
});

document.querySelectorAll('[data-reveal]').forEach(el => revealObserver.observe(el));

/* Pages projet — scroll reveal automatique sans attribut HTML */
document.querySelectorAll('.project-block, .project-pagination').forEach(el => revealObserver.observe(el));


/* ============================================================
   TIMELINE — Stagger au scroll
   ============================================================ */
const timelineItems = document.querySelectorAll('.timeline-item[data-reveal]');

const timelineObserver = new IntersectionObserver((entries) => {
  /* Trier les entrées par position verticale pour le stagger */
  const visible = entries
    .filter(e => e.isIntersecting)
    .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

  visible.forEach((entry, i) => {
    setTimeout(() => {
      entry.target.classList.add('is-visible');
      timelineObserver.unobserve(entry.target);
    }, i * 110);
  });
}, {
  threshold: 0.2,
  rootMargin: '0px 0px -30px 0px'
});

timelineItems.forEach(item => timelineObserver.observe(item));


/* ============================================================
   FORMULAIRE DE CONTACT — Ouverture mailto
   ============================================================ */
const contactForm = document.getElementById('contact-form');
const feedback    = document.getElementById('form-feedback');

if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name    = document.getElementById('form-name').value.trim();
    const email   = document.getElementById('form-email').value.trim();
    const message = document.getElementById('form-message').value.trim();

    /* Validation basique */
    if (!name || !email || !message) {
      feedback.textContent = 'Veuillez remplir tous les champs.';
      feedback.className = 'form-hint error';
      return;
    }

    /* Construire le lien mailto avec le contenu pré-rempli */
    const subject = encodeURIComponent(`Contact Portfolio — ${name}`);
    const body    = encodeURIComponent(
      `Nom : ${name}\nEmail : ${email}\n\n${message}`
    );

    window.location.href = `mailto:mocfas0@gmail.com?subject=${subject}&body=${body}`;

    feedback.textContent = 'Votre client mail va s\'ouvrir…';
    feedback.className = 'form-hint success';

    /* Réinitialiser le formulaire */
    setTimeout(() => {
      contactForm.reset();
      feedback.textContent = '';
      feedback.className = 'form-hint';
    }, 4000);
  });
}


/* ============================================================
   SMOOTH SCROLL — Fallback pour navigateurs anciens
   Nativement géré par CSS scroll-behavior: smooth
   ============================================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});
