document.addEventListener("DOMContentLoaded", function () {
      // 1. Dynamic Footer Year
    document.getElementById("year").textContent = new Date().getFullYear();

    // 2. Initialize AOS (Animate On Scroll)
    AOS.init({
        once: true,
        offset: 70,
        easing: "ease-out-cubic"
    });

    // 3. Initialize Typed.js Role Animation
    if (document.querySelector(".text")) {
        new Typed(".text", {
        strings: [
            "Cloud & DevOps Enthusiast",
            "Full-Stack Developer",
            "Computer Science Graduate"
        ],
        typeSpeed: 65,
        backSpeed: 40,
        backDelay: 1600,
        loop: true
        });
    }

    // 4. Navbar Scroll Shadow & Auto-Close Mobile Menu on Click
    const navbar = document.querySelector(".navbar");
    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) {
        navbar.classList.add("scrolled");
        } else {
        navbar.classList.remove("scrolled");
        }
    });

    const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
    const navCollapse = document.getElementById("navmenu");
    navLinks.forEach(link => {
        link.addEventListener("click", () => {
        if (navCollapse.classList.contains("show")) {
            new bootstrap.Collapse(navCollapse).toggle();
        }
        });
    });

    // 5. Download CV Interactive Feedback
    const cvBtn = document.getElementById("download-cv-btn");
    const cvFeedback = document.getElementById("cv-feedback");
    if (cvBtn && cvFeedback) {
        cvBtn.addEventListener("click", () => {
        cvFeedback.style.display = "block";
        cvFeedback.innerHTML = '<i class="fas fa-check-circle me-1"></i> Preparing Chamindi_Dilshika_CV.pdf — connect your CV file path when ready.';
        setTimeout(() => {
            cvFeedback.style.display = "none";
        }, 5000);
        });
    }

    // 6. Contact Form Submission Feedback
    // Initialize EmailJS
emailjs.init({
    publicKey: "5lFHn70Qar2OTgFsK"
});

const form = document.getElementById("contact-form");
const status = document.getElementById("status");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    status.style.color = "#fff";
    status.textContent = "Sending...";

    emailjs.sendForm(
        "service_84horlk",
        "template_ras8atl",
        form
    )
    .then(() => {
        status.style.color = "#00ff88";
        status.textContent = "Message sent successfully!";

        form.reset();
    })
    .catch((error) => {
        console.error(error);

        status.style.color = "#ff4d4d";
        status.textContent = "Failed to send message.";
    });
});
});