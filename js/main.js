// Main JavaScript for WooMoon Clone

document.addEventListener("DOMContentLoaded", function() {
    // Get references to elements
    const pageWrapper = document.querySelector(".page-wrapper");
    const loadingWrapper = document.querySelector('.loader');
    const triggerButton = document.getElementById('triggerButton');
    const audio = document.getElementById("audioPlayer");
    const playButton = document.getElementById("playPauseButton");
    const playIcon = document.getElementById("playIcon");
    const pauseIcon = document.getElementById("pauseIcon");
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const contactForm = document.getElementById('contactForm');
    const acquireForm = document.getElementById('acquireForm');

    // Check if the animation has been seen during the current session
    const seenAnimation = sessionStorage.getItem('seenAnimation');
    
    // Loading screen logic
    if (!seenAnimation) {
        // Display the loading-wrapper
        loadingWrapper.style.display = "flex";
        pageWrapper.style.display = "none";

        // Show the page-wrapper when the button is clicked
        if (triggerButton) {
            triggerButton.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();

                // Hide loading screen and show main content
                loadingWrapper.style.display = "none";
                pageWrapper.style.display = "block";

                // Mark the animation as seen during the current session
                sessionStorage.setItem('seenAnimation', true);

                // Scroll to hero section after a brief delay
                setTimeout(() => {
                    const heroSection = document.getElementById('Hero');
                    if (heroSection) {
                        window.scrollTo({
                            top: heroSection.offsetTop,
                            behavior: 'smooth'
                        });
                    }
                }, 100);
            });
        }
    } else {
        // If the animation has been seen during the current session
        loadingWrapper.style.display = "none";
        pageWrapper.style.display = "block";
    }

    // Audio player functionality
    function updateIcons() {
        if (audio.paused) {
            playIcon.style.display = "block";
            pauseIcon.style.display = "none";
        } else {
            playIcon.style.display = "none";
            pauseIcon.style.display = "block";
        }
    }

    // Retrieve and set the audio playback time
    const savedTime = localStorage.getItem("audioCurrentTime");
    if (savedTime !== null) {
        audio.currentTime = parseFloat(savedTime);
    }

    // Check and set initial audio state from localStorage
    const isPlaying = localStorage.getItem("isPlaying") === "true";
    if (isPlaying) {
        audio.play().catch(e => {
            console.log("Audio autoplay prevented by browser");
        });
    }
    updateIcons();

    // Play/Pause button click event
    function togglePlayPause() {
        if (audio.paused) {
            audio.play().then(() => {
                localStorage.setItem("isPlaying", "true");
            }).catch(e => {
                console.log("Audio play failed:", e);
            });
        } else {
            audio.pause();
            localStorage.setItem("isPlaying", "false");
        }
        updateIcons();
    }

    if (playButton) {
        playButton.addEventListener("click", togglePlayPause);
    }

    // triggerButton audio functionality is handled in loading screen logic above

    // Update localStorage with the current time and playing state
    if (audio) {
        audio.addEventListener("timeupdate", () => {
            localStorage.setItem("audioCurrentTime", audio.currentTime);
        });

        audio.addEventListener("play", updateIcons);
        audio.addEventListener("pause", updateIcons);
    }

    // Mobile navigation toggle
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            
            // Animate hamburger menu
            const spans = navToggle.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });

        // Close mobile menu when clicking on a link
        const navLinks = navMenu.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                const spans = navToggle.querySelectorAll('span');
                spans.forEach(span => {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                });
            });
        });
    }

    // Smooth scrolling for navigation links (only for same-page anchors)
    const allNavLinks = document.querySelectorAll('a[href^="#"]');
    allNavLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                e.preventDefault();
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navigation is now handled with direct .html links
    // No need for dynamic conversion

    // Contact form submission
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);

            // Simulate successful submission
            alert('Thank you! Your message has been sent. We\'ll get back to you soon.');
            this.reset();
        });
    }

    // Acquire form submission
    if (acquireForm) {
        acquireForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);

            // Simulate successful submission
            alert('Thank you! Your passage has been secured. We\'ll send you confirmation details shortly.');
            this.reset();
        });
    }

    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxElements = document.querySelectorAll('.cosmic-particles');
        
        parallaxElements.forEach(element => {
            const speed = 0.5;
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // Intersection Observer for animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for scroll animations
    const animateElements = document.querySelectorAll('.section-title, .section-subtitle, .gallery-item, .about-content');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Tune In button functionality
    const tuneInBtn = document.querySelector('.tune-in-btn');
    if (tuneInBtn) {
        tuneInBtn.addEventListener('click', () => {
            // Toggle audio playback
            togglePlayPause();
            
            // Visual feedback
            tuneInBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                tuneInBtn.style.transform = 'scale(1)';
            }, 150);
        });
    }

    // Gallery item hover effects
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            item.style.transform = 'scale(1.02) rotateY(5deg)';
        });
        
        item.addEventListener('mouseleave', () => {
            item.style.transform = 'scale(1) rotateY(0deg)';
        });
    });

    // Add cosmic cursor effect
    document.addEventListener('mousemove', (e) => {
        const cursor = document.querySelector('.cosmic-cursor');
        if (!cursor) {
            const newCursor = document.createElement('div');
            newCursor.className = 'cosmic-cursor';
            newCursor.style.cssText = `
                position: fixed;
                width: 20px;
                height: 20px;
                background: radial-gradient(circle, rgba(138, 43, 226, 0.6) 0%, transparent 70%);
                border-radius: 50%;
                pointer-events: none;
                z-index: 9999;
                transition: transform 0.1s ease;
            `;
            document.body.appendChild(newCursor);
        }
        
        const cosmicCursor = document.querySelector('.cosmic-cursor');
        cosmicCursor.style.left = e.clientX - 10 + 'px';
        cosmicCursor.style.top = e.clientY - 10 + 'px';
    });

    // Ensure trigger button is always clickable when loading screen is shown
    if (!seenAnimation && triggerButton) {
        // Make sure button is always clickable
        triggerButton.style.opacity = '1';
        triggerButton.style.pointerEvents = 'auto';
        triggerButton.style.cursor = 'pointer';
    }

    // Add typing effect to hero title
    function typeWriter(element, text, speed = 100) {
        let i = 0;
        element.innerHTML = '';
        function type() {
            if (i < text.length) {
                element.innerHTML += text.charAt(i);
                i++;
                setTimeout(type, speed);
            }
        }
        type();
    }

    // Initialize typing effect when hero is visible
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle && seenAnimation) {
        setTimeout(() => {
            const titleLines = heroTitle.querySelectorAll('.title-line');
            if (titleLines.length > 0) {
                typeWriter(titleLines[0], 'An EXPERIENCE', 80);
                setTimeout(() => {
                    typeWriter(titleLines[1], 'that goes deeper.', 80);
                }, 1200);
            }
        }, 500);
    }

    // Add glitch effect to WooMoon title
    function glitchEffect(element) {
        const originalText = element.textContent;
        const glitchChars = '!@#$%^&*()_+-=[]{}|;:,.<>?';
        let glitchInterval;

        function glitch() {
            let glitchedText = '';
            for (let i = 0; i < originalText.length; i++) {
                if (Math.random() < 0.1) {
                    glitchedText += glitchChars[Math.floor(Math.random() * glitchChars.length)];
                } else {
                    glitchedText += originalText[i];
                }
            }
            element.textContent = glitchedText;
        }

        glitchInterval = setInterval(glitch, 100);

        setTimeout(() => {
            clearInterval(glitchInterval);
            element.textContent = originalText;
        }, 500);
    }

    // Apply glitch effect to logo on hover
    const logoText = document.querySelector('.logo-text');
    if (logoText) {
        logoText.addEventListener('mouseenter', () => {
            glitchEffect(logoText);
        });
    }

    console.log('WooMoon Clone initialized successfully!');
});
