document.addEventListener('DOMContentLoaded', () => {

    // Open external website links in a new tab.
    document.querySelectorAll('a[href^="http://"], a[href^="https://"]').forEach(link => {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    });

    // ========================================================
    // 1. PAGE LOADER
    //    Supports both old (#loader) and new (#pageLoader) IDs
    // ========================================================
    const loader = document.getElementById('loader') || document.getElementById('pageLoader');
    const loaderBar  = document.querySelector('.loader-progress-bar');
    const loaderNum  = document.querySelector('.loader-number');

    // Animate the counter (00 → 100)
    if (loaderNum) {
        let count = 0;
        const counterInterval = setInterval(() => {
            count++;
            loaderNum.textContent = String(count).padStart(2, '0');
            if (count >= 100) clearInterval(counterInterval);
        }, 18); // ~1.8s total
    }

    // Hide loader after animation finishes
    const hideLoader = () => {
        if (!loader || loader.classList.contains('loaded')) return;
        loader.classList.add('loaded');   // for .page-loader
        loader.classList.add('hidden');   // for .loader (old)
        setTimeout(() => {
            loader.style.display = 'none'; // fully remove from paint
        }, 700);
    };

    window.addEventListener('load', () => {
        setTimeout(hideLoader, 1600);
    });

    // Mobile / Slow network fallback: Never stay stuck for more than 2.8 seconds
    setTimeout(hideLoader, 2800);


    // ========================================================
    // 2. CUSTOM CURSOR
    //    Supports both naming conventions:
    //    — New style : .cursor-dot / .cursor-circle
    //    — Old style : .cursor  / .cursor-follower
    // ========================================================
    const dot    = document.querySelector('.cursor-dot')    || document.querySelector('.cursor');
    const circle = document.querySelector('.cursor-circle') || document.querySelector('.cursor-follower');
    const glow   = document.querySelector('.mouse-glow');

    if (window.matchMedia("(pointer: fine)").matches) {
        let mouseX = 0, mouseY = 0;
        let circleX = 0, circleY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;

            // Dot follows instantly
            if (dot) {
                dot.style.left = mouseX + 'px';
                dot.style.top  = mouseY + 'px';
            }

            // Mouse glow follows with CSS transition
            if (glow) {
                glow.style.left = mouseX + 'px';
                glow.style.top  = mouseY + 'px';
            }
        });

        // Circle follows smoothly (lerp)
        function animateCircle() {
            circleX += (mouseX - circleX) * 0.15;
            circleY += (mouseY - circleY) * 0.15;

            if (circle) {
                circle.style.left = circleX + 'px';
                circle.style.top  = circleY + 'px';
            }
            requestAnimationFrame(animateCircle);
        }
        animateCircle();

        // Hover state on interactive elements
        const hoverTargets = document.querySelectorAll(
            'a, button, .magnetic, .project-card, .skill-item, .tool, [data-cursor]'
        );
        hoverTargets.forEach(el => {
            el.addEventListener('mouseenter', () => {
                if (circle) circle.classList.add('hover', 'active');
                if (dot)    dot.classList.add('active');
            });
            el.addEventListener('mouseleave', () => {
                if (circle) circle.classList.remove('hover', 'active');
                if (dot)    dot.classList.remove('active');
            });
        });

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            if (dot)    dot.style.opacity = '0';
            if (circle) circle.style.opacity = '0';
        });
        document.addEventListener('mouseenter', () => {
            if (dot)    dot.style.opacity = '1';
            if (circle) circle.style.opacity = '1';
        });
    } else {
        // Touch/mobile: hide cursor elements
        if (dot)    dot.style.display = 'none';
        if (circle) circle.style.display = 'none';
    }


    // ========================================================
    // 3. DARK / LIGHT MODE TOGGLE
    // ========================================================
    const themeBtn = document.getElementById('themeToggle');

    // Restore saved preference
    const saved = localStorage.getItem('theme') || 'dark';
    document.documentElement.setAttribute('data-theme', saved);
    if (themeBtn) themeBtn.textContent = saved === 'dark' ? '☀️' : '🌙';

    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('theme', next);
            themeBtn.textContent = next === 'dark' ? '☀️' : '🌙';
        });
    }


    // ========================================================
    // 4. MOBILE MENU TOGGLE
    // ========================================================
    const menuToggle = document.getElementById('menuBtn') || document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');

    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            menuToggle.classList.toggle('open');
            menuToggle.classList.toggle('active');
            mobileMenu.classList.toggle('open');
            mobileMenu.classList.toggle('active');
            document.body.classList.toggle('menu-open');
        });

        // Close when a link is clicked
        mobileMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('open');
                menuToggle.classList.remove('active');
                mobileMenu.classList.remove('open');
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            });
        });

        // Close on clicking outside / backdrop
        document.addEventListener('click', (e) => {
            if (mobileMenu.classList.contains('open') && !mobileMenu.contains(e.target) && !menuToggle.contains(e.target)) {
                menuToggle.classList.remove('open');
                menuToggle.classList.remove('active');
                mobileMenu.classList.remove('open');
                mobileMenu.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        });
    }


    // ========================================================
    // 5. MAGNETIC BUTTONS
    // ========================================================
    document.querySelectorAll('.magnetic').forEach(magnet => {
        magnet.addEventListener('mouseenter', () => {
            magnet.style.transition = 'none';
        });
        magnet.addEventListener('mousemove', (e) => {
            const pos = magnet.getBoundingClientRect();
            const x = (e.clientX - pos.left - pos.width  / 2) * 0.3;
            const y = (e.clientY - pos.top  - pos.height / 2) * 0.3;
            magnet.style.transform = `translate(${x}px, ${y}px)`;
        });
        magnet.addEventListener('mouseleave', () => {
            magnet.style.transition = 'transform 0.6s cubic-bezier(0.16,1,0.3,1)';
            magnet.style.transform = 'translate(0, 0)';
        });
    });


    // ========================================================
    // 6. SCROLL REVEAL (Intersection Observer)
    // ========================================================
    const revealObserver = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(
        '.reveal-text, .fade-up, .project-card, .skill-item, .tool'
    ).forEach(el => {
        if (!el.classList.contains('reveal-text')) el.classList.add('fade-up');
        revealObserver.observe(el);
    });


    // ========================================================
    // 7. SMOOTH ANCHOR SCROLLING
    // ========================================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});
