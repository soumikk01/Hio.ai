/* ===================================
   Hio.ai - JavaScript Interactions
   =================================== */

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initNavbar();
    initParticles();
    initTypingAnimation();
    initScrollAnimations();
    initFAQ();
    initSmoothScroll();
});

// ===================================
// Navbar Scroll Effect
// ===================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const mobileToggle = document.getElementById('mobileToggle');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
    
    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            mobileToggle.classList.toggle('active');
            // Add mobile menu logic here if needed
        });
    }
}

// ===================================
// Particle Background
// ===================================
function initParticles() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;
    
    const particleCount = 50;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        
        // Random position
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        
        // Random size
        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Random animation delay
        particle.style.animationDelay = Math.random() * 15 + 's';
        particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
        
        // Random colors from palette
        const colors = ['#8b5cf6', '#06b6d4', '#22d3ee', '#a78bfa'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        particlesContainer.appendChild(particle);
    }
}

// ===================================
// Terminal Typing Animation
// ===================================
function initTypingAnimation() {
    const commandElement = document.getElementById('typingCommand');
    const outputElement = document.getElementById('terminalOutput');
    
    if (!commandElement || !outputElement) return;
    
    const commands = [
        {
            cmd: 'hio create auth-system --with-oauth',
            output: `<span class="info">⚡ Analyzing project structure...</span>
<span class="info">📦 Installing dependencies...</span>
<span class="success">✓ Created auth/providers/google.ts</span>
<span class="success">✓ Created auth/providers/github.ts</span>
<span class="success">✓ Created auth/middleware.ts</span>
<span class="success">✓ Updated routes/api.ts</span>
<span class="info">🎉 OAuth system ready! Run: npm start</span>`
        },
        {
            cmd: 'hio fix bug #423 --auto-pr',
            output: `<span class="info">🔍 Reading issue #423...</span>
<span class="info">📂 Scanning codebase for root cause...</span>
<span class="success">✓ Found issue in utils/parser.ts:142</span>
<span class="success">✓ Applied fix with edge case handling</span>
<span class="success">✓ All 47 tests passing</span>
<span class="info">🚀 PR #424 created and ready for review</span>`
        },
        {
            cmd: 'hio explain ./src/engine --detailed',
            output: `<span class="info">📖 Analyzing engine module...</span>
<span class="success">✓ Core: Event-driven state machine</span>
<span class="success">✓ Uses: Observer pattern + React hooks</span>
<span class="success">✓ Dependencies: 3 internal, 2 external</span>
<span class="info">📄 Full documentation generated!</span>`
        }
    ];
    
    let currentCommand = 0;
    
    async function typeCommand(text) {
        commandElement.textContent = '';
        for (let i = 0; i < text.length; i++) {
            commandElement.textContent += text[i];
            await sleep(Math.random() * 50 + 30);
        }
    }
    
    async function showOutput(html) {
        outputElement.innerHTML = '';
        const lines = html.split('\n');
        for (const line of lines) {
            await sleep(200);
            outputElement.innerHTML += line + '<br>';
        }
    }
    
    async function runAnimation() {
        const command = commands[currentCommand];
        
        // Type command
        await typeCommand(command.cmd);
        await sleep(500);
        
        // Show output
        await showOutput(command.output);
        
        // Wait before next command
        await sleep(4000);
        
        // Clear and move to next command
        currentCommand = (currentCommand + 1) % commands.length;
        
        // Loop animation
        runAnimation();
    }
    
    // Start animation after initial delay
    setTimeout(runAnimation, 1000);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ===================================
// Scroll Reveal Animations
// ===================================
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add staggered delay
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// ===================================
// FAQ Accordion
// ===================================
function initFAQ() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            // Close other items
            faqItems.forEach(otherItem => {
                if (otherItem !== item && otherItem.classList.contains('active')) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            item.classList.toggle('active');
        });
    });
}

// ===================================
// Smooth Scrolling
// ===================================
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            
            if (href === '#') return;
            
            e.preventDefault();
            
            const target = document.querySelector(href);
            if (target) {
                const offsetTop = target.offsetTop - 100;
                
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===================================
// Newsletter Form
// ===================================
document.addEventListener('submit', (e) => {
    if (e.target.classList.contains('newsletter-form')) {
        e.preventDefault();
        const input = e.target.querySelector('input');
        const email = input.value;
        
        if (email) {
            // Show success message
            const button = e.target.querySelector('button');
            const originalText = button.textContent;
            button.textContent = 'Subscribed! ✓';
            button.disabled = true;
            input.value = '';
            
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
            }, 3000);
        }
    }
});

// ===================================
// Code Tabs
// ===================================
document.querySelectorAll('.code-tabs .tab').forEach(tab => {
    tab.addEventListener('click', () => {
        const tabs = tab.parentElement.querySelectorAll('.tab');
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
    });
});

// ===================================
// Button Hover Effect
// ===================================
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        btn.style.setProperty('--mouse-x', `${x}px`);
        btn.style.setProperty('--mouse-y', `${y}px`);
    });
});

// ===================================
// Tilt Effect for Cards
// ===================================
document.querySelectorAll('.feature-card, .pricing-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = (y - centerY) / 20;
        const rotateY = (centerX - x) / 20;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = '';
    });
});
