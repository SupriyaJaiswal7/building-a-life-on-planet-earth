// ==========================================================
// BUILDING A LIFE ON PLANET EARTH
// main.js
// ==========================================================

document.addEventListener("DOMContentLoaded", () => {

    // ======================================================
    // Smooth Scrolling
    // ======================================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const target = document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // ======================================================
    // Active Navigation
    // ======================================================

    const sections = document.querySelectorAll("main section");
    const navLinks = document.querySelectorAll(".sidebar nav a");

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const id = entry.target.id;

            navLinks.forEach(link => {

                link.classList.remove("active");

                if (link.getAttribute("href") === "#" + id) {
                    link.classList.add("active");
                }

            });

        });

    }, {

        threshold: 0.5

    });

    sections.forEach(section => observer.observe(section));


    // ======================================================
    // Scroll Reveal Animation
    // ======================================================

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

            }

        });

    }, {

        threshold: 0.15

    });

    revealElements.forEach(item => revealObserver.observe(item));


    // ======================================================
    // Hero Image Easter Egg
    // ======================================================

    const heroImage = document.querySelector(".chapter-image img");

    if (heroImage) {

        let clickCount = 0;

        heroImage.addEventListener("click", () => {

            clickCount++;

            if (clickCount === 3) {

                alert(
`🌍 Secret Found!

Thanks for exploring.

This portfolio is a living story.

Come back again.
There will always be another chapter waiting for you.`
                );

                clickCount = 0;

            }

        });

    }


    // ======================================================
    // Current Year
    // ======================================================

    const year = document.getElementById("year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

});


// ==========================================================
// Future Features
// ==========================================================

// • Reading Progress Bar
// • Dark / Light Theme Toggle
// • Dynamic Planet Logs (JSON)
// • Dynamic Projects
// • Hidden Terminal
// • Keyboard Shortcuts
// • Command Palette
// • Visitor Counter
// • Theme Music (Optional)
// • Achievement Timeline

// ==========================================================