const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('[data-nav]');

navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

const quotes = [
  '“Pain made the blueprint. Purpose made the movement.”',
  '“Built for the ones who choose growth over comfort.”',
  '“Keep the faith. Keep the work. Keep going.”'
];

const quoteCard = document.querySelector('[data-quote]');
let currentQuote = 0;

setInterval(() => {
  currentQuote = (currentQuote + 1) % quotes.length;
  quoteCard.classList.remove('visible');
  quoteCard.style.opacity = 0;
  setTimeout(() => {
    quoteCard.querySelector('p').textContent = quotes[currentQuote];
    quoteCard.style.opacity = 1;
  }, 400);
}, 5000);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.2 }
);

document.querySelectorAll('.section, .product-card, .story-card, .about-card').forEach((el) => {
  el.classList.add('fade-in');
  observer.observe(el);
});
