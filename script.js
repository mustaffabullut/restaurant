/* ======================================================
   BULUT HUKUK BÜROSU — script.js
   Features: Smooth scroll, navbar, reveal animations,
   package tabs, back-to-top, form handling
   ====================================================== */

(function () {
    'use strict';

    /* ─── Navbar scroll effect ─── */
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        if (window.scrollY > 400) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }, { passive: true });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* ─── Hamburger menu ─── */
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        const spans = hamburger.querySelectorAll('span');
        const isOpen = navLinks.classList.contains('open');
        spans[0].style.transform = isOpen ? 'translateY(7px) rotate(45deg)' : '';
        spans[1].style.opacity = isOpen ? '0' : '';
        spans[2].style.transform = isOpen ? 'translateY(-7px) rotate(-45deg)' : '';
    });

    // Close nav on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            const spans = hamburger.querySelectorAll('span');
            spans.forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
        });
    });

    /* ─── Hero background parallax + load ─── */
    const heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        setTimeout(() => heroBg.classList.add('loaded'), 100);
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            heroBg.style.transform = `translateY(${scrolled * 0.25}px) scale(1)`;
        }, { passive: true });
    }

    /* ─── Intersection Observer for reveal animations ─── */
    const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = el.dataset.delay ? parseInt(el.dataset.delay) : 0;
                setTimeout(() => {
                    el.classList.add('visible');
                }, delay);
                revealObserver.unobserve(el);
            }
        });
    }, {
        threshold: 0.12,
        rootMargin: '0px 0px -50px 0px'
    });

    revealEls.forEach(el => revealObserver.observe(el));

    /* ─── Active nav link on scroll ─── */
    const sections = document.querySelectorAll('section[id]');

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, { threshold: 0.4 });

    sections.forEach(s => navObserver.observe(s));

    /* ─── Package preview tabs eliminated ─── */

    /* ─── Counter animation ─── */
    const statNums = document.querySelectorAll('.stat-num');

    function animateCounter(el) {
        const raw = el.textContent.trim();
        const hasPlus = raw.includes('+');
        const hasPercent = raw.includes('%');
        const match = raw.match(/[\d.]+/);
        if (!match) return;

        const target = parseFloat(match[0]);
        const duration = 2000;
        const start = performance.now();

        function update(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(eased * target);
            el.textContent = (current >= 1000 ? current.toLocaleString('tr-TR') : current) + (hasPlus ? '+' : '') + (hasPercent ? '%' : '');

            if (progress < 1) requestAnimationFrame(update);
        }

        requestAnimationFrame(update);
    }

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                counterObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNums.forEach(el => counterObserver.observe(el));

    /* ─── Contact form handling ─── */
    const contactForm = document.getElementById('contactForm');
    const formSuccess = document.getElementById('formSuccess');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Gönderiliyor...';
            submitBtn.disabled = true;

            // Simulate network delay (replace with actual email service)
            await new Promise(resolve => setTimeout(resolve, 1800));

            submitBtn.style.display = 'none';
            formSuccess.classList.add('visible');
            contactForm.reset();

            // Restore button after 6 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.style.display = '';
                formSuccess.classList.remove('visible');
            }, 6000);
        });
    }

    /* ─── Phone input formatter ─── */
    const phoneInput = document.getElementById('phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let val = e.target.value.replace(/\D/g, '');
            if (val.startsWith('90')) val = val.slice(2);
            if (val.length > 10) val = val.slice(0, 10);

            let formatted = '+90';
            if (val.length > 0) formatted += ' (' + val.slice(0, 3);
            if (val.length >= 3) formatted += ') ' + val.slice(3, 6);
            if (val.length >= 6) formatted += ' ' + val.slice(6, 8);
            if (val.length >= 8) formatted += ' ' + val.slice(8, 10);

            e.target.value = val.length > 0 ? formatted : '';
        });
    }

    /* ─── Smooth scroll for anchor links ─── */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                e.preventDefault();
                const offset = 80; // navbar height
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    /* ─── Practice cards hover tilt ─── */
    document.querySelectorAll('.practice-card, .why-card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
            card.style.transform = `translateY(-8px) perspective(600px) rotateX(${y}deg) rotateY(${x}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });

    /* ─── Newsletter / blog card hover glow ─── */
    document.querySelectorAll('.blog-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.boxShadow = '0 20px 60px rgba(17,17,17,0.15), 0 0 0 1px rgba(217,119,6,0.1)';
        });
        card.addEventListener('mouseleave', () => {
            card.style.boxShadow = '';
        });
    });

    console.log('%cBulut Restorant | Website Loaded ✓', 'color:#D97706; font-weight:700; font-size:14px;');

})();
