// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navbar = document.getElementById('navbar');

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
});

// Simple contact form alert
document.getElementById('contactForm').addEventListener('submit', e => {
    e.preventDefault();
    alert('Thank you for contacting FlexFit! We’ll get back to you soon.');
    e.target.reset();
});
