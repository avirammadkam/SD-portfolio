document.addEventListener('DOMContentLoaded', () => {
    // -------------------------------------------------------------
    // 1. Core State & Data
    // -------------------------------------------------------------
    const mockProjects = {
        'project-1': {
            title: 'Smart Farm IoT Dashboard',
            type: 'Web Development / IoT',
            image: 'assets/project1.png',
            tags: ['React', 'Node.js', 'MQTT', 'Chart.js', 'MongoDB'],
            date: 'Fall 2025',
            role: 'Lead Developer',
            duration: '3 Months',
            link: 'https://github.com/example/smart-farm-iot',
            desc: 'Developed a real-time IoT monitoring system for university greenhouse research. The dashboard visualizes temperature, soil moisture, and humidity telemetry streamed via MQTT. Features include threshold alerts via SMS, historical data exporting, and automated irrigation control triggers based on sensor readings. Reduced crop monitoring overhead by 40% and improved data collection accuracy.'
        },
        'project-2': {
            title: 'AI-Powered Study Planner',
            type: 'Artificial Intelligence / UX',
            image: 'assets/project2.png',
            tags: ['Python', 'OpenAI API', 'FastAPI', 'Next.js', 'PostgreSQL'],
            date: 'Spring 2026',
            role: 'Backend & AI Engineer',
            duration: '2 Months',
            link: 'https://github.com/example/ai-study-planner',
            desc: 'Created an intelligent web app that generates optimized study schedules based on syllabus files, exam dates, and student preferences. Using GPT-4 API to parse complex PDFs, it breaks topics down into micro-learning chunks and updates automatically when progress is logged. Built with a fast responsive layout and interactive calendar interface.'
        },
        'project-3': {
            title: 'EcoSphere Carbon Tracker',
            type: 'Mobile App / Sustainability',
            image: 'assets/project3.png',
            tags: ['React Native', 'Expo', 'Firebase', 'Node.js', 'Google Maps API'],
            date: 'Winter 2025',
            role: 'Fullstack Mobile Developer',
            duration: '4 Months',
            link: 'https://github.com/example/ecosphere-app',
            desc: 'A cross-platform mobile application designed to gamify carbon footprint tracking. Users scan grocery receipts to estimate greenhouse gas impact, log transportation modes using background location tracking, and compete in local sustainability challenges. Integrated charts and community leaderboard features, generating over 1,500 active beta testers in the first week.'
        }
    };

    // -------------------------------------------------------------
    // 2. Custom Theme & Accent Color Customizer
    // -------------------------------------------------------------
    const root = document.documentElement;
    const themeCheckbox = document.getElementById('theme-toggle');
    const colorSwatches = document.querySelectorAll('.color-swatch');
    const customizerDrawer = document.getElementById('customizer-drawer');
    const customizerOpenBtn = document.getElementById('customizer-open-btn');
    const customizerCloseBtn = document.getElementById('customizer-close-btn');

    // Load initial theme and accent
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    const savedAccent = localStorage.getItem('portfolio-accent') || 'indigo';

    root.setAttribute('data-theme', savedTheme);
    root.setAttribute('data-accent', savedAccent);

    if (themeCheckbox) {
        themeCheckbox.checked = savedTheme === 'light';
        themeCheckbox.addEventListener('change', () => {
            const newTheme = themeCheckbox.checked ? 'light' : 'dark';
            root.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
            showToast(`Theme switched to ${newTheme} mode!`, 'success');
        });
    }

    // Set active swatch and add click handler
    colorSwatches.forEach(swatch => {
        const accent = swatch.getAttribute('data-accent-name');
        if (accent === savedAccent) swatch.classList.add('active');

        swatch.addEventListener('click', () => {
            colorSwatches.forEach(s => s.classList.remove('active'));
            swatch.classList.add('active');
            root.setAttribute('data-accent', accent);
            localStorage.setItem('portfolio-accent', accent);
            showToast(`Accent color updated to ${accent}!`, 'success');
        });
    });

    // Customizer drawer controls
    if (customizerOpenBtn && customizerCloseBtn && customizerDrawer) {
        customizerOpenBtn.addEventListener('click', () => {
            customizerDrawer.classList.add('active');
        });

        customizerCloseBtn.addEventListener('click', () => {
            customizerDrawer.classList.remove('active');
        });

        // Close on escape key
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && customizerDrawer.classList.contains('active')) {
                customizerDrawer.classList.remove('active');
            }
        });
    }

    // -------------------------------------------------------------
    // 3. Typing Text Effect
    // -------------------------------------------------------------
    const typingSpan = document.querySelector('.typing-text');
    if (typingSpan) {
        const words = ['Computer Science Student', 'Frontend Developer', 'AI Tech Enthusiast', 'Problem Solver'];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function type() {
            const currentWord = words[wordIndex];
            if (isDeleting) {
                typingSpan.textContent = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typingSpan.textContent = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 120;
            }

            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typingSpeed = 2000; // Pause at end of word
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typingSpeed = 500; // Pause before typing new word
            }

            setTimeout(type, typingSpeed);
        }

        setTimeout(type, 1000);
    }

    // -------------------------------------------------------------
    // 4. Floating Header Navigation & Mobile Toggle
    // -------------------------------------------------------------
    const header = document.querySelector('header');
    const menuToggle = document.getElementById('menu-toggle');
    const navLinksList = document.getElementById('nav-links');
    const navLinks = document.querySelectorAll('.nav-links a');

    // Sticky nav layout scroll styling
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.top = '10px';
        } else {
            header.style.top = '20px';
        }
        highlightNavOnScroll();
    });

    // Toggle Mobile Menu
    if (menuToggle && navLinksList) {
        menuToggle.addEventListener('click', () => {
            navLinksList.classList.toggle('active');
            const isActive = navLinksList.classList.contains('active');
            
            // Toggle hamburger icon svg
            menuToggle.innerHTML = isActive 
                ? `<svg viewBox="0 0 24 24"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg>`
                : `<svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>`;
        });

        // Close mobile nav on link click
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navLinksList.classList.remove('active');
                menuToggle.innerHTML = `<svg viewBox="0 0 24 24"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>`;
            });
        });
    }

    // Active navigation highlighting based on sections
    function highlightNavOnScroll() {
        let currentSection = '';
        const sections = document.querySelectorAll('section, header');
        const scrollPosition = window.scrollY + 180;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id') || '';
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    // -------------------------------------------------------------
    // 5. Scroll Reveal Animation & Skill Bars Fill
    // -------------------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal');
    const skillBars = document.querySelectorAll('.skill-bar-fill');

    const observerOptions = {
        root: null,
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                
                // If it's a skill category card, animate internal progress bars
                if (entry.target.classList.contains('skills-category')) {
                    const bars = entry.target.querySelectorAll('.skill-bar-fill');
                    bars.forEach(bar => {
                        const targetPercent = bar.getAttribute('data-percent');
                        bar.style.width = `${targetPercent}%`;
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    revealElements.forEach(el => revealObserver.observe(el));
    
    // Add observers specifically for Skills cards to load their bars
    const skillCategories = document.querySelectorAll('.skills-category');
    skillCategories.forEach(cat => revealObserver.observe(cat));

    // -------------------------------------------------------------
    // 6. Interactive Education & Timeline Cards
    // -------------------------------------------------------------
    const timelineCards = document.querySelectorAll('.timeline-card');
    timelineCards.forEach(card => {
        card.addEventListener('click', () => {
            // Check if active
            const isActive = card.classList.contains('active');
            
            // Close all first
            timelineCards.forEach(c => c.classList.remove('active'));
            
            // Toggle clicked card
            if (!isActive) {
                card.classList.add('active');
            }
        });
    });

    // -------------------------------------------------------------
    // 7. Filterable Projects Gallery
    // -------------------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    // Animation trigger
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95) translateY(10px)';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1) translateY(0)';
                    }, 50);
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    // -------------------------------------------------------------
    // 8. Projects Detail Modal System
    // -------------------------------------------------------------
    const modal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    projectCards.forEach(card => {
        card.addEventListener('click', (e) => {
            // Prevent execution if they clicked some inner CTA direct link (if any exist)
            if (e.target.closest('.project-card-footer a')) return;

            const projectId = card.getAttribute('data-project-id');
            const data = mockProjects[projectId];

            if (data && modal) {
                // Populate Modal content
                document.getElementById('modal-img').src = data.image;
                document.getElementById('modal-img').alt = data.title;
                document.getElementById('modal-title').textContent = data.title;
                document.getElementById('modal-type').textContent = data.type;
                document.getElementById('modal-desc').textContent = data.desc;
                document.getElementById('modal-date').textContent = data.date;
                document.getElementById('modal-role').textContent = data.role;
                document.getElementById('modal-duration').textContent = data.duration;
                document.getElementById('modal-code-link').href = data.link;

                // Load Modal Tags
                const tagsContainer = document.getElementById('modal-tags');
                tagsContainer.innerHTML = '';
                data.tags.forEach(tag => {
                    const tagSpan = document.createElement('span');
                    tagSpan.classList.add('project-tag');
                    tagSpan.textContent = tag;
                    tagsContainer.appendChild(tagSpan);
                });

                // Show Modal
                modal.classList.add('active');
                document.body.style.overflow = 'hidden'; // Lock body scroll
            }
        });
    });

    if (modalCloseBtn && modal) {
        const closeModal = () => {
            modal.classList.remove('active');
            document.body.style.overflow = ''; // Unlock body scroll
        };

        modalCloseBtn.addEventListener('click', closeModal);
        
        // Close on backdrop overlay click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });

        // Close on escape key
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.classList.contains('active')) {
                closeModal();
            }
        });
    }

    // -------------------------------------------------------------
    // 9. Contact Form Simulation & Toast Notifications
    // -------------------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const toastContainer = document.getElementById('toast-container');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const msgInput = document.getElementById('form-message');
            const submitBtn = contactForm.querySelector('button[type="submit"]');

            let isValid = true;

            // Simple validation functions
            const validateField = (input, condition) => {
                const group = input.closest('.form-group');
                if (condition) {
                    group.classList.remove('error');
                } else {
                    group.classList.add('error');
                    isValid = false;
                }
            };

            validateField(nameInput, nameInput.value.trim().length > 0);
            validateField(emailInput, /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim()));
            validateField(msgInput, msgInput.value.trim().length >= 10);

            if (isValid) {
                // Show loading state
                const originalText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = `
                    <svg class="fw-icon-spin" style="width:18px;height:18px;animation:spin 1s linear infinite;fill:currentColor;" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" fill="none" style="opacity:0.25;"></circle>
                        <path fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Message...
                `;

                // Add standard keyframe spin locally if not loaded
                if (!document.getElementById('spin-style')) {
                    const style = document.createElement('style');
                    style.id = 'spin-style';
                    style.innerHTML = `@keyframes spin { to { transform: rotate(360deg); } }`;
                    document.head.appendChild(style);
                }

                // Simulate Network Delay
                setTimeout(() => {
                    showToast('Message sent successfully! Thank you for reaching out.', 'success');
                    
                    // Reset fields
                    contactForm.reset();
                    
                    // Restore button state
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalText;
                }, 1500);
            } else {
                showToast('Please correct the validation errors in the form.', 'error');
            }
        });
    }

    // Toast generator function
    function showToast(message, type = 'success') {
        if (!toastContainer) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        const iconSvg = type === 'success' 
            ? `<svg class="toast-icon toast-icon-success" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`
            : `<svg class="toast-icon" style="color:#ef4444" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`;

        toast.innerHTML = `
            ${iconSvg}
            <span>${message}</span>
        `;

        toastContainer.appendChild(toast);

        // Remove toast after 4s
        setTimeout(() => {
            toast.classList.add('toast-out');
            toast.addEventListener('animationend', () => {
                toast.remove();
            });
        }, 4000);
    }
});
