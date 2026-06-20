document.addEventListener("DOMContentLoaded", () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Data for dynamic sections
    const steps = [
        { num: '01', title: 'Discovery', desc: 'We analyze your business, goals, and competition.' },
        { num: '02', title: 'Strategy', desc: 'We create a custom strategy that drives real results.' },
        { num: '03', title: 'Development', desc: 'We build high-performing solutions that scale.' },
        { num: '04', title: 'Launch', desc: 'We test, optimize and launch for maximum impact.' },
        { num: '05', title: 'Scale', desc: 'We scale campaigns and optimize for more growth.' }
    ];

    const projects = [
        { title: "Ecommerce Platform", category: "Web Development", image: "assets/project-1.png" },
        { title: "SaaS Dashboard", category: "Web Application", image: "assets/project-2.png" },
        { title: "Mobile Application", category: "App Development", image: "assets/project-3.png" }
    ];

    const stats = [
        { icon: "layers", value: '50+', label: 'Projects Delivered' },
        { icon: "trending-up", value: '200%', label: 'Average Growth' },
        { icon: "users", value: '95%', label: 'Client Retention' },
        { icon: "eye", value: '10M+', label: 'Ad Impressions Generated' }
    ];

    const reviews = [
        { text: "Within 3 months our leads increased by 280%. The team delivered beyond expectations!", name: "John D.", role: "CEO, ShopEase", avatar: "https://i.pravatar.cc/150?img=11" },
        { text: "Their performance marketing strategy helped us scale from 0 to 6 figures in revenue.", name: "Sarah K.", role: "Founder, FitTrack", avatar: "https://i.pravatar.cc/150?img=5" },
        { text: "Excellent communication, great results, and a true partner in our growth journey.", name: "Michael B.", role: "CTO, DataFlow", avatar: "https://i.pravatar.cc/150?img=12" },
        { text: "The best digital agency we've worked with. Highly skilled and results-driven.", name: "Emily R.", role: "Marketing Head, BizGrowth", avatar: "https://i.pravatar.cc/150?img=9" }
    ];

    // Render Process Timeline
    const timelineContainer = document.querySelector('.timeline');
    steps.forEach((step, index) => {
        const item = document.createElement('div');
        item.className = 'timeline-item';
        item.innerHTML = `
            <div class="timeline-marker">
                <div class="marker-circle">${step.num}</div>
                ${index < steps.length - 1 ? '<div class="marker-line"></div>' : ''}
            </div>
            <div class="timeline-content">
                <h3>${step.title}</h3>
                <p>${step.desc}</p>
            </div>
        `;
        timelineContainer.appendChild(item);
    });

    // Render Projects
    const projectsGrid = document.getElementById('projects-grid');
    projects.forEach(project => {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.innerHTML = `
            <img src="${project.image}" alt="${project.title}" class="project-image" />
            <div class="project-info">
                <h3>${project.title}</h3>
                <p>${project.category}</p>
            </div>
        `;
        projectsGrid.appendChild(card);
    });

    // Render Stats
    const statsGrid = document.getElementById('stats-grid');
    stats.forEach(stat => {
        const card = document.createElement('div');
        card.className = 'stat-card';
        card.innerHTML = `
            <div class="stat-icon-wrapper">
                <i data-lucide="${stat.icon}" class="text-primary" width="32"></i>
            </div>
            <div class="stat-info">
                <h3>${stat.value}</h3>
                <p>${stat.label}</p>
            </div>
        `;
        statsGrid.appendChild(card);
    });

    // Render Testimonials
    const testimonialsGrid = document.getElementById('testimonials-grid');
    reviews.forEach(review => {
        const card = document.createElement('div');
        card.className = 'card testimonial-card';
        let starsHtml = '';
        for(let i = 0; i < 5; i++) {
            starsHtml += `<i data-lucide="star" width="16" fill="var(--primary-color)" color="var(--primary-color)"></i>`;
        }
        card.innerHTML = `
            <div class="stars">${starsHtml}</div>
            <p class="quote">"${review.text}"</p>
            <div class="author">
                <img src="${review.avatar}" alt="${review.name}" class="avatar" />
                <div class="author-info">
                    <h4>${review.name}</h4>
                    <p>${review.role}</p>
                </div>
            </div>
        `;
        testimonialsGrid.appendChild(card);
    });

    // Re-initialize Lucide Icons for dynamically added elements
    lucide.createIcons();

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.section-heading, .section-subtitle, .about-desc, .expertise-card, .timeline-item, .project-card, .stat-card, .testimonial-card, .cta-box');
    
    revealElements.forEach((el, index) => {
        el.classList.add('reveal');
        if (el.classList.contains('expertise-card') || el.classList.contains('project-card') || el.classList.contains('stat-card') || el.classList.contains('testimonial-card') || el.classList.contains('timeline-item')) {
            const delayClass = 'reveal-delay-' + ((index % 4) + 1);
            el.classList.add(delayClass);
        }
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -100px 0px" });

    document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

    // --- Premium Popup Logic ---
    const popup = document.getElementById('consultation-popup');
    const closeBtn = document.getElementById('close-popup');
    
    if (popup && closeBtn) {
        // Open popup when clicking CTA buttons
        const openBtns = document.querySelectorAll('.btn-primary');
        openBtns.forEach(btn => {
            const text = btn.textContent.toLowerCase();
            if (text.includes('consultation') || text.includes('strategy call')) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    popup.classList.add('active');
                });
            }
        });

        // Close popup logic
        const closePopup = () => popup.classList.remove('active');
        closeBtn.addEventListener('click', closePopup);
        popup.addEventListener('click', (e) => {
            if (e.target === popup) closePopup();
        });
    }

    // --- Mobile Menu & Navigation ---
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
            const icon = navLinksContainer.classList.contains('active') ? 'x' : 'menu';
            mobileMenuBtn.innerHTML = `<i data-lucide="${icon}" width="28"></i>`;
            lucide.createIcons();
        });
    }

    // Close menu when link clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
                mobileMenuBtn.innerHTML = `<i data-lucide="menu" width="28"></i>`;
                lucide.createIcons();
            }
        });
    });

    // Optional: Smooth scroll stub to prevent link jumping
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            if(link.getAttribute('href') === '#') e.preventDefault();
        });
    });

    // Auto trigger popup on 3rd section (services)
    const servicesSection = document.getElementById('services');
    let autoPopupTriggered = false;

    if (servicesSection && popup) {
        const popupObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !autoPopupTriggered) {
                    setTimeout(() => {
                        if(!popup.classList.contains('active')) {
                            popup.classList.add('active');
                        }
                    }, 800); // 800ms delay for smooth UX
                    autoPopupTriggered = true;
                    popupObserver.disconnect();
                }
            });
        }, { threshold: 0.3 });

        popupObserver.observe(servicesSection);
    }

    // Scroll Spy for active navigation link
    const sections = document.querySelectorAll('section[id]');
    window.addEventListener('scroll', () => {
        const scrollY = window.pageYOffset;
        sections.forEach(current => {
            const sectionHeight = current.offsetHeight;
            const sectionTop = current.offsetTop - 150;
            const sectionId = current.getAttribute('id');
            const link = document.querySelector('.nav-links a[href*=' + sectionId + ']');
            
            if (link) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLinks.forEach(l => l.classList.remove('active'));
                    link.classList.add('active');
                }
            }
        });
    });
});
