document.getElementById('year').textContent = new Date().getFullYear();

const contactForm = document.getElementById('contactForm');
const formAlert = document.getElementById('formAlert');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  if (!contactForm.checkValidity()) {
    contactForm.classList.add('was-validated');
    return;
  }

  formAlert.classList.remove('d-none');
  contactForm.reset();
  contactForm.classList.remove('was-validated');

  setTimeout(() => formAlert.classList.add('d-none'), 4000);
});

// Navbar background on scroll
const nav = document.getElementById('mainNav');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    nav.style.backgroundColor = 'rgba(31, 26, 23, 1)';
  } else {
    nav.style.backgroundColor = 'rgba(31, 26, 23, 0.95)';
  }
});
