// Theme Management
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.getElementById('theme-icon');
const html = document.documentElement;

// Check for saved theme
if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    html.classList.add('dark');
    themeIcon.classList.replace('ph-moon', 'ph-sun');
} else {
    html.classList.remove('dark');
    themeIcon.classList.replace('ph-sun', 'ph-moon');
}

themeToggle.addEventListener('click', () => {
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        localStorage.theme = 'light';
        themeIcon.classList.replace('ph-sun', 'ph-moon');
    } else {
        html.classList.add('dark');
        localStorage.theme = 'dark';
        themeIcon.classList.replace('ph-moon', 'ph-sun');
    }
});

// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('py-4', 'glass', 'bg-white/80', 'dark:bg-indigo-950/80');
        navbar.classList.remove('py-6');
    } else {
        navbar.classList.remove('py-4', 'glass', 'bg-white/80', 'dark:bg-indigo-950/80');
        navbar.classList.add('py-6');
    }
});

// Reveal on Scroll Animation (Simple Intersection Observer)
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
    });
}, observerOptions);

document.querySelectorAll('section > div').forEach(el => {
    el.classList.add('transition-all', 'duration-1000', 'opacity-0', 'translate-y-10');
    observer.observe(el);
});

// FAQ Accordion
document.querySelectorAll('#faq .glass').forEach(item => {
    item.addEventListener('click', () => {
        const icon = item.querySelector('i');
        const content = item.querySelector('.faq-content'); // We need to add this to HTML
        
        // Toggle icon rotation
        icon.classList.toggle('rotate-45');
        
        // Toggle content visibility (using a class in HTML for the answer)
        const answer = item.querySelector('p');
        if (answer) {
            answer.classList.toggle('hidden');
        }
    });
});

console.log('NovaStream Template Initialized');
