// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

// Prevent page scroll initially
window.addEventListener('load', () => {
    initializeAnimations();
});

// ============ Hero Section Animations ============
function initializeAnimations() {
    // Animate hero content on page load
    const heroText = gsap.timeline();
    
    heroText.from('.greeting', {
        opacity: 0,
        y: 30,
        duration: 0.8
    })
    .from('.name', {
        opacity: 0,
        y: 30,
        duration: 0.8
    }, '-=0.4')
    .from('.tagline', {
        opacity: 0,
        y: 30,
        duration: 0.8
    }, '-=0.4')
    .from('.description', {
        opacity: 0,
        y: 30,
        duration: 0.8
    }, '-=0.4')
    .from('.cta-buttons', {
        opacity: 0,
        y: 30,
        duration: 0.8
    }, '-=0.4')
    .from('.social-links', {
        opacity: 0,
        y: 30,
        duration: 0.8
    }, '-=0.4');

    // Floating cards animation
    animateFloatingCards();

    // Circle animation
    animateCircle();

    // Starfield animation
    createStarfield();

    // Scroll indicator animation
    gsap.to('.wheel', {
        y: 15,
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    // Navigation smooth scroll
    setupSmoothScroll();

    // About section animations
    setupAboutAnimations();

    // Projects section animations
    setupProjectsAnimations();

    // Skills section animations
    setupSkillsAnimations();

    // Contact form animations
    setupContactAnimations();

    // Navbar animation on scroll
    setupNavbarAnimation();
}

// ============ Floating Cards ============
function animateFloatingCards() {
    gsap.to('.card-1', {
        y: -20,
        x: 15,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to('.card-2', {
        y: 20,
        x: -10,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });

    gsap.to('.card-3', {
        y: -15,
        x: 20,
        duration: 3.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
}

// ============ Circle Animation ============
function animateCircle() {
    gsap.to('.circle-animation', {
        scale: 1.2,
        rotation: 360,
        duration: 8,
        repeat: -1,
        ease: 'none'
    });
}

// ============ Starfield Background ============
function createStarfield() {
    const hero = document.querySelector('.hero');
    const starCount = 50;

    const stars = [
        document.querySelector('.stars'),
        document.querySelector('.stars2'),
        document.querySelector('.stars3')
    ];

    function createStar() {
        return {
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            duration: Math.random() * 3 + 2,
            delay: Math.random() * 0.5
        };
    }

    stars.forEach((star, index) => {
        // Clone stars
        for (let i = 0; i < starCount / 3; i++) {
            const starClone = star.cloneNode();
            const starData = createStar();
            
            starClone.style.left = starData.x + 'px';
            starClone.style.top = starData.y + 'px';
            
            hero.appendChild(starClone);

            gsap.to(starClone, {
                opacity: 0.3,
                duration: starData.duration,
                repeat: -1,
                yoyo: true,
                delay: starData.delay,
                ease: 'sine.inOut'
            });
        }
    });
}

// ============ Smooth Scroll Navigation ============
function setupSmoothScroll() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            gsap.to(window, {
                scrollTo: targetSection,
                duration: 1,
                ease: 'power2.inOut'
            });
        });
    });
}

// ============ About Section Animations ============
function setupAboutAnimations() {
    const aboutContent = gsap.timeline({
        scrollTrigger: {
            trigger: '.about',
            start: 'top 80%',
            end: 'top 20%',
            scrub: 1,
            markers: false
        }
    });

    aboutContent
        .from('.about-text', {
            opacity: 0,
            x: -60,
            duration: 1
        })
        .from('.image-wrapper img', {
            opacity: 0,
            x: 60,
            duration: 1
        }, 0);

    // Animate stats on scroll
    gsap.utils.toArray('.stat-item').forEach((stat, index) => {
        gsap.from(stat, {
            scrollTrigger: {
                trigger: stat,
                start: 'top 90%',
                end: 'top 70%',
                scrub: true
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: index * 0.1
        });
    });
}

// ============ Projects Section Animations ============
function setupProjectsAnimations() {
    gsap.from('.section-title', {
        scrollTrigger: {
            trigger: '.projects',
            start: 'top 80%'
        },
        opacity: 0,
        y: 30,
        duration: 0.8
    });

    gsap.utils.toArray('.project-card').forEach((card, index) => {
        gsap.from(card, {
            scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                end: 'top 70%',
                scrub: true
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            delay: index * 0.1
        });

        // Hover effect with GSAP
        card.addEventListener('mouseenter', () => {
            gsap.to(card, {
                y: -10,
                duration: 0.3,
                overwrite: 'auto'
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(card, {
                y: 0,
                duration: 0.3,
                overwrite: 'auto'
            });
        });
    });
}

// ============ Skills Section Animations ============
function setupSkillsAnimations() {
    gsap.utils.toArray('.skill-category').forEach((category, index) => {
        gsap.from(category, {
            scrollTrigger: {
                trigger: category,
                start: 'top 85%',
                end: 'top 65%',
                scrub: 1
            },
            opacity: 0,
            y: 30,
            duration: 0.8,
            delay: index * 0.15
        });
    });

    // Animate skill badges on hover
    gsap.utils.toArray('.skill-badge').forEach((badge) => {
        badge.addEventListener('mouseenter', () => {
            gsap.to(badge, {
                scale: 1.15,
                duration: 0.2,
                overwrite: 'auto'
            });
        });

        badge.addEventListener('mouseleave', () => {
            gsap.to(badge, {
                scale: 1,
                duration: 0.2,
                overwrite: 'auto'
            });
        });
    });
}

// ============ Contact Section Animations ============
function setupContactAnimations() {
    gsap.utils.toArray('.info-item').forEach((item, index) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                end: 'top 70%',
                scrub: true
            },
            opacity: 0,
            x: -30,
            duration: 0.8,
            delay: index * 0.1
        });
    });

    // Form animation
    gsap.from('.contact-form', {
        scrollTrigger: {
            trigger: '.contact-form',
            start: 'top 80%'
        },
        opacity: 0,
        x: 30,
        duration: 0.8
    });

    // Form inputs animation
    gsap.utils.toArray('.form-group').forEach((group, index) => {
        gsap.from(group, {
            scrollTrigger: {
                trigger: group,
                start: 'top 90%',
                end: 'top 70%',
                scrub: true
            },
            opacity: 0,
            y: 20,
            duration: 0.6,
            delay: index * 0.05
        });
    });

    // Form submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Success animation
            gsap.timeline()
                .to('.contact-form', {
                    scale: 0.95,
                    opacity: 0.5,
                    duration: 0.3
                })
                .to('.contact-form', {
                    scale: 1,
                    opacity: 1,
                    duration: 0.5
                });

            // Reset form
            contactForm.reset();
        });
    }
}

