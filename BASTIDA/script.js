/**
 * ============================================
 * ELITE PORTFOLIO - SCRIPT.JS (FIRE 3D EDITION)
 * Whendel Bryan Bastida | Full Stack Developer
 * ============================================
 */

(function() {
    'use strict';

    const DOM = {
        loader: document.getElementById('loaderScreen'),
        loaderLogo: document.getElementById('loaderLogo'),
        loaderProgressBar: document.getElementById('loaderProgressBar'),
        loaderPercentage: document.getElementById('loaderPercentage'),
        loaderStatus: document.getElementById('loaderStatus'),
        navbar: document.getElementById('navbar'),
        navMenu: document.getElementById('navMenu'),
        hamburger: document.getElementById('hamburger'),
        navLinks: document.querySelectorAll('.nav-link'),
        cursorDot: document.getElementById('cursorDot'),
        cursorOutline: document.getElementById('cursorOutline'),
        cursorTrail: document.getElementById('cursorTrail'),
        heroParticles: document.getElementById('heroParticles'),
        heroFloatingShapes: document.getElementById('heroFloatingShapes'),
        heroGreeting: document.getElementById('heroGreeting'),
        heroNameLines: document.querySelectorAll('.hero-name-line'),
        heroTyping: document.getElementById('typingText'),
        heroDescription: document.getElementById('heroDescription'),
        heroButtons: document.getElementById('heroButtons'),
        heroSocial: document.getElementById('heroSocial'),
        heroImageContainer: document.getElementById('heroImageContainer'),
        heroImageWrapper: document.getElementById('heroImageWrapper'),
        contactForm: document.getElementById('contactForm'),
        submitBtn: document.getElementById('submitBtn'),
        btnLoader: document.getElementById('btnLoader'),
        formSuccess: document.getElementById('formSuccess'),
        scrollTop: document.getElementById('scrollTop'),
        filterBtns: document.querySelectorAll('.filter-btn'),
        projectCards: document.querySelectorAll('.project-card'),
        statCards: document.querySelectorAll('.stat-card'),
        skillItems: document.querySelectorAll('.skill-item'),
        currentYear: document.getElementById('currentYear'),
        timelineLine: document.getElementById('timelineLine'),
    };

    const state = {
        isLoaded: false,
        scrollProgress: 0,
        mouseX: 0, mouseY: 0,
        cursorX: 0, cursorY: 0,
        trailX: 0, trailY: 0,
        typingIndex: 0,
        typingTexts: ['Full Stack Developer','React Specialist','PHP Expert','UI/UX Enthusiast','Problem Solver'],
        typingTextIndex: 0,
        isDeleting: false,
        typingSpeed: 100,
    };

    // ===== LOADER =====
    function initLoader() {
        const statuses = ['Initializing...','Loading assets...','Preparing animations...','Almost ready...','Welcome!'];
        let progress = 0;
        const duration = 2500, interval = 30;
        const increment = 100 / (duration / interval);

        const loaderInterval = setInterval(() => {
            progress += increment;
            if (progress >= 100) {
                progress = 100;
                clearInterval(loaderInterval);
                setTimeout(() => { hideLoader(); }, 500);
            }
            const statusIndex = Math.min(Math.floor((progress / 100) * statuses.length), statuses.length - 1);
            DOM.loaderProgressBar.style.width = progress + '%';
            DOM.loaderPercentage.textContent = Math.floor(progress) + '%';
            DOM.loaderStatus.textContent = statuses[statusIndex];
        }, interval);

        gsap.to(DOM.loaderLogo, { opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)', delay: 0.2 });
    }

    function hideLoader() {
        gsap.to(DOM.loader, {
            opacity: 0, duration: 0.8, ease: 'power2.inOut',
            onComplete: () => {
                DOM.loader.classList.add('hidden');
                state.isLoaded = true;
                document.body.classList.add('loaded');
                initHeroAnimations();
            }
        });
    }

    // ===== CUSTOM CURSOR =====
    function initCustomCursor() {
        if (window.matchMedia('(pointer: coarse)').matches) return;

        document.addEventListener('mousemove', (e) => {
            state.mouseX = e.clientX;
            state.mouseY = e.clientY;
        });

        const magneticElements = document.querySelectorAll('.magnetic-btn, .nav-link, .social-link, .project-link, .filter-btn, .contact-social-link');

        magneticElements.forEach(el => {
            el.addEventListener('mouseenter', () => { DOM.cursorOutline.classList.add('hovering'); });
            el.addEventListener('mouseleave', () => {
                DOM.cursorOutline.classList.remove('hovering');
                gsap.to(el, { x: 0, y: 0, duration: 0.3, ease: 'power2.out' });
            });
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                gsap.to(el, { x: x * 0.3, y: y * 0.3, duration: 0.3, ease: 'power2.out' });
            });
        });

        animateCursor();
    }

    function animateCursor() {
        if (!state.isLoaded) { requestAnimationFrame(animateCursor); return; }
        state.cursorX += (state.mouseX - state.cursorX) * 0.15;
        state.cursorY += (state.mouseY - state.cursorY) * 0.15;
        state.trailX += (state.mouseX - state.trailX) * 0.08;
        state.trailY += (state.mouseY - state.trailY) * 0.08;

        DOM.cursorDot.style.left = state.mouseX + 'px';
        DOM.cursorDot.style.top = state.mouseY + 'px';
        DOM.cursorOutline.style.left = state.cursorX + 'px';
        DOM.cursorOutline.style.top = state.cursorY + 'px';
        DOM.cursorTrail.style.left = state.trailX + 'px';
        DOM.cursorTrail.style.top = state.trailY + 'px';

        requestAnimationFrame(animateCursor);
    }

    // ===== NAVIGATION =====
    function initNavigation() {
        window.addEventListener('scroll', () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            state.scrollProgress = (scrollTop / docHeight) * 100;
            DOM.navbar.style.setProperty('--scroll-progress', state.scrollProgress + '%');

            if (scrollTop > 50) { DOM.navbar.classList.add('scrolled'); }
            else { DOM.navbar.classList.remove('scrolled'); }

            if (scrollTop > 500) { DOM.scrollTop.classList.add('visible'); }
            else { DOM.scrollTop.classList.remove('visible'); }

            updateActiveSection();
        });

        DOM.hamburger.addEventListener('click', () => {
            DOM.hamburger.classList.toggle('active');
            DOM.navMenu.classList.toggle('active');
        });

        DOM.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                DOM.hamburger.classList.remove('active');
                DOM.navMenu.classList.remove('active');
            });
        });

        DOM.scrollTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    function updateActiveSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollPos >= top && scrollPos < top + height) {
                DOM.navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) { link.classList.add('active'); }
                });
            }
        });
    }

    // ===== FIRE PARTICLES (Canvas) =====
    function initHeroParticles() {
        const canvas = DOM.heroParticles;
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationId;

        function resize() {
            canvas.width = canvas.offsetWidth;
            canvas.height = canvas.offsetHeight;
        }
        resize();
        window.addEventListener('resize', resize);

        // Fire color palette
        const fireColors = [
            { r: 255, g: 200, b: 0 },   // Yellow
            { r: 255, g: 140, b: 0 },   // Orange
            { r: 255, g: 80, b: 0 },    // Deep orange
            { r: 255, g: 40, b: 0 },    // Red-orange
            { r: 255, g: 20, b: 40 },   // Red
        ];

        class FireParticle {
            constructor() { this.reset(); }

            reset() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + Math.random() * 100;
                this.size = Math.random() * 3 + 1;
                this.speedY = -(Math.random() * 2 + 0.5);
                this.speedX = (Math.random() - 0.5) * 1;
                this.opacity = Math.random() * 0.6 + 0.2;
                this.life = Math.random() * 100 + 50;
                this.maxLife = this.life;
                const color = fireColors[Math.floor(Math.random() * fireColors.length)];
                this.r = color.r; this.g = color.g; this.b = color.b;
                this.flicker = Math.random() * 0.1;
            }

            update() {
                this.x += this.speedX + Math.sin(this.life * 0.05) * 0.5;
                this.y += this.speedY;
                this.life--;
                this.opacity = (this.life / this.maxLife) * (0.6 + Math.sin(Date.now() * 0.01 + this.flicker) * 0.2);
                this.size *= 0.995;

                // Mouse interaction - particles avoid mouse
                const dx = state.mouseX - this.x;
                const dy = state.mouseY - this.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 100) {
                    const force = (100 - dist) / 100;
                    this.x -= dx * force * 0.03;
                    this.y -= dy * force * 0.03;
                }

                if (this.life <= 0 || this.y < -50 || this.size < 0.5) {
                    this.reset();
                }
            }

            draw() {
                const gradient = ctx.createRadialGradient(
                    this.x, this.y, 0,
                    this.x, this.y, this.size * 2
                );
                gradient.addColorStop(0, `rgba(${this.r},${this.g},${this.b},${this.opacity})`);
                gradient.addColorStop(0.4, `rgba(${this.r},${this.g * 0.7},${this.b * 0.3},${this.opacity * 0.5})`);
                gradient.addColorStop(1, `rgba(${this.r},${this.g * 0.3},${this.b * 0.1},0)`);

                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
                ctx.fillStyle = gradient;
                ctx.fill();
            }
        }

        // Create fire particles
        const particleCount = Math.min(150, Math.floor(canvas.width * canvas.height / 8000));
        for (let i = 0; i < particleCount; i++) {
            const p = new FireParticle();
            p.y = Math.random() * canvas.height;
            particles.push(p);
        }

        // Ember particles (smaller, faster)
        class Ember {
            constructor() { this.reset(); }
            reset() {
                this.x = Math.random() * canvas.width;
                this.y = canvas.height + Math.random() * 50;
                this.size = Math.random() * 2 + 0.5;
                this.speedY = -(Math.random() * 4 + 2);
                this.speedX = (Math.random() - 0.5) * 2;
                this.opacity = Math.random() * 0.8 + 0.2;
                this.life = Math.random() * 60 + 30;
                this.maxLife = this.life;
            }
            update() {
                this.x += this.speedX + Math.sin(this.life * 0.1) * 1;
                this.y += this.speedY;
                this.life--;
                this.opacity = (this.life / this.maxLife) * 0.8;
                if (this.life <= 0 || this.y < -20) { this.reset(); }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(255,${150 + Math.random() * 50},0,${this.opacity})`;
                ctx.shadowBlur = 10;
                ctx.shadowColor = `rgba(255,100,0,${this.opacity})`;
                ctx.fill();
                ctx.shadowBlur = 0;
            }
        }

        const embers = [];
        for (let i = 0; i < 30; i++) {
            const e = new Ember();
            e.y = Math.random() * canvas.height;
            embers.push(e);
        }

        function animate() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Draw fire glow at bottom
            const fireGlow = ctx.createRadialGradient(
                canvas.width / 2, canvas.height, 0,
                canvas.width / 2, canvas.height, canvas.width * 0.6
            );
            fireGlow.addColorStop(0, 'rgba(255,80,0,0.08)');
            fireGlow.addColorStop(0.5, 'rgba(255,40,0,0.04)');
            fireGlow.addColorStop(1, 'transparent');
            ctx.fillStyle = fireGlow;
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => { p.update(); p.draw(); });
            embers.forEach(e => { e.update(); e.draw(); });

            animationId = requestAnimationFrame(animate);
        }

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) { animate(); }
                else { cancelAnimationFrame(animationId); }
            });
        }, { threshold: 0.1 });

        observer.observe(canvas);
    }

    // ===== FLOATING SHAPES & EMBERS =====
    function initFloatingShapes() {
        const container = DOM.heroFloatingShapes;

        // Large fire glow shapes
        const shapes = [
            { size: 400, x: '20%', y: '80%', delay: '0s', duration: '12s' },
            { size: 300, x: '70%', y: '85%', delay: '4s', duration: '15s' },
            { size: 350, x: '50%', y: '90%', delay: '8s', duration: '10s' },
            { size: 250, x: '85%', y: '75%', delay: '2s', duration: '14s' },
        ];

        shapes.forEach((shape, i) => {
            const div = document.createElement('div');
            div.className = 'floating-shape';
            div.style.width = shape.size + 'px';
            div.style.height = shape.size + 'px';
            div.style.left = shape.x;
            div.style.top = shape.y;
            div.style.animationDelay = shape.delay;
            div.style.animationDuration = shape.duration;
            container.appendChild(div);
        });

        // Ember particles (DOM elements)
        for (let i = 0; i < 20; i++) {
            const ember = document.createElement('div');
            ember.className = 'ember';
            ember.style.left = Math.random() * 100 + '%';
            ember.style.bottom = Math.random() * 20 + '%';
            ember.style.animationDelay = Math.random() * 6 + 's';
            ember.style.animationDuration = (4 + Math.random() * 4) + 's';
            ember.style.width = (2 + Math.random() * 3) + 'px';
            ember.style.height = ember.style.width;
            container.appendChild(ember);
        }
    }

    // ===== HERO ANIMATIONS =====
    function initHeroAnimations() {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.to(DOM.heroGreeting, { opacity: 1, y: 0, duration: 0.6 })
        .to(DOM.heroNameLines, { opacity: 1, y: 0, duration: 0.8, stagger: 0.15 }, '-=0.3')
        .to(DOM.heroDescription, { opacity: 1, y: 0, duration: 0.6 }, '-=0.4')
        .to(DOM.heroButtons, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
        .to(DOM.heroSocial, { opacity: 1, y: 0, duration: 0.6 }, '-=0.3')
        .to(DOM.heroImageContainer, { opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.2)' }, '-=0.8');

        setTimeout(() => { typeWriter(); }, 1500);
    }

    // ===== TYPING ANIMATION =====
    function typeWriter() {
        const currentText = state.typingTexts[state.typingTextIndex];
        if (state.isDeleting) {
            DOM.heroTyping.textContent = currentText.substring(0, state.typingIndex - 1);
            state.typingIndex--;
            state.typingSpeed = 50;
        } else {
            DOM.heroTyping.textContent = currentText.substring(0, state.typingIndex + 1);
            state.typingIndex++;
            state.typingSpeed = 100;
        }
        if (!state.isDeleting && state.typingIndex === currentText.length) {
            state.isDeleting = true;
            state.typingSpeed = 2000;
        } else if (state.isDeleting && state.typingIndex === 0) {
            state.isDeleting = false;
            state.typingTextIndex = (state.typingTextIndex + 1) % state.typingTexts.length;
            state.typingSpeed = 500;
        }
        setTimeout(typeWriter, state.typingSpeed);
    }

    // ===== SCROLL ANIMATIONS (GSAP ScrollTrigger) =====
    function initScrollAnimations() {
        gsap.registerPlugin(ScrollTrigger);

        gsap.utils.toArray('.section-header').forEach(header => {
            gsap.from(header.children, {
                scrollTrigger: { trigger: header, start: 'top 85%', toggleActions: 'play none none none' },
                y: 40, opacity: 0, duration: 0.8, stagger: 0.15, ease: 'power3.out'
            });
        });

        gsap.from('.about-image-side', {
            scrollTrigger: { trigger: '.about', start: 'top 70%' },
            x: -60, opacity: 0, duration: 1, ease: 'power3.out'
        });
        gsap.from('.about-text-side', {
            scrollTrigger: { trigger: '.about', start: 'top 70%' },
            x: 60, opacity: 0, duration: 1, ease: 'power3.out'
        });

        DOM.statCards.forEach(card => {
            const target = parseInt(card.dataset.count);
            const numberEl = card.querySelector('.stat-number');
            ScrollTrigger.create({
                trigger: card, start: 'top 85%',
                onEnter: () => { animateCounter(numberEl, target); },
                once: true
            });
        });

        DOM.skillItems.forEach(item => {
            const level = item.dataset.level;
            const progressBar = item.querySelector('.skill-progress');
            ScrollTrigger.create({
                trigger: item, start: 'top 90%',
                onEnter: () => { progressBar.style.width = level + '%'; },
                once: true
            });
        });

        DOM.projectCards.forEach((card, i) => {
            gsap.to(card, {
                scrollTrigger: { trigger: card, start: 'top 90%' },
                opacity: 1, y: 0, duration: 0.8, delay: i * 0.1, ease: 'power3.out'
            });
        });

        gsap.utils.toArray('.timeline-item').forEach((item, i) => {
            const direction = i % 2 === 0 ? -60 : 60;
            gsap.from(item, {
                scrollTrigger: { trigger: item, start: 'top 85%' },
                x: direction, opacity: 0, duration: 0.8, ease: 'power3.out'
            });
        });

        ScrollTrigger.create({
            trigger: '.timeline-container', start: 'top 70%', end: 'bottom 70%',
            onUpdate: (self) => {
                if (DOM.timelineLine) {
                    DOM.timelineLine.style.setProperty('--timeline-progress', (self.progress * 100) + '%');
                }
            }
        });

        gsap.utils.toArray('.service-card').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: { trigger: card, start: 'top 90%' },
                y: 50, opacity: 0, duration: 0.6, delay: i * 0.1, ease: 'power3.out'
            });
        });

        gsap.from('.contact-info-side', {
            scrollTrigger: { trigger: '.contact', start: 'top 70%' },
            x: -60, opacity: 0, duration: 1, ease: 'power3.out'
        });
        gsap.from('.contact-form-side', {
            scrollTrigger: { trigger: '.contact', start: 'top 70%' },
            x: 60, opacity: 0, duration: 1, ease: 'power3.out'
        });

        gsap.to('.hero-image-wrapper', {
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
            y: 100, ease: 'none'
        });
        gsap.to('.hero-text', {
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1 },
            y: -50, opacity: 0.3, ease: 'none'
        });
    }

    // ===== COUNTER ANIMATION =====
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 60;
        const duration = 1500;
        const stepTime = duration / 60;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) { current = target; clearInterval(timer); }
            element.textContent = Math.floor(current) + '+';
        }, stepTime);
    }

    // ===== PROJECT FILTER =====
    function initProjectFilter() {
        DOM.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                const filter = btn.dataset.filter;
                DOM.filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                DOM.projectCards.forEach(card => {
                    const category = card.dataset.category;
                    if (filter === 'all' || category === filter) {
                        gsap.to(card, { opacity: 1, scale: 1, duration: 0.4, display: 'block', ease: 'power2.out' });
                    } else {
                        gsap.to(card, { opacity: 0, scale: 0.8, duration: 0.4, display: 'none', ease: 'power2.in' });
                    }
                });
            });
        });
    }

    // ===== CONTACT FORM =====
    function initContactForm() {
        DOM.contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const name = document.getElementById('formName');
            const email = document.getElementById('formEmail');
            const subject = document.getElementById('formSubject');
            const message = document.getElementById('formMessage');
            let isValid = true;

            if (!name.value.trim()) { showError(name, 'nameError'); isValid = false; }
            else { hideError(name, 'nameError'); }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email.value)) { showError(email, 'emailError'); isValid = false; }
            else { hideError(email, 'emailError'); }

            if (!subject.value.trim()) { showError(subject, 'subjectError'); isValid = false; }
            else { hideError(subject, 'subjectError'); }

            if (!message.value.trim()) { showError(message, 'messageError'); isValid = false; }
            else { hideError(message, 'messageError'); }

            if (isValid) {
                DOM.btnLoader.classList.add('active');
                DOM.submitBtn.disabled = true;
                setTimeout(() => {
                    DOM.btnLoader.classList.remove('active');
                    DOM.submitBtn.disabled = false;
                    DOM.formSuccess.classList.add('visible');
                    DOM.contactForm.reset();
                    setTimeout(() => { DOM.formSuccess.classList.remove('visible'); }, 5000);
                }, 2000);
            }
        });

        ['formName', 'formEmail', 'formSubject', 'formMessage'].forEach(id => {
            const input = document.getElementById(id);
            const errorId = id.replace('form', '').toLowerCase() + 'Error';
            input.addEventListener('input', () => { hideError(input, errorId); });
            input.addEventListener('blur', () => { if (!input.value.trim()) { showError(input, errorId); } });
        });
    }

    function showError(input, errorId) {
        input.classList.add('error');
        document.getElementById(errorId).classList.add('visible');
    }
    function hideError(input, errorId) {
        input.classList.remove('error');
        document.getElementById(errorId).classList.remove('visible');
    }

    // ===== 3D TILT EFFECT =====
    function initTiltEffect() {
        const tiltElements = document.querySelectorAll('.project-card-inner, .service-card, .stat-card, .skill-category, .timeline-content');

        tiltElements.forEach(el => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = (y - centerY) / centerY * -8;
                const rotateY = (x - centerX) / centerX * 8;
                el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
            });

            el.addEventListener('mouseleave', () => {
                el.style.transform = '';
            });
        });
    }

    // ===== CURRENT YEAR =====
    function initCurrentYear() {
        if (DOM.currentYear) { DOM.currentYear.textContent = new Date().getFullYear(); }
    }

    // ===== SMOOTH SCROLL =====
    function initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offset = 80;
                    const targetPosition = target.getBoundingClientRect().top + window.scrollY - offset;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }
            });
        });
    }

    // ===== HERO IMAGE MOUSE FOLLOW =====
    function initHeroImageGlow() {
        const wrapper = DOM.heroImageWrapper;
        if (!wrapper) return;
        wrapper.addEventListener('mousemove', (e) => {
            const rect = wrapper.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width) * 100;
            const y = ((e.clientY - rect.top) / rect.height) * 100;
            wrapper.style.setProperty('--glow-x', x + '%');
            wrapper.style.setProperty('--glow-y', y + '%');
        });
    }

    // ===== FIRE MOUSE TRAIL =====
    function initFireMouseTrail() {
        if (window.matchMedia('(pointer: coarse)').matches) return;

        const trailContainer = document.createElement('div');
        trailContainer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:9998;overflow:hidden;';
        document.body.appendChild(trailContainer);

        let particles = [];

        document.addEventListener('mousemove', (e) => {
            if (Math.random() > 0.7) return; // Limit particle creation

            const particle = document.createElement('div');
            const size = Math.random() * 6 + 2;
            const colors = ['#ff4400', '#ff6600', '#ff8800', '#ffcc00', '#ff2200'];
            const color = colors[Math.floor(Math.random() * colors.length)];

            particle.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: ${color};
                border-radius: 50%;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                pointer-events: none;
                box-shadow: 0 0 ${size * 2}px ${color}, 0 0 ${size * 4}px ${color};
                opacity: 0.8;
                transition: all 1s ease-out;
            `;

            trailContainer.appendChild(particle);
            particles.push(particle);

            // Animate and remove
            requestAnimationFrame(() => {
                particle.style.transform = `translate(${(Math.random() - 0.5) * 50}px, ${-Math.random() * 80}px) scale(0)`;
                particle.style.opacity = '0';
            });

            setTimeout(() => {
                particle.remove();
                particles = particles.filter(p => p !== particle);
            }, 1000);
        });
    }

    // ===== INIT ALL =====
    function init() {
        initLoader();
        initCustomCursor();
        initNavigation();
        initHeroParticles();
        initFloatingShapes();
        initScrollAnimations();
        initProjectFilter();
        initContactForm();
        initTiltEffect();
        initCurrentYear();
        initSmoothScroll();
        initHeroImageGlow();
        initFireMouseTrail();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();