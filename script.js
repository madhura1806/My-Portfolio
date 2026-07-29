
// ===== MOBILE NAV TOGGLE =====
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
    navToggle.classList.toggle('open');
    navLinks.classList.toggle('open');
});

// Close nav menu on link clicks
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navToggle.classList.remove('open');
        navLinks.classList.remove('open');
    });
});


// ===== THEME SWITCHER CONTROLLER =====
const themeBtn = document.getElementById('themeBtn');
const themeDropdown = document.getElementById('themeDropdown');
const themeOpts = document.querySelectorAll('.theme-opt');

themeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    themeDropdown.classList.toggle('open');
});

// Close dropdown on clicking outside
document.addEventListener('click', () => {
    themeDropdown.classList.remove('open');
});

themeOpts.forEach(opt => {
    opt.addEventListener('click', () => {
        const themeVal = opt.dataset.val;
        
        // Update active class
        themeOpts.forEach(o => o.classList.remove('active'));
        opt.classList.add('active');
        
        // Set document theme attribute
        document.documentElement.setAttribute('data-theme', themeVal);
        localStorage.setItem('portfolio-theme', themeVal);
    });
});

// Load Cached Theme
const cachedTheme = localStorage.getItem('portfolio-theme');
if (cachedTheme) {
    document.documentElement.setAttribute('data-theme', cachedTheme);
    themeOpts.forEach(o => {
        if (o.dataset.val === cachedTheme) {
            o.classList.add('active');
        } else {
            o.classList.remove('active');
        }
    });
}


// ===== SCROLL PROGRESS BAR =====
const scrollBar = document.getElementById('scrollBar');
function updateScrollBar() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollBar.style.width = pct + '%';
}
window.addEventListener('scroll', updateScrollBar, { passive: true });
updateScrollBar();


// ===== SCROLL-SPY ACTIVE NAV LINKS =====
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    let current = sections[0]?.id;
    const scrollPos = window.scrollY + 140;
    
    sections.forEach(sec => {
        if (scrollPos >= sec.offsetTop) {
            current = sec.id;
        }
    });
    
    navAnchors.forEach(a => {
        a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
    });
}
window.addEventListener('scroll', updateActiveLink, { passive: true });
updateActiveLink();


// ===== BACK TO TOP SCROLLER =====
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
    backToTop.classList.toggle('show', window.scrollY > 600);
}, { passive: true });

backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});


// ===== REVEAL ON SCROLL & COUNTERS =====
const revealEls = document.querySelectorAll('.reveal');

function animateCount(el) {
    const target = parseInt(el.dataset.count, 10);
    const duration = 1500;
    const start = performance.now();
    
    function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 4); // Quartic ease out
        el.textContent = Math.floor(eased * target);
        
        if (progress < 1) {
            requestAnimationFrame(tick);
        } else {
            el.textContent = target;
        }
    }
    requestAnimationFrame(tick);
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            
            // Trigger skill bars
            entry.target.querySelectorAll('.skill-card-brutalist').forEach(card => {
                card.classList.add('filled');
            });
            
            // Trigger stats counters
            entry.target.querySelectorAll('.stat-value').forEach(stat => {
                if (!stat.dataset.done) {
                    stat.dataset.done = 'true';
                    animateCount(stat);
                }
            });
            
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

revealEls.forEach(el => observer.observe(el));
