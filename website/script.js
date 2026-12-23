// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "×" : "☰";

});

navItems.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


// ANIMATED TYPING EFFECT

const typedText = document.getElementById("typedText");

const phrases = [
    "Embedded Systems",
    "Artificial Intelligence",
    "Web Development",
    "Communication Technology"
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function typePhrase() {

    const phrase = phrases[phraseIndex];

    typedText.textContent = phrase.substring(0, charIndex);

    if (!deleting && charIndex < phrase.length) {

        charIndex++;

        setTimeout(typePhrase, 85);

    }

    else if (!deleting) {

        deleting = true;

        setTimeout(typePhrase, 1200);

    }

    else if (charIndex > 0) {

        charIndex--;

        setTimeout(typePhrase, 38);

    }

    else {

        deleting = false;

        phraseIndex = (phraseIndex + 1) % phrases.length;

        setTimeout(typePhrase, 250);

    }

}

typePhrase();


// SCROLL REVEAL ANIMATION

const revealObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            revealObserver.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

document.querySelectorAll(".reveal").forEach(item => {

    revealObserver.observe(item);

});


// ACTIVE NAVIGATION HIGHLIGHT

const sectionObserver = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            navItems.forEach(link => {

                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );

            });

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

document.querySelectorAll("main section[id], article[id]")
    .forEach(section => {

        sectionObserver.observe(section);

    });


// CONTACT FORM VALIDATION

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", event => {

    event.preventDefault();

    if (!contactForm.reportValidity()) {
        return;
    }

    const name = document.getElementById("name").value.trim();

    const email = document.getElementById("email").value.trim();

    const message = document.getElementById("message").value.trim();

    const subject = encodeURIComponent(
        "Portfolio contact from " + name
    );

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    formStatus.textContent = "Opening your email app...";

    window.location.href =
        "mailto:YOUR_EMAIL@example.com?subject=" +
        subject + "&body=" + body;

});


// AUTOMATIC FOOTER YEAR

document.getElementById("year").textContent =
    new Date().getFullYear();