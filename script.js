// Initialize GSAP
gsap.registerPlugin(ScrollTrigger);

// Mobile menu functionality
const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
const navMenu = document.querySelector('.nav-menu');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });
}

// Hero animations
gsap.timeline()
    .from('.hero-title', {
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power2.out'
    })
    .from('.hero-description', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out'
    }, '-=0.5')
    .from('.hero-actions', {
        duration: 0.8,
        y: 30,
        opacity: 0,
        ease: 'power2.out'
    }, '-=0.3')
    .from('.hero-img', {
        duration: 1,
        scale: 0.8,
        opacity: 0,
        ease: 'power2.out'
    }, '-=0.8')
    .from('.social-links .social-link', {
        duration: 0.6,
        x: -30,
        opacity: 0,
        stagger: 0.1,
        ease: 'power2.out'
    }, '-=0.5');

// Floating animations for hero background elements
gsap.to('.bubble-1', {
    duration: 3,
    y: -20,
    x: 10,
    rotation: 10,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

gsap.to('.bubble-2', {
    duration: 4,
    y: 15,
    x: -15,
    rotation: -15,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

gsap.to('.line-1', {
    duration: 2,
    rotation: '+=360',
    repeat: -1,
    ease: 'none'
});

// Section animations on scroll
const sections = ['.projects', '.testimonials', '.clients', '.blog', '.cta'];

sections.forEach(section => {
    gsap.from(`${section} .section-header`, {
        scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
        },
        duration: 1,
        y: 50,
        opacity: 0,
        ease: 'power2.out'
    });
});

// Projects grid animation
gsap.from('.project-card', {
    scrollTrigger: {
        trigger: '.projects-grid',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    },
    duration: 0.8,
    y: 50,
    opacity: 0,
    stagger: 0.2,
    ease: 'power2.out'
});

// Testimonial slider functionality
let currentTestimonial = 0;
const testimonialCards = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.testimonial-prev');
const nextBtn = document.querySelector('.testimonial-next');

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        card.classList.toggle('active', i === index);
        gsap.set(card, { opacity: i === index ? 1 : 0 });
    });
    
    dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

if (nextBtn) {
    nextBtn.addEventListener('click', nextTestimonial);
}

if (prevBtn) {
    prevBtn.addEventListener('click', prevTestimonial);
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
    });
});

// Auto-slide testimonials
setInterval(nextTestimonial, 5000);

// Animate testimonials on scroll
gsap.from('.testimonial-card.active', {
    scrollTrigger: {
        trigger: '.testimonials',
        start: 'top 70%',
        end: 'bottom 30%',
        toggleActions: 'play none none reverse'
    },
    duration: 1,
    scale: 0.9,
    opacity: 0,
    ease: 'power2.out'
});

// Client logos animation
gsap.from('.client-logo', {
    scrollTrigger: {
        trigger: '.clients-grid',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    },
    duration: 0.6,
    y: 30,
    opacity: 0,
    stagger: 0.1,
    ease: 'power2.out'
});

// Blog cards animation
gsap.from('.blog-card', {
    scrollTrigger: {
        trigger: '.blog-grid',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    },
    duration: 0.8,
    y: 50,
    opacity: 0,
    stagger: 0.2,
    ease: 'power2.out'
});

// CTA section animations
gsap.timeline({
    scrollTrigger: {
        trigger: '.cta',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
    }
})
.from('.cta-text', {
    duration: 1,
    x: -50,
    opacity: 0,
    ease: 'power2.out'
})
.from('.cta-img-center', {
    duration: 0.8,
    scale: 0.8,
    opacity: 0,
    ease: 'power2.out'
}, '-=0.5')
.from('.cta-img-left', {
    duration: 0.8,
    x: -30,
    opacity: 0,
    ease: 'power2.out'
}, '-=0.6')
.from('.cta-img-right', {
    duration: 0.8,
    x: 30,
    opacity: 0,
    ease: 'power2.out'
}, '-=0.6');

