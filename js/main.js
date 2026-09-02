// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

document.addEventListener("DOMContentLoaded", () => {
    initCursor();
    initMobileMenu();
    initAnimations();
    initMagneticButtons();
});

// 1. Custom Cursor
function initCursor() {
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (window.matchMedia("(pointer: fine)").matches && cursor && follower) {
        let posX = 0, posY = 0;
        let mouseX = 0, mouseY = 0;
        
        gsap.to({}, {
            duration: 0.016,
            repeat: -1,
            onRepeat: () => {
                posX += (mouseX - posX) / 9;
                posY += (mouseY - posY) / 9;
                gsap.set(follower, { css: { left: posX, top: posY } });
                gsap.set(cursor, { css: { left: mouseX, top: mouseY } });
            }
        });
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const hoverElements = document.querySelectorAll('a, button, .project-card, .btn');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('active');
                follower.style.opacity = '0';
            });
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('active');
                follower.style.opacity = '1';
            });
        });
    }
}

// 2. Mobile Menu
function initMobileMenu() {
    const menuBtn = document.querySelector('.menu-btn');
    if (!document.querySelector('.mobile-menu') && menuBtn) {
        const mobileMenu = document.createElement('div');
        mobileMenu.className = 'mobile-menu';
        mobileMenu.innerHTML = `
            <a href="index.html">Home</a>
            <a href="work.html">Work</a>
            <a href="about.html">About</a>
            <a href="services.html">Services</a>
            <a href="contact.html">Contact</a>
        `;
        document.body.appendChild(mobileMenu);
        
        menuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            menuBtn.textContent = mobileMenu.classList.contains('active') ? 'CLOSE' : 'MENU';
            
            // Stop lenis when menu is open
            if(mobileMenu.classList.contains('active')) {
                lenis.stop();
            } else {
                lenis.start();
            }
        });
    }
}

// 3. Magnetic Buttons
function initMagneticButtons() {
    const magnets = document.querySelectorAll('.btn');
    magnets.forEach(magnet => {
        magnet.addEventListener('mousemove', function(e) {
            const position = magnet.getBoundingClientRect();
            const x = e.pageX - position.left - position.width / 2;
            const y = e.pageY - position.top - position.height / 2;
            
            gsap.to(magnet, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 1,
                ease: "power4.out"
            });
        });
        
        magnet.addEventListener('mouseleave', function() {
            gsap.to(magnet, {
                x: 0,
                y: 0,
                duration: 1,
                ease: "elastic.out(1, 0.3)"
            });
        });
    });
}

// 4. Scroll & Entrance Animations (GSAP)
function initAnimations() {
    // Reveal Text
    const revealTexts = document.querySelectorAll('.reveal-text');
    revealTexts.forEach(text => {
        if (!text.querySelector('span')) {
            const content = text.innerHTML;
            text.innerHTML = `<span>${content}</span>`;
        }
        
        gsap.to(text.querySelector('span'), {
            y: "0%",
            duration: 1.5,
            ease: "power4.out",
            scrollTrigger: {
                trigger: text,
                start: "top 90%",
            }
        });
    });

    // Fade up elements
    const fadeUps = document.querySelectorAll('.fade-up');
    fadeUps.forEach((el) => {
        gsap.to(el, {
            y: 0,
            opacity: 1,
            duration: 1.2,
            ease: "power3.out",
            scrollTrigger: {
                trigger: el,
                start: "top 85%",
            }
        });
    });
    
    // Parallax Images
    const parallaxImgs = document.querySelectorAll('.img-wrapper img, .hero-visual img');
    parallaxImgs.forEach(img => {
        gsap.to(img, {
            yPercent: 20,
            ease: "none",
            scrollTrigger: {
                trigger: img.parentNode,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            }
        });
    });
}