// ============ Navbar Animation on Scroll ============
function setupNavbarAnimation() {
    gsap.to('.navbar', {
        scrollTrigger: {
            trigger: 'body',
            start: 'top',
            end: 'top 200px',
            scrub: 0.5,
            onUpdate: (self) => {
                const navbar = document.querySelector('.navbar');
                if (self.progress > 0.1) {
                    navbar.style.boxShadow = '0 5px 30px rgba(0, 0, 0, 0.1)';
                    navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                } else {
                    navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
                }
            }
        }
    });
}

// ============ Page Load Animation ============
gsap.to('body', {
    autoAlpha: 1,
    duration: 0.5
});

// ============ Button Hover Effects ============
document.addEventListener('DOMContentLoaded', () => {
    gsap.utils.toArray('.btn').forEach((btn) => {
        btn.addEventListener('mouseenter', () => {
            gsap.to(btn, {
                letterSpacing: 2,
                duration: 0.3
            });
        });

        btn.addEventListener('mouseleave', () => {
            gsap.to(btn, {
                letterSpacing: 1,
                duration: 0.3
            });
        });
    });
});

// ============ ScrollTrigger Refresh ============
ScrollTrigger.refresh();

// Handle window resize
window.addEventListener('resize', () => {
    ScrollTrigger.refresh();
});

// ============ Mouse Position Animation (Optional) ============
document.addEventListener('mousemove', (e) => {
    const mouseX = e.clientX;
    const mouseY = e.clientY;

    // Parallax effect for hero cards
    if (e.target.closest('.hero')) {
        gsap.to('.card-1', {
            x: (mouseX - window.innerWidth / 2) * 0.05,
            y: (mouseY - window.innerHeight / 2) * 0.05,
            duration: 0.5,
            overwrite: 'auto'
        });

        gsap.to('.card-2', {
            x: (mouseX - window.innerWidth / 2) * -0.03,
            y: (mouseY - window.innerHeight / 2) * -0.03,
            duration: 0.5,
            overwrite: 'auto'
        });

        gsap.to('.card-3', {
            x: (mouseX - window.innerWidth / 2) * 0.07,
            y: (mouseY - window.innerHeight / 2) * 0.07,
            duration: 0.5,
            overwrite: 'auto'
        });
    }
});

// ============ Typing Effect (Optional - for tagline) ============
function typeWriter(element, text, speed = 50) {
    let index = 0;
    element.textContent = '';

    function type() {
        if (index < text.length) {
            element.textContent += text.charAt(index);
            index++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Initialize typing effect
window.addEventListener('load', () => {
    setTimeout(() => {
        const tagline = document.querySelector('.tagline');
        if (tagline) {
            typeWriter(tagline, 'Full Stack Developer & Creative Designer', 40);
        }
    }, 1500);
});
