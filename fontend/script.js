window.addEventListener("load", function () {

    const homeContent = document.querySelector(".home-content");
    const journeyCard = document.querySelector(".journey-card");

    // Left content
    setTimeout(function () {
        if (homeContent) {
            homeContent.classList.add("show");
        }
    }, 200);

    // Right journey card
    setTimeout(function () {
        if (journeyCard) {
            journeyCard.classList.add("show");
        }
    }, 600);

});


/* =====================================================
   ABOUT SCROLL ANIMATION
===================================================== */

const aboutElements = document.querySelectorAll(
    ".about .section-heading, .about .about-text, .about .about-image"
);

const aboutObserver = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

            }

        });

    },
    {
        threshold: 0.2
    }
);

aboutElements.forEach(function(element) {

    aboutObserver.observe(element);

});


const introElements=document.querySelectorAll(
    ".introduction .intro-heading, " +
    ".introduction .intro-description, " +
    ".introduction .intro-journey, " +
    ".introduction .intro-card, " +
    ".introduction .eligibility-box"
);

const introObserver =new IntersectionObserver(
    function(entries){
        entries.forEach(function(entry){
            if(entry.isIntersecting){
                entry.target.classList.add("show");
            }
        });
    },
    {
        threshold:0.2
    }
);
introElements.forEach(function(element) {
    introObserver.observe(element);
});
/* =====================================================
   WORK SCROLL ANIMATION
===================================================== */

const workElements = document.querySelectorAll(
    ".work .work-heading, " +
    ".work .process-step, " +
    ".work .approval-section, " +
    ".work .work-feature"
);

const workObserver = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.2
    }
);

workElements.forEach(function(element) {
    workObserver.observe(element);
});



const contactElements = document.querySelectorAll(
    ".contact .contact-container, " +
    ".contact .contact-info, " +
    ".contact .contact-form"
);

const contactObserver = new IntersectionObserver(
    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("show");
            }

        });

    },
    {
        threshold: 0.2
    }
);

contactElements.forEach(function(element) {
    contactObserver.observe(element);
});


/* =====================================================
   MOBILE NAVIGATION
===================================================== */

const navbar = document.querySelector("#navbar");
const menuToggle = document.querySelector(".mobile-menu-toggle");
const primaryNav = document.querySelector("#primaryNav");

function closeMobileMenu() {
    if (!navbar || !menuToggle) {
        return;
    }

    navbar.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
}

if (navbar && menuToggle && primaryNav) {
    menuToggle.addEventListener("click", function() {
        const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";

        navbar.classList.toggle("menu-open", !isExpanded);
        menuToggle.setAttribute("aria-expanded", String(!isExpanded));
        menuToggle.setAttribute(
            "aria-label",
            isExpanded ? "Open navigation menu" : "Close navigation menu"
        );
    });

    primaryNav.addEventListener("click", function(event) {
        if (event.target instanceof Element && event.target.closest("a")) {
            closeMobileMenu();
        }
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            closeMobileMenu();
        }
    });

    window.addEventListener("resize", function() {
        if (window.innerWidth > 800) {
            closeMobileMenu();
        }
    });
}


/* =====================================================
   CONTACT FORM VALIDATION
===================================================== */

const contactForm = document.querySelector("#contactForm");
const contactFormStatus = document.querySelector("#contactFormStatus");

if (contactForm instanceof HTMLFormElement && contactFormStatus) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        contactFormStatus.classList.remove("is-error");

        if (!contactForm.checkValidity()) {
            contactFormStatus.textContent =
                "Please enter a valid name, email address, and message (at least 10 characters).";
            contactFormStatus.classList.add("is-error");
            contactForm.reportValidity();
            return;
        }

        contactFormStatus.textContent =
            "Your details are valid. Connect an email service to send your message.";
    });
}


/* =====================================================
   BACK TO TOP
===================================================== */

const backToTopButton = document.createElement("button");
backToTopButton.className = "back-to-top";
backToTopButton.type = "button";
backToTopButton.setAttribute("aria-label", "Back to top");
backToTopButton.textContent = "↑";
document.body.appendChild(backToTopButton);

function updateBackToTopVisibility() {
    backToTopButton.classList.toggle("is-visible", window.scrollY > 400);
}

window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
updateBackToTopVisibility();

backToTopButton.addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth"
    });
});