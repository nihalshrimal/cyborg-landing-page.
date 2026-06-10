
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;

});


/* Scroll reveal animation */

const revealElements = document.querySelectorAll(".reveal");

const revealOnScroll = () => {

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            element.classList.add("active");
        }

    });

};

window.addEventListener("scroll", revealOnScroll);
revealOnScroll();


/* Animated statistics counter */

const counters = document.querySelectorAll(".counter");

const startCounters = () => {

    counters.forEach((counter) => {

        const target = +counter.dataset.target;

        let current = 0;

        const increment = target / 120;

        const updateCounter = () => {

            if (current < target) {

                current += increment;

                counter.innerText = Math.floor(current).toLocaleString();

                requestAnimationFrame(updateCounter);

            } else {

                counter.innerText = target.toLocaleString();

            }

        };

        updateCounter();

    });

};

startCounters();


/* Mobile navigation */

const menuButton = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuButton) {

    menuButton.addEventListener("click", () => {

        navLinks.classList.toggle("show");

    });

}


/* Close mobile menu after clicking a link */

document.querySelectorAll(".nav-links a").forEach((link) => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");

    });

});


/* Contact form demo interaction */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        alert("Signal transmitted successfully.");

        contactForm.reset();

    });

}


/* Console message */

console.log(`
======================================
      CYBERGENESIS INITIALIZED
======================================

Neural Network Status : ONLINE
AI Core Status        : ACTIVE
Cyber Systems         : READY

Welcome to the future.
`);