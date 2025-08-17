document.querySelector('.hamburger').addEventListener('click', function() {
    document.querySelector('.nav-links').classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.remove('active');
    });
});

// Change navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(29, 53, 87, 0.95)';
        navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
    } else {
        navbar.style.background = 'var(--dark)';
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    }
});
  // Intersection Observer for scroll animation
document.addEventListener('DOMContentLoaded', function() {
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const dishCards = entry.target.querySelectorAll('.dish-card');
            dishCards.forEach(card => {
                card.style.animationPlayState = 'running';
            });
        }
    });
}, { threshold: 0.1 });

const dishesSection = document.querySelector('.featured-dishes');
observer.observe(dishesSection);
});
// Dynamic Current Day Highlighting
document.addEventListener('DOMContentLoaded', function() {
const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const today = new Date().getDay();

// Update "Today" card with actual day name
const todayElement = document.querySelector('.day-card.current .day');
if (todayElement) {
    todayElement.textContent = days[today];
}

// Close status if outside hours (example logic)
const currentHour = new Date().getHours();
const isOpen = currentHour >= 11 && currentHour < 22; // Example: 11AM-10PM
const statusElement = document.querySelector('.status');

if (statusElement) {
    if (!isOpen) {
        statusElement.textContent = '● Closed Now';
        statusElement.classList.remove('open');
        statusElement.classList.add('closed');
    }
}
});
// Add ripple effect on click
document.querySelector('.reservation-btn').addEventListener('click', function(e) {
e.preventDefault();

// Create ripple
const ripple = document.createElement('span');
ripple.classList.add('btn-pulse');
ripple.style.animation = 'ripple 0.6s linear';
this.appendChild(ripple);

// Remove ripple after animation
setTimeout(() => {
    ripple.remove();
}, 600);

// Navigate after slight delay
setTimeout(() => {
    window.location.href = this.getAttribute('href');
}, 300);
});
