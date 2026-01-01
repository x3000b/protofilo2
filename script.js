// Language switching functionality
const langArBtn = document.getElementById('lang-ar');
const langEnBtn = document.getElementById('lang-en');
const html = document.documentElement;

// Initialize language from localStorage or default to Arabic
let currentLang = localStorage.getItem('language') || 'ar';

// Function to switch language
function switchLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    
    // Update HTML attributes
    if (lang === 'ar') {
        html.setAttribute('lang', 'ar');
        html.setAttribute('dir', 'rtl');
    } else {
        html.setAttribute('lang', 'en');
        html.setAttribute('dir', 'ltr');
    }
    
    // Update all elements with data-ar and data-en attributes
    const elements = document.querySelectorAll('[data-ar][data-en]');
    elements.forEach(element => {
        const text = lang === 'ar' ? element.getAttribute('data-ar') : element.getAttribute('data-en');
        element.textContent = text;
    });
    
    // Update active button state
    if (lang === 'ar') {
        langArBtn.classList.add('active');
        langEnBtn.classList.remove('active');
    } else {
        langEnBtn.classList.add('active');
        langArBtn.classList.remove('active');
    }
}

// Event listeners for language buttons
langArBtn.addEventListener('click', () => switchLanguage('ar'));
langEnBtn.addEventListener('click', () => switchLanguage('en'));

// Initialize language on page load
switchLanguage(currentLang);

// Handle profile image loading error
const profileImg = document.getElementById('profile-img');
if (profileImg) {
    profileImg.addEventListener('error', function() {
        // If image fails to load, hide it or show a placeholder
        this.style.display = 'none';
        // Or you can set a placeholder: this.src = 'data:image/svg+xml;base64,...';
    });
}

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections and experience items
document.addEventListener('DOMContentLoaded', () => {
    const sections = document.querySelectorAll('section');
    const experienceItems = document.querySelectorAll('.experience-item');
    const skillCategories = document.querySelectorAll('.skill-category');
    
    sections.forEach(section => {
        observer.observe(section);
    });
    
    experienceItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        observer.observe(item);
    });
    
    skillCategories.forEach((category, index) => {
        category.style.opacity = '0';
        category.style.transform = 'translateY(20px)';
        category.style.transition = `all 0.6s ease ${index * 0.15}s`;
        observer.observe(category);
    });
});

// Add smooth scroll behavior
document.documentElement.style.scrollBehavior = 'smooth';

