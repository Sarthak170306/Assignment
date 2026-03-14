// ==========================================================================
// Base Functionality (Menu & Scroll)
// ==========================================================================
const menuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links li a');
const navbar = document.querySelector('.navbar');

menuToggle.addEventListener('click', () => {
    menuToggle.classList.toggle('active');
    navLinks.classList.toggle('active');
    
    if(navLinks.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = '';
    }
});

document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    });
});

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    let current = '';
    if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 50) {
        current = 'contact';
    } else {
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= (sectionTop - 250)) {
                current = section.getAttribute('id');
            }
        });
    }

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.getAttribute('href').substring(1) === current) {
            item.classList.add('active');
        }
    });
});

// ==========================================================================
// Advanced Interactivity
// ==========================================================================

// 1. Custom Cursor
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');

// Only run cursor logic if screen is large (device has a mouse)
if (window.matchMedia("(min-width: 1025px)").matches) {
    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        // Smooth follow for outline
        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    // Add hover effect to clickable elements
    const clickables = document.querySelectorAll('a, button, input, textarea, .service-card');
    clickables.forEach(link => {
        link.addEventListener('mouseenter', () => {
            cursorOutline.classList.add('hover-active');
        });
        link.addEventListener('mouseleave', () => {
            cursorOutline.classList.remove('hover-active');
        });
    });
}

// 2. Scroll Reveal Animations via IntersectionObserver
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Optional: Stop observing once revealed
        }
    });
};

const revealOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const revealObserver = new IntersectionObserver(revealCallback, revealOptions);

revealElements.forEach(el => {
    revealObserver.observe(el);
});

// 3. Mouse Parallax Effect for Hero Elements
const heroSection = document.querySelector('.hero');
const floatingIcon = document.querySelector('.floating-icon');
const glowBg1 = document.querySelector('.glow-1');
const glowBg2 = document.querySelector('.glow-2');

if (window.matchMedia("(min-width: 1025px)").matches) {
    heroSection.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;

        floatingIcon.style.transform = `translate(${x * 2}px, ${y * 2}px)`;
        glowBg1.style.transform = `translate(${x * -3}px, ${y * -3}px)`;
        glowBg2.style.transform = `translate(${x * 4}px, ${y * 4}px)`;
    });

    heroSection.addEventListener('mouseleave', () => {
        floatingIcon.style.transform = 'translate(0, 0)';
        glowBg1.style.transform = 'translate(0, 0)';
        glowBg2.style.transform = 'translate(0, 0)';
    });
}

// 4. FAQ Accordion Interactivity
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        
        // Close all other items
        faqItems.forEach(otherItem => {
            otherItem.classList.remove('active');
        });

        // Toggle the clicked item
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

