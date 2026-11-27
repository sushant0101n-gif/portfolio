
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
