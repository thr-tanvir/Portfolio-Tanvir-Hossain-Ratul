// Navbar toggle functionality
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const overlay = document.getElementById('overlay');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  menuToggle.classList.toggle('active');
  overlay.classList.toggle('active');
});

overlay.addEventListener('click', () => {
  navLinks.classList.remove('active');
  menuToggle.classList.remove('active');
  overlay.classList.remove('active');
});


// ===== Scroll-based Animation for "About Me" Section =====
window.addEventListener('scroll', function () {
    const aboutSection = document.querySelector('.about-section');
    if (!aboutSection) return;

    const sectionPosition = aboutSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.5;

    if (sectionPosition < screenPosition) {
        aboutSection.classList.add('scroll-in');
    } else {
        aboutSection.classList.remove('scroll-in');
    }
});

// ===== Paragraph Slide-In Effect with Intersection Observer =====
const paragraphs = document.querySelectorAll('.about-content p');
if ('IntersectionObserver' in window) {
    const paragraphObserverOptions = { threshold: 0.2 };
    const paragraphObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('slide-in-visible');
            } else {
                entry.target.classList.remove('slide-in-visible');
            }
        });
    }, paragraphObserverOptions);

    paragraphs.forEach((paragraph, index) => {
        paragraph.classList.add(index % 2 === 0 ? 'slide-in-left' : 'slide-in-right');
        paragraphObserver.observe(paragraph);
    });
} else {
    console.warn("IntersectionObserver is not supported by this browser.");
}

// ===== #home Section Animations =====
const homeElements = {
    welcomeText: document.querySelector(".welcome-text"),
    helloText: document.querySelector(".hello-text"),
    viewWorkButton: document.querySelector(".view-work-button"),
    socialIcons: document.querySelector(".social-icons"),
    toolIcons: document.querySelector(".tool-icons"),
    profilePic: document.querySelector(".profile-pic")
};

function animateHomeIn() {
    homeElements.welcomeText?.classList.add("animate-in-left");
    homeElements.profilePic?.classList.add("animate-in-right");
    setTimeout(() => homeElements.helloText?.classList.add("animate-in-left"), 200);
    setTimeout(() => homeElements.viewWorkButton?.classList.add("animate-in-left"), 400);
    setTimeout(() => homeElements.socialIcons?.classList.add("animate-in-left"), 600);
    setTimeout(() => homeElements.toolIcons?.classList.add("animate-in-left"), 800);
}

function animateHomeOut() {
    homeElements.welcomeText?.classList.remove("animate-in-left");
    homeElements.helloText?.classList.remove("animate-in-left");
    homeElements.viewWorkButton?.classList.remove("animate-in-left");
    homeElements.socialIcons?.classList.remove("animate-in-left");
    homeElements.toolIcons?.classList.remove("animate-in-left");
    homeElements.profilePic?.classList.remove("animate-in-right");
}

const homeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateHomeIn();
        } else {
            animateHomeOut();
        }
    });
}, { threshold: 0.5 });

const homeSection = document.querySelector("#home");
if (homeSection) homeObserver.observe(homeSection);

// ===== FAQ Toggle =====
document.addEventListener('DOMContentLoaded', function () {
    const questions = document.querySelectorAll('.faq-question');
    
    questions.forEach(question => {
        question.addEventListener('click', function () {
            const isActive = this.classList.contains('active');

            questions.forEach(q => {
                q.classList.remove('active');
                const answer = q.nextElementSibling;
                if (answer) answer.classList.remove('visible');
            });

            if (!isActive) {
                this.classList.add('active');
                const answer = this.nextElementSibling;
                if (answer) answer.classList.add('visible');
            }
        });
    });
});

// ===== "Read More" Toggle for Services =====
document.querySelectorAll('.read-more').forEach(function(button) {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const serviceCard = button.closest('.service-card');
        const serviceDetail = serviceCard.querySelector('.service-detail');

        document.querySelectorAll('.service-detail').forEach(function(detail) {
            if (detail !== serviceDetail) {
                detail.style.display = 'none';
                detail.classList.remove('open');
            }
        });

        serviceDetail.style.display = serviceDetail.style.display === 'block' ? 'none' : 'block';
        serviceDetail.classList.toggle('open');
        button.textContent = serviceDetail.style.display === 'block' ? 'Read Less' : 'Read More';
    });
});

// ===== Scroll Animations for Service & Skill Cards =====
const createScrollObserver = (selector) => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            entry.target.classList.toggle('visible', entry.isIntersecting);
        });
    }, { threshold: 0.3, rootMargin: "0px 0px -60px 0px" });

    document.querySelectorAll(selector).forEach(el => observer.observe(el));
};

createScrollObserver('.service-card');
createScrollObserver('.skill-card');

// ===== Project Carousel =====
let currentSlide = 0;

function showCategory(category) {
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelector(`.tab[onclick="showCategory('${category}')"]`)?.classList.add('active');

    document.querySelectorAll('.project-card').forEach(card => {
        card.style.display = card.classList.contains(category) ? 'block' : 'none';
    });

    currentSlide = 0;
    updateCarouselPosition();
    updateButtonVisibility();
}

function slideCarousel(direction) {
    const visibleCards = Array.from(document.querySelectorAll('.project-card')).filter(card => card.style.display === 'block');
    const totalVisibleCards = visibleCards.length;

    currentSlide += direction;
    currentSlide = Math.max(0, Math.min(currentSlide, totalVisibleCards - 1));

    updateCarouselPosition();
    updateButtonVisibility();
}

function updateCarouselPosition() {
    const visibleCards = Array.from(document.querySelectorAll('.project-card')).filter(card => card.style.display === 'block');
    if (visibleCards.length === 0) return;

    const cardWidth = visibleCards[0].offsetWidth + 20;
    const offset = -currentSlide * cardWidth;
    const projectCardsContainer = document.querySelector('.project-cards');
    if (projectCardsContainer) projectCardsContainer.style.transform = `translateX(${offset}px)`;
}

function updateButtonVisibility() {
    const visibleCards = Array.from(document.querySelectorAll('.project-card')).filter(card => card.style.display === 'block');
    const totalVisibleCards = visibleCards.length;

    document.querySelector('.carousel-btn.prev').disabled = (currentSlide === 0);
    document.querySelector('.carousel-btn.next').disabled = (currentSlide >= totalVisibleCards - 1);
}

showCategory('logo');
document.querySelector('.carousel-btn.prev')?.addEventListener('click', () => slideCarousel(-1));
document.querySelector('.carousel-btn.next')?.addEventListener('click', () => slideCarousel(1));

// ===== Projects Section Animation =====
const projectsSection = document.querySelector('.projects');
if (projectsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            entry.target.classList.toggle('visible', entry.isIntersecting);
        });
    }, { threshold: 0.5 });

    observer.observe(projectsSection);
}

// ===== Contact Form Submission =====
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    if (!contactForm) return;

    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault();
        const formData = new FormData(contactForm);

        try {
            const response = await fetch(contactForm.action, {
                method: "POST",
                body: formData,
                headers: { Accept: "application/json" }
            });

            if (response.ok) {
                formStatus.textContent = "✅ Message sent successfully!";
                formStatus.style.display = "block";
                contactForm.reset();
            } else {
                formStatus.textContent = "❌ Something went wrong. Please try again.";
                formStatus.style.display = "block";
            }
        } catch (error) {
            formStatus.textContent = "⚠️ Network error. Please check your connection.";
            formStatus.style.display = "block";
        }
    });
});
