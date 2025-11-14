




document.addEventListener('DOMContentLoaded', function() {
    const loader = document.getElementById('page-loader');
    
    if (loader) {
        
        loader.style.display = 'flex';
        
        
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.style.display = 'none';
            }, 500); 
        }, 1500);
    }
});


document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (!link) return;
    
    const href = link.getAttribute('href');
    if (!href) return;
    
    
    if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
    if (link.target === '_blank') return;
    
    
    try {
        const url = new URL(href, window.location.origin);
        if (url.origin !== window.location.origin) return;
    } catch (e) {
        
    }
    
    
    e.preventDefault();
    const loader = document.getElementById('page-loader');
    if (loader) {
        loader.style.display = 'flex';
        loader.classList.remove('hidden');
        
        setTimeout(() => {
            window.location.href = href;
        }, 1500);
    } else {
        window.location.href = href;
    }
});


function initCookieBanner() {
    
    const isHomePage = window.location.pathname.endsWith('index.html') || 
                       window.location.pathname === '/' || 
                       window.location.pathname.endsWith('/') ||
                       window.location.pathname === '';
    
    if (!isHomePage) {
        return; 
    }
    
    const cookieBanner = document.getElementById('cookie-banner');
    if (!cookieBanner) return;
    
    
    const cookieChoice = localStorage.getItem('cookieConsent');
    
    if (!cookieChoice) {
        
        setTimeout(() => {
            cookieBanner.style.display = 'block';
            cookieBanner.style.animation = 'fadeInUp 0.5s ease-out';
        }, 1000);
    }
}


function acceptCookies() {
    localStorage.setItem('cookieConsent', 'accepted');
    localStorage.setItem('cookieEssential', 'true');
    localStorage.setItem('cookieAnalytics', 'true');
    localStorage.setItem('cookieFunctional', 'true');
    localStorage.setItem('cookieMarketing', 'true');
    
    hideCookieBanner();
}


function rejectCookies() {
    localStorage.setItem('cookieConsent', 'rejected');
    localStorage.setItem('cookieEssential', 'true');
    localStorage.setItem('cookieAnalytics', 'false');
    localStorage.setItem('cookieFunctional', 'false');
    localStorage.setItem('cookieMarketing', 'false');
    
    hideCookieBanner();
}


function showCookieSettings() {
    const cookieBanner = document.getElementById('cookie-banner');
    if (!cookieBanner) return;
    
    
    const settings = cookieBanner.querySelector('.cookie-types');
    if (settings) {
        settings.style.display = settings.style.display === 'none' ? 'block' : 'block';
        settings.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
    
    
    if (!cookieBanner.querySelector('.cookie-toggle')) {
        const cookieTypes = cookieBanner.querySelectorAll('details');
        cookieTypes.forEach((detail, index) => {
            const summary = detail.querySelector('summary');
            if (summary && !summary.querySelector('.cookie-toggle')) {
                const toggle = document.createElement('input');
                toggle.type = 'checkbox';
                toggle.className = 'cookie-toggle';
                toggle.checked = index === 0; 
                toggle.disabled = index === 0; 
                toggle.style.marginLeft = '10px';
                summary.appendChild(toggle);
            }
        });
        
        
        const saveBtn = document.createElement('button');
        saveBtn.className = 'btn btn-primary';
        saveBtn.textContent = 'Save Settings';
        saveBtn.onclick = saveCookieSettings;
        cookieBanner.querySelector('.cookie-buttons').appendChild(saveBtn);
    }
}


function saveCookieSettings() {
    const cookieBanner = document.getElementById('cookie-banner');
    if (!cookieBanner) return;
    
    const toggles = cookieBanner.querySelectorAll('.cookie-toggle');
    const settings = {
        essential: true, 
        analytics: toggles[1]?.checked || false,
        functional: toggles[2]?.checked || false,
        marketing: toggles[3]?.checked || false
    };
    
    localStorage.setItem('cookieConsent', 'custom');
    localStorage.setItem('cookieEssential', 'true');
    localStorage.setItem('cookieAnalytics', settings.analytics.toString());
    localStorage.setItem('cookieFunctional', settings.functional.toString());
    localStorage.setItem('cookieMarketing', settings.marketing.toString());
    
    hideCookieBanner();
}


function hideCookieBanner() {
    const cookieBanner = document.getElementById('cookie-banner');
    if (cookieBanner) {
        cookieBanner.style.animation = 'fadeOut 0.5s ease-out';
        setTimeout(() => {
            cookieBanner.style.display = 'none';
        }, 500);
    }
}


function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        observer.observe(card);
    });
}


const translations = {
    en: {
        'nav.home': 'Home',
        'nav.history': 'My Story',
        'nav.about': 'About',
        'nav.contact': 'Contact',
        'logo.main': 'Singapore Banks Guide',
        'logo.tagline': 'Your Personal Banking Journey'
    }
};

function switchLanguage(lang) {
    
    document.documentElement.lang = lang;
    
    
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    const activeBtn = document.getElementById(`lang-${lang}`);
    if (activeBtn) {
        activeBtn.classList.add('active');
    }
    
    
    localStorage.setItem('preferredLanguage', lang);
}


function loadLanguagePreference() {
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    switchLanguage(savedLang);
}


function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };
        
        
        alert('Thank you for your message! In a real implementation, this would be sent to the server. For now, please use the email address provided.');
        
        
        contactForm.reset();
    });
}


document.addEventListener('click', function(e) {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    
    const targetId = link.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    
    if (targetElement) {
        e.preventDefault();
        targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
});


document.addEventListener('DOMContentLoaded', function() {
    initCookieBanner();
    initScrollAnimations();
    loadLanguagePreference();
    initContactForm();
    
    
    const main = document.querySelector('main');
    if (main) {
        main.style.opacity = '0';
        setTimeout(() => {
            main.style.transition = 'opacity 0.5s ease-in';
            main.style.opacity = '1';
        }, 100);
    }
});


const style = document.createElement('style');
style.textContent = `
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(20px);
        }
    }
`;
document.head.appendChild(style);


