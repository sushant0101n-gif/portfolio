
// Welcome Message
console.log("Welcome to Sushant's Portfolio!");

// Update Footer Year
const footer = document.querySelector("footer p");

footer.textContent = `© ${new Date().getFullYear()} Sushant Neupane. All rights reserved.`;

// Scroll Progress Bar
const progressBar = document.createElement("div");
progressBar.id = "scroll-progress";
document.body.appendChild(progressBar);

// Back to Top Button
const topButton = document.createElement("button");
topButton.id = "back-to-top";
topButton.innerHTML = "↑";
topButton.title = "Back to top";
topButton.setAttribute("aria-label", "Back to top");
document.body.appendChild(topButton);

topButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Scroll Effects
window.addEventListener("scroll", function() {
    const scrollTop = document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    progressBar.style.width = progress + "%";

    if (scrollTop > 300) {
        document.body.classList.add("scrolled");
        topButton.classList.add("show");
    } else {
        document.body.classList.remove("scrolled");
        topButton.classList.remove("show");
    }
});

// Active Navigation
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

const sectionObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navLinks.forEach(link => {
                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + entry.target.id) {
                    link.classList.add("active");
                }
            });
        }
    });
}, {
    threshold: 0.35
});

sections.forEach(section => {
    sectionObserver.observe(section);
});

// Reveal Animation
const revealElements = document.querySelectorAll(
    "section h2, #about p, .hero"
);

revealElements.forEach(element => {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// Typing Animation
const heroTitle = document.querySelector(".hero h3");

if (heroTitle) {
    const messages = [
        "Computer Engineering Student",
        "Web Developer",
        "Technology Enthusiast"
    ];

    let messageIndex = 0;
    let characterIndex = messages[0].length;
    let deleting = true;

    function typeEffect() {
        const currentMessage = messages[messageIndex];

        if (deleting) {
            characterIndex--;
        } else {
            characterIndex++;
        }

        heroTitle.textContent =
            currentMessage.substring(0, characterIndex);

        let delay = deleting ? 60 : 100;

        if (!deleting && characterIndex === currentMessage.length) {
            deleting = true;
            delay = 1500;
        } else if (deleting && characterIndex === 0) {
            deleting = false;
            messageIndex = (messageIndex + 1) % messages.length;
            delay = 400;
        }

        setTimeout(typeEffect, delay);
    }

    setTimeout(typeEffect, 2000);
}

// Project Link Interaction
document.addEventListener("click", function(event) {
    const link = event.target.closest(".project a");

    if (link) {
        console.log("Opening project: " + link.textContent.trim());
    }
});
// Mobile Navigation Menu
// Mobile Navigation Menu
const mobileMenuToggle = document.getElementById("menu-toggle");
const mobileNavLinks = document.getElementById("nav-links");

mobileMenuToggle.addEventListener("click", () => {
    mobileNavLinks.classList.toggle("show-menu");

    const isOpen = mobileNavLinks.classList.contains("show-menu");

    mobileMenuToggle.setAttribute("aria-expanded", isOpen);
    mobileMenuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );
});

// Close menu after clicking a link
document.querySelectorAll("#nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        mobileNavLinks.classList.remove("show-menu");
        mobileMenuToggle.setAttribute("aria-expanded", "false");
        mobileMenuToggle.setAttribute("aria-label", "Open navigation menu");
    });
});

// Always start the portfolio at the top
if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

window.addEventListener("load", () => {
    window.scrollTo(0, 0);
});

// ==============================
// HERO TYPING ANIMATION
// ==============================

const typingText = document.getElementById("typing-text");

if (typingText) {

    const roles = [
        "Computer Engineering Student",
        "Frontend Developer",
        "JavaScript Enthusiast",
        "Future Software Engineer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function typeEffect() {

        const currentRole = roles[roleIndex];

        if (deleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        typingText.textContent = currentRole.substring(0, charIndex);

        let speed = deleting ? 45 : 90;

        if (!deleting && charIndex === currentRole.length) {
            speed = 1400;
            deleting = true;
        } else if (deleting && charIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            speed = 400;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
}
