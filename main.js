// Initialize Lucide icons
lucide.createIcons();

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
if(mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileBtn.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });
    
    // Close menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            mobileBtn.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

// Reveal on Scroll Animation
const revealElements = [
    '.reveal-left', 
    '.reveal-right', 
    '.fade-in', 
    '.stat-card', 
    '.format-card', 
    '.service-item'
];

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active-reveal');
            if (entry.target.classList.contains('fade-in')) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

revealElements.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
        revealObserver.observe(el);
    });
});

// FAQ Accordion
const accordionHeaders = document.querySelectorAll('.accordion-header');
accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');
        
        // Close all items
        document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
        
        // Toggle current item
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Gallery Tabs Switcher
const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        console.log(`Filtering gallery for: ${filter}`);
        // Here logic to filter gallery items when real assets arrive
    });
});

// Form Submission (Simulated)
const leadForm = document.getElementById('leadForm');
if(leadForm) {
    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = leadForm.querySelector('button');
        const originalText = btn.innerText;
        
        btn.innerText = 'ОТПРАВКА...';
        btn.disabled = true;
        
        setTimeout(() => {
            btn.innerText = 'ЗАЯВКА ОТПРАВЛЕНА!';
            btn.style.background = '#25D366';
            btn.style.borderColor = '#25D366';
            leadForm.reset();
            
            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = '';
                btn.style.borderColor = '';
                btn.disabled = false;
            }, 3000);
        }, 1500);
    });
}

// Hover effects for complex items
document.querySelectorAll('.format-card, .service-item').forEach(card => {
    card.addEventListener('mouseenter', () => {
        // Additional premium interaction logic can go here
    });
});
