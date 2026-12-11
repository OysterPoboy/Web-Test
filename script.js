// Farley's Glass - site scripts

// Mobile menu toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('site-nav');

toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

// Close the mobile menu after a link is clicked
nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  });
});

// Highlight the nav link for the section on screen
const sections = document.querySelectorAll('main section[id]');
const navLinks = nav.querySelectorAll('a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });

sections.forEach((s) => sectionObserver.observe(s));

// Fade in cards and blocks on scroll
const revealItems = document.querySelectorAll('.card, .partner, .about-card, .info-block, .contact-form');
revealItems.forEach((el) => el.classList.add('reveal'));

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealItems.forEach((el) => revealObserver.observe(el));

// Contact form: open the visitor's email app with the message filled in.
// GitHub Pages cannot run server code, so this uses a mailto link.
document.getElementById('contact-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const subject = `Quote request: ${f.service.value} - ${f.name.value}`;
  const body =
    `Name: ${f.name.value}\n` +
    `Phone: ${f.phone.value}\n` +
    `Email: ${f.email.value}\n` +
    `Service: ${f.service.value}\n\n` +
    `${f.message.value}`;
  window.location.href =
    `mailto:farleysglass@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
