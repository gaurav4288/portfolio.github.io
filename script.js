document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Menu Toggle ---
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            // Change hamburger to close icon
            const isOpened = navMenu.classList.contains('active');
            mobileToggle.innerHTML = isOpened 
                ? '<svg style="width:24px;height:24px" viewBox="0 0 24 24"><path fill="currentColor" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/></svg>'
                : '<svg style="width:24px;height:24px" viewBox="0 0 24 24"><path fill="currentColor" d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z"/></svg>';
        });
    }

    // Close menu when a link is clicked
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            if (mobileToggle) {
                mobileToggle.innerHTML = '<svg style="width:24px;height:24px" viewBox="0 0 24 24"><path fill="currentColor" d="M3,6H21V8H3V6M3,11H21V13H3V11M3,16H21V18H3V16Z"/></svg>';
            }
        });
    });

    // --- Active Link on Scroll ---
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 120)) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // --- Light/Dark Mode Switcher ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const storedTheme = localStorage.getItem('theme') || (window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
    
    if (storedTheme) {
        document.documentElement.setAttribute('data-theme', storedTheme);
    }

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            let targetTheme = 'dark';
            if (currentTheme === 'dark') {
                targetTheme = 'light';
            }
            document.documentElement.setAttribute('data-theme', targetTheme);
            localStorage.setItem('theme', targetTheme);
        });
    }

    // --- Project Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all filter buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filterValue === 'all' || category === filterValue || (filterValue === 'ai' && category.includes('ai')) || (filterValue === 'web' && category.includes('web'))) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // --- Intersection Observer for Scroll Reveals ---
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Interactive Contact Form ---
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Collect Form Data
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !message) {
                showStatus('Please fill in all fields.', 'error');
                return;
            }

            // Simulate form submission (e.g. via Formspree or custom endpoint)
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending...';

            setTimeout(() => {
                showStatus('Thank you! Your message has been sent successfully.', 'success');
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }, 1200);
        });
    }

    function showStatus(msg, type) {
        formStatus.textContent = msg;
        formStatus.className = 'form-status'; // Reset classes
        formStatus.classList.add(type);
        
        setTimeout(() => {
            formStatus.style.display = 'none';
        }, 5000);
    }

    // --- Hero Visual Tab Switching ---
    const visualTabBtns = document.querySelectorAll('.visual-tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    visualTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            // Remove active classes
            visualTabBtns.forEach(b => b.classList.remove('active'));
            tabPanels.forEach(p => p.classList.remove('active'));
            
            // Add active class
            btn.classList.add('active');
            const targetPanel = document.getElementById(`panel-${targetTab}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
                
                // If switching to terminal, autofocus input
                if (targetTab === 'terminal') {
                    const termInput = targetPanel.querySelector('.terminal-input');
                    if (termInput) termInput.focus();
                }
            }
        });
    });

    // --- Interactive Terminal ---
    const terminalInput = document.querySelector('.terminal-input');
    const terminalHistory = document.querySelector('.terminal-history');
    const terminalBody = document.querySelector('.terminal-body');

    if (terminalInput) {
        // Auto focus input on terminal click
        terminalBody.addEventListener('click', () => {
            terminalInput.focus();
        });

        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const commandText = terminalInput.value.trim();
                const cleanCommand = commandText.toLowerCase();
                
                if (commandText) {
                    // Add command to history view
                    appendTerminalLine(`gaurav@iiitdmk:~$ ${commandText}`, 'user-msg');
                    
                    // Parse command
                    handleCommand(cleanCommand);
                }
                
                terminalInput.value = '';
                // Auto scroll to bottom
                terminalBody.scrollTop = terminalBody.scrollHeight;
            }
        });
    }

    function appendTerminalLine(text, className = '') {
        const line = document.createElement('div');
        line.className = `terminal-line ${className}`;
        line.innerHTML = text;
        terminalHistory.appendChild(line);
    }

    function handleCommand(cmd) {
        switch (cmd) {
            case 'help':
                appendTerminalLine(`Available commands:<br>
  - <span class="highlight">about</span>      : Learn about Gaurav's background
  - <span class="highlight">skills</span>     : View key programming skills
  - <span class="highlight">experience</span> : View work experience timeline
  - <span class="highlight">projects</span>   : View featured software projects
  - <span class="highlight">contact</span>    : Print contact options
  - <span class="highlight">clear</span>      : Clear the console screen`, 'output-msg');
                break;
            case 'about':
                appendTerminalLine(`Gaurav Kumar Singh
------------------
Final-year CSE student at IIITDM Kurnool & Backend Developer Intern at Chakr Innovation.
Specialist in building robust web servers, LLM orchestration pipelines, and data extraction systems.`, 'output-msg');
                break;
            case 'skills':
                appendTerminalLine(`Technical Arsenal:
------------------
* Languages : Python, JavaScript, TypeScript, Go, C++
* Backend   : Django, Node.js, Express, FastAPI, REST APIs
* AI / LLM  : LangChain, Qdrant, LlamaIndex, OCR Pipelines
* DevOps    : Docker, PostgreSQL, Redis, AWS EC2, Nginx`, 'output-msg');
                break;
            case 'experience':
            case 'work':
                appendTerminalLine(`Professional Journey:
---------------------
* Backend Developer Intern @ Chakr Innovation (Dec 2025 - Present)
  - Built Tender Management System (Django + React)
  - Designed async doc pipeline (Docling + PyMuPDF) with 95% accuracy
  - Implemented Redis-backed telemetry streaming`, 'output-msg');
                break;
            case 'projects':
                appendTerminalLine(`Featured Creations:
-------------------
1. Tender Management System (Django/LangChain/Qdrant/OCR)
2. ChatIO Chat Platform (React/Node/Socket.io/MongoDB)
3. VideoTube Backend (Express/MongoDB/Cloudinary/FFmpeg)`, 'output-msg');
                break;
            case 'contact':
                appendTerminalLine(`Get in touch:
-------------
* Email  : gauravsinghiiitk@gmail.com
* Github : github.com/gaurav4288
* LinkedIn: linkedin.com/in/gaurav-singh-7a1472268`, 'output-msg');
                break;
            case 'clear':
                terminalHistory.innerHTML = '';
                break;
            default:
                appendTerminalLine(`Command not found: "${cmd}". Type <span class="highlight">help</span> for a list of commands.`, 'error-msg');
                break;
        }
    }

    // --- Copy Email to Clipboard ---
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const emailTooltip = document.getElementById('email-tooltip');

    if (copyEmailBtn && emailTooltip) {
        copyEmailBtn.addEventListener('click', () => {
            const email = copyEmailBtn.getAttribute('data-email');
            
            navigator.clipboard.writeText(email).then(() => {
                emailTooltip.textContent = 'Copied!';
                copyEmailBtn.classList.add('copied');
                
                setTimeout(() => {
                    emailTooltip.textContent = 'Copy Email';
                    copyEmailBtn.classList.remove('copied');
                }, 2000);
            }).catch(err => {
                console.error('Failed to copy text: ', err);
            });
        });
    }

    // =============================================
    // INTERACTIVE FEATURE 1: Scroll Progress Bar
    // =============================================
    const progressBar = document.getElementById('scroll-progress-bar');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (progressBar) progressBar.style.width = scrollPercent + '%';
    }, { passive: true });

    // =============================================
    // INTERACTIVE FEATURE 2: Cursor Spotlight Glow
    // =============================================
    const cursorGlow = document.getElementById('cursor-glow');
    if (cursorGlow && window.matchMedia('(pointer: fine)').matches) {
        cursorGlow.style.display = 'block';
        document.addEventListener('mousemove', (e) => {
            cursorGlow.style.left = e.clientX + 'px';
            cursorGlow.style.top = e.clientY + 'px';
        }, { passive: true });

        // Change glow color on bento card hover
        document.querySelectorAll('.bento-card').forEach(card => {
            card.addEventListener('mouseenter', () => {
                cursorGlow.style.background = 'radial-gradient(circle, rgba(168, 85, 247, 0.08) 0%, transparent 70%)';
            });
            card.addEventListener('mouseleave', () => {
                cursorGlow.style.background = 'radial-gradient(circle, rgba(99, 102, 241, 0.06) 0%, transparent 70%)';
            });
        });
    }

    // =============================================
    // INTERACTIVE FEATURE 3: Typewriter Animation
    // =============================================
    const typewriterEl = document.getElementById('typewriter-text');
    if (typewriterEl) {
        const roles = [
            'Backend Engineer',
            'LLM Specialist',
            'Django Developer',
            'Full-Stack Dev',
            'AI Pipeline Builder',
        ];
        let roleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        const TYPING_SPEED = 80;
        const DELETING_SPEED = 45;
        const PAUSE_DURATION = 1800;

        function typeLoop() {
            const currentRole = roles[roleIndex];
            if (isDeleting) {
                charIndex--;
                typewriterEl.textContent = currentRole.slice(0, charIndex);
                if (charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(typeLoop, 400);
                    return;
                }
                setTimeout(typeLoop, DELETING_SPEED);
            } else {
                charIndex++;
                typewriterEl.textContent = currentRole.slice(0, charIndex);
                if (charIndex === currentRole.length) {
                    isDeleting = true;
                    setTimeout(typeLoop, PAUSE_DURATION);
                    return;
                }
                setTimeout(typeLoop, TYPING_SPEED);
            }
        }
        typeLoop();
    }

    // =============================================
    // INTERACTIVE FEATURE 4: 3D Tilt on Project Cards
    // =============================================
    if (window.matchMedia('(pointer: fine)').matches) {
        document.querySelectorAll('.project-card').forEach(card => {
            // Inject shine layer
            const shine = document.createElement('div');
            shine.className = 'tilt-shine';
            card.appendChild(shine);

            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const rotateX = ((y - centerY) / centerY) * -8;
                const rotateY = ((x - centerX) / centerX) * 8;

                card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
                shine.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(255,255,255,0.08) 0%, transparent 60%)`;
                shine.style.opacity = '1';
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)';
                shine.style.opacity = '0';
            });
        });
    }

    // =============================================
    // INTERACTIVE FEATURE 5: GitHub Activity Heatmap
    // =============================================
    const heatmapContainer = document.getElementById('github-heatmap');
    if (heatmapContainer) {
        // Tooltip element
        const tooltip = document.createElement('div');
        tooltip.className = 'heatmap-tooltip';
        document.body.appendChild(tooltip);

        const WEEKS = 52;
        const DAYS_PER_WEEK = 7;
        const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        
        async function fetchGitHubData() {
            try {
                // Add cache-busting query param to get fresh data
                const cacheBuster = `?t=${Date.now()}`;
                const response = await fetch(`https://github-contributions-api.jogruber.de/v4/gaurav4288${cacheBuster}`);
                const data = await response.json();
                
                // Map the data into a dictionary for easy lookup: { 'YYYY-MM-DD': {count, level} }
                const contributionsMap = {};
                if (data && data.contributions) {
                    data.contributions.forEach(c => {
                        contributionsMap[c.date] = { count: c.count, level: c.level };
                    });
                }
                
                renderHeatmap(contributionsMap);
            } catch (error) {
                console.error('Error fetching GitHub data:', error);
                renderHeatmap({}); // Render empty if failed
            }
        }
        
        function renderHeatmap(contributionsMap) {
            heatmapContainer.innerHTML = '';
            
            // Build date starting 52 weeks ago from the closest Sunday
            const today = new Date();
            const startDate = new Date(today);
            startDate.setDate(today.getDate() - (WEEKS * 7) - today.getDay());
            
            for (let w = 0; w < WEEKS; w++) {
                const weekEl = document.createElement('div');
                weekEl.className = 'heatmap-week';

                for (let d = 0; d < DAYS_PER_WEEK; d++) {
                    const dayEl = document.createElement('div');
                    dayEl.className = 'heatmap-day';
                    
                    // Calculate date for this cell
                    const cellDate = new Date(startDate);
                    cellDate.setDate(startDate.getDate() + (w * 7 + d));
                    
                    // Format date as YYYY-MM-DD for lookup
                    const yyyy = cellDate.getFullYear();
                    const mm = String(cellDate.getMonth() + 1).padStart(2, '0');
                    const dd = String(cellDate.getDate()).padStart(2, '0');
                    const lookupDate = `${yyyy}-${mm}-${dd}`;
                    
                    const contrib = contributionsMap[lookupDate] || { count: 0, level: 0 };
                    
                    dayEl.setAttribute('data-level', contrib.level);

                    const dateStr = `${dayNames[cellDate.getDay()]} ${monthNames[cellDate.getMonth()]} ${cellDate.getDate()}`;
                    const commitLabel = contrib.count === 0 ? 'No contributions' : `${contrib.count} contribution${contrib.count > 1 ? 's' : ''}`;
                    dayEl.setAttribute('data-date', dateStr);
                    dayEl.setAttribute('data-commits', commitLabel);

                    // Tooltip events
                    dayEl.addEventListener('mouseenter', (e) => {
                        tooltip.textContent = `${commitLabel} on ${dateStr}`;
                        tooltip.classList.add('visible');
                    });
                    dayEl.addEventListener('mousemove', (e) => {
                        tooltip.style.left = (e.clientX + 12) + 'px';
                        tooltip.style.top = (e.clientY - 30) + 'px';
                    });
                    dayEl.addEventListener('mouseleave', () => {
                        tooltip.classList.remove('visible');
                    });

                    weekEl.appendChild(dayEl);
                }
                heatmapContainer.appendChild(weekEl);
            }
        }
        
        // Show loading state, then fetch
        heatmapContainer.innerHTML = '<span style="color:var(--text-muted);font-size:0.8rem;padding:20px;">Loading live GitHub data...</span>';
        fetchGitHubData();
    }
});


