// Scroll-based Animation for "About Me" Section
window.addEventListener('scroll', function () {
    const aboutSection = document.querySelector('.about-section');
    const sectionPosition = aboutSection.getBoundingClientRect().top;
    const screenPosition = window.innerHeight / 1.5;

    // Apply fade-in animation based on scroll position
    if (sectionPosition < screenPosition) {
        aboutSection.classList.add('scroll-in');
    } else {
        aboutSection.classList.remove('scroll-in');
    }
});

// Paragraph Slide-In Effect with Intersection Observer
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
        // Alternate slide-in directions based on even or odd index
        paragraph.classList.add(index % 2 === 0 ? 'slide-in-left' : 'slide-in-right');
        paragraphObserver.observe(paragraph);
    });
} else {
    console.warn("IntersectionObserver is not supported by this browser.");
}

// #home Section Animations for Specific Elements
const homeElements = {
    welcomeText: document.querySelector(".welcome-text"),
    helloText: document.querySelector(".hello-text"),
    viewWorkButton: document.querySelector(".view-work-button"),
    socialIcons: document.querySelector(".social-icons"),
    toolIcons: document.querySelector(".tool-icons"),
    profilePic: document.querySelector(".profile-pic")
};

function animateHomeIn() {
    homeElements.welcomeText.classList.add("animate-in-left");
    homeElements.profilePic.classList.add("animate-in-right");
    setTimeout(() => homeElements.helloText.classList.add("animate-in-left"), 200);
    setTimeout(() => homeElements.viewWorkButton.classList.add("animate-in-left"), 400);
    setTimeout(() => homeElements.socialIcons.classList.add("animate-in-left"), 600);
    setTimeout(() => homeElements.toolIcons.classList.add("animate-in-left"), 800);
}

function animateHomeOut() {
    homeElements.welcomeText.classList.remove("animate-in-left");
    homeElements.helloText.classList.remove("animate-in-left");
    homeElements.viewWorkButton.classList.remove("animate-in-left");
    homeElements.socialIcons.classList.remove("animate-in-left");
    homeElements.toolIcons.classList.remove("animate-in-left");
    homeElements.profilePic.classList.remove("animate-in-right");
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

homeObserver.observe(document.querySelector("#home"));

// FAQ Toggle Functionality
document.addEventListener('DOMContentLoaded', function () {
    const questions = document.querySelectorAll('.faq-question');
    
    questions.forEach(question => {
        question.addEventListener('click', function () {
            const isActive = this.classList.contains('active');

            // Close all questions
            questions.forEach(q => {
                q.classList.remove('active');
                const answer = q.nextElementSibling;
                if (answer) {
                    answer.classList.remove('visible');
                }
            });

            // Toggle the clicked question if it wasn't active
            if (!isActive) {
                this.classList.add('active');
                const answer = this.nextElementSibling;
                if (answer) {
                    answer.classList.add('visible');
                }
            }
        });
    });
});

// JavaScript for "Read More" Toggle
document.querySelectorAll('.read-more').forEach(function(button) {
    button.addEventListener('click', function(e) {
        e.preventDefault();
        const serviceCard = button.closest('.service-card');
        const serviceDetail = serviceCard.querySelector('.service-detail');

        // Hide any other open details before opening the clicked one
        document.querySelectorAll('.service-detail').forEach(function(detail) {
            if (detail !== serviceDetail) {
                detail.style.display = 'none';
                detail.classList.remove('open');
            }
        });

        // Toggle visibility of the detailed description
        serviceDetail.style.display = serviceDetail.style.display === 'block' ? 'none' : 'block';
        serviceDetail.classList.toggle('open');
        
        // Change the button text
        button.textContent = serviceDetail.style.display === 'block' ? 'Read Less' : 'Read More';
    });
});

// Scroll-based Animation for Service Cards
const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, { 
    threshold: 0.3,  
    rootMargin: "0px 0px -60px 0px" 
});

document.querySelectorAll('.service-card').forEach(serviceCard => {
    serviceObserver.observe(serviceCard);
});

// Scroll-based Animation for Skill Cards
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
}, { 
    threshold: 0.3,  
    rootMargin: "0px 0px -60px 0px" 
});

document.querySelectorAll('.skill-card').forEach(skillCard => {
    skillObserver.observe(skillCard);
});



let currentSlide = 0;

// Show the selected category and reset the carousel position
function showCategory(category) {
    // Remove 'active' class from all tabs and add to the selected tab
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelector(`.tab[onclick="showCategory('${category}')"]`).classList.add('active');

    // Show only the project cards in the selected category
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.display = card.classList.contains(category) ? 'block' : 'none';
    });

    // Reset the current slide to 0 and update carousel position for the new category
    currentSlide = 0;
    updateCarouselPosition();
    updateButtonVisibility(); // Check button visibility after switching category
}

// Move the carousel in the specified direction (left or right)
function slideCarousel(direction) {
    const visibleCards = Array.from(document.querySelectorAll('.project-card')).filter(card => card.style.display === 'block');
    const totalVisibleCards = visibleCards.length;

    // Update the current slide index based on direction (one step at a time)
    currentSlide += direction;

    // Ensure the currentSlide index stays within bounds
    if (currentSlide < 0) {
        currentSlide = 0;
    } else if (currentSlide >= totalVisibleCards) {
        currentSlide = totalVisibleCards - 1;
    }

    updateCarouselPosition();
    updateButtonVisibility(); // Update button visibility after sliding
}

// Update the carousel position based on the current slide index
function updateCarouselPosition() {
    const visibleCards = Array.from(document.querySelectorAll('.project-card')).filter(card => card.style.display === 'block');

    if (visibleCards.length === 0) return; // If no cards are visible, exit

    // Calculate the width to translate based on the current slide
    const cardWidth = visibleCards[0].offsetWidth + 20; // Adjusted to fit margins
    const offset = -currentSlide * cardWidth;

    document.querySelector('.project-cards').style.transform = `translateX(${offset}px)`;
}

// Function to update the visibility of the arrow buttons
function updateButtonVisibility() {
    const visibleCards = Array.from(document.querySelectorAll('.project-card')).filter(card => card.style.display === 'block');
    const totalVisibleCards = visibleCards.length;

    // Disable the left button if at the start, right button if at the end
    document.querySelector('.carousel-btn.prev').disabled = (currentSlide === 0);
    document.querySelector('.carousel-btn.next').disabled = (currentSlide >= totalVisibleCards - 1);
}

// Initial setup to show the first category
showCategory('logo');

// Add event listeners to the carousel buttons
document.querySelector('.carousel-btn.prev').addEventListener('click', () => slideCarousel(-1));
document.querySelector('.carousel-btn.next').addEventListener('click', () => slideCarousel(1));

// Create an intersection observer
const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible'); // Add the class to make it visible
        } else {
            entry.target.classList.remove('visible'); // Remove the class to make it hidden
        }
    });
}, {
    threshold: 0.5, // Trigger when 50% of the section is in view
});

// Target the .projects section and start observing
const projectsSection = document.querySelector('.projects');
observer.observe(projectsSection);

// Contact Form Submission Handler
document.addEventListener("DOMContentLoaded", function () {
    const contactForm = document.getElementById("contact-form");
    const formStatus = document.getElementById("form-status");

    contactForm.addEventListener("submit", async function (e) {
        e.preventDefault(); // Prevent page reload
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