// CTA background bubbles animation
gsap.to('.bubble-cta-1, .bubble-cta-3, .bubble-cta-5, .bubble-cta-7', {
    duration: 3,
    y: -10,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

gsap.to('.bubble-cta-2, .bubble-cta-4, .bubble-cta-6', {
    duration: 4,
    y: 10,
    repeat: -1,
    yoyo: true,
    ease: 'sine.inOut'
});

// Footer animation
gsap.from('.footer-content > div', {
    scrollTrigger: {
        trigger: '.footer',
        start: 'top 90%',
        end: 'bottom 10%',
        toggleActions: 'play none none reverse'
    },
    duration: 0.8,
    y: 30,
    opacity: 0,
    stagger: 0.1,
    ease: 'power2.out'
});

gsap.from('.social-icon', {
    scrollTrigger: {
        trigger: '.footer-social',
        start: 'top 90%',
        end: 'bottom 10%',
        toggleActions: 'play none none reverse'
    },
    duration: 0.6,
    scale: 0,
    opacity: 0,
    stagger: 0.05,
    ease: 'back.out(1.7)'
});

// Parallax effect for background elements
gsap.to('.bubble', {
    scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true
    },
    y: -100,
    ease: 'none'
});

gsap.to('.line', {
    scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true
    },
    rotation: 360,
    ease: 'none'
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            gsap.to(window, {
                duration: 1,
                scrollTo: {
                    y: target,
                    offsetY: 80
                },
                ease: 'power2.inOut'
            });
        }
    });
});

// Header background on scroll
gsap.to('.header', {
    scrollTrigger: {
        trigger: 'body',
        start: 'top -50',
        end: 'bottom bottom',
        toggleActions: 'play none none reverse'
    },
    background: 'rgba(255, 255, 255, 0.98)',
    duration: 0.3,
    ease: 'power2.out'
});

// Button hover animations
gsap.set('.btn', { transformOrigin: 'center center' });

document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        gsap.to(btn, {
            duration: 0.3,
            scale: 1.05,
            ease: 'power2.out'
        });
    });
    
    btn.addEventListener('mouseleave', () => {
        gsap.to(btn, {
            duration: 0.3,
            scale: 1,
            ease: 'power2.out'
        });
    });
});

// Project card hover animations
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            duration: 0.3,
            y: -10,
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.15)',
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            duration: 0.3,
            y: 0,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
            ease: 'power2.out'
        });
    });
});

// Blog card hover animations
document.querySelectorAll('.blog-card').forEach(card => {
    const image = card.querySelector('.blog-image img');
    
    card.addEventListener('mouseenter', () => {
        gsap.to(card, {
            duration: 0.3,
            y: -8,
            boxShadow: '0 15px 30px rgba(0, 0, 0, 0.15)',
            ease: 'power2.out'
        });
        
        gsap.to(image, {
            duration: 0.3,
            scale: 1.1,
            ease: 'power2.out'
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            duration: 0.3,
            y: 0,
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
            ease: 'power2.out'
        });
        
        gsap.to(image, {
            duration: 0.3,
            scale: 1,
            ease: 'power2.out'
        });
    });
});

// Loading animation
window.addEventListener('load', () => {
    gsap.to('.hero', {
        duration: 0.5,
        opacity: 1,
        ease: 'power2.out'
    });
});

// Responsive animations adjustments
function handleResize() {
    ScrollTrigger.refresh();
}

window.addEventListener('resize', handleResize);

// Initialize the page
document.addEventListener('DOMContentLoaded', () => {
    // Set initial states
    gsap.set('.hero', { opacity: 0 });
    
    // Show first testimonial
    showTestimonial(0);
    
    // Refresh ScrollTrigger
    ScrollTrigger.refresh();
});

console.log('🚀 Abstrak theme loaded successfully with GSAP animations!');