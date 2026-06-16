
        const navToggle = document.querySelector(".menu-toggle");
        const navLinks = document.querySelector(".nav-links");

        // Toggle navigation menu on small screens
        if (navToggle && navLinks) {
            navToggle.addEventListener("click", () => {
                navLinks.classList.toggle("show");
            });
        }

        // Active link highlight on scroll
        const sections = document.querySelectorAll("section, header.hero");
        const links = document.querySelectorAll(".nav-links a");

        // Close mobile menu when a link is clicked
        links.forEach(link => {
            link.addEventListener("click", () => {
                if (navLinks) {
                    navLinks.classList.remove("show");
                }
            });
        });
        

        window.addEventListener("scroll", () => {
            let current = "";
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 70;
                if (pageYOffset >= sectionTop) {
                    current = section.getAttribute("id");
                }
            });

            links.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("href") === "#" + current) {
                    link.classList.add("active");
                }
            });
        });
        // Lightbox functionality
        // Lightbox functionality with slideshow
        const galleryImages = document.querySelectorAll(".gallery img");
        const lightbox = document.getElementById("lightbox");
        const lightboxImg = document.querySelector(".lightbox-content");
        const lightboxClose = document.querySelector(".lightbox-close");
        const prevBtn = document.querySelector(".lightbox-prev");
        const nextBtn = document.querySelector(".lightbox-next");

        let currentIndex = 0;

        // Open lightbox
        if (lightbox && lightboxImg) {
            galleryImages.forEach((img, index) => {
                img.addEventListener("click", () => {
                    lightbox.style.display = "block";
                    showImage(index);
                });
            });
        }

        // Close lightbox
        if (lightboxClose && lightbox) {
            lightboxClose.addEventListener("click", () => {
                lightbox.style.display = "none";
            });
        }

        // Navigation
        if (prevBtn) {
            prevBtn.addEventListener("click", () => showImage(currentIndex - 1));
        }
        if (nextBtn) {
            nextBtn.addEventListener("click", () => showImage(currentIndex + 1));
        }

        // Close when clicking outside image
        if (lightbox) {
            lightbox.addEventListener("click", (e) => {
                if (e.target === lightbox) {
                    lightbox.style.display = "none";
                }
            });
        }

        // Keyboard controls
        window.addEventListener("keydown", (e) => {
            if (lightbox && lightbox.style.display === "block") {
                if (e.key === "Escape") {
                    lightbox.style.display = "none";
                } else if (e.key === "ArrowLeft") {
                    showImage(currentIndex - 1);
                } else if (e.key === "ArrowRight") {
                    showImage(currentIndex + 1);
                }
            }
        });
        const captionText = document.getElementById("lightbox-caption");

        function showImage(index) {
            if (index < 0) index = galleryImages.length - 1;
            if (index >= galleryImages.length) index = 0;
            currentIndex = index;
            lightboxImg.src = galleryImages[currentIndex].src;
            lightboxImg.alt = galleryImages[currentIndex].alt;
            if (captionText) {
                captionText.textContent = galleryImages[currentIndex].alt || "";
            }
        }