const fadeLeftElements = document.querySelectorAll('.fade-left, .fade-up, .hidden-bottom, .fade-hidden');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active', 'show', 'fade-show');
    }
  });
}, { threshold: 0.2 });

fadeLeftElements.forEach((el) => observer.observe(el));
