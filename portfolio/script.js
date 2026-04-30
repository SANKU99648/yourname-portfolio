// =============================================
// CUSTOM CURSOR LOGIC
// =============================================

const cursor = document.getElementById('cursor');
const cursorRing = document.getElementById('ring');

let mouseX = 0;
let mouseY = 0;
let ringX = 0;
let ringY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateCursorRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;

  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top = ringY + 'px';

  requestAnimationFrame(animateCursorRing);
}

animateCursorRing();

// Expand cursor ring on interactive elements
const interactiveElements = document.querySelectorAll('a, .btn, .skill-card, .project-card, .contact-link, .social-link, .timeline-item');

interactiveElements.forEach((element) => {
  element.addEventListener('mouseenter', () => {
    cursorRing.style.width = '60px';
    cursorRing.style.height = '60px';
    cursorRing.style.opacity = '0.3';
  });

  element.addEventListener('mouseleave', () => {
    cursorRing.style.width = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.opacity = '0.5';
  });
});

// =============================================
// SCROLL REVEAL ANIMATION
// =============================================

const revealElements = document.querySelectorAll('.reveal');

const revealOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -100px 0px'
};

const revealOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0px)';
      observer.unobserve(entry.target);
    }
  });
}, revealOptions);

revealElements.forEach((element) => {
  revealOnScroll.observe(element);
});

// =============================================
// SMOOTH SCROLL NAVIGATION
// =============================================

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach((link) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();

    const targetId = link.getAttribute('href').slice(1);
    const targetSection = document.getElementById(targetId);

    if (targetSection) {
      targetSection.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// =============================================
// NAVBAR HIDE ON SCROLL
// =============================================

const navbar = document.querySelector('.navbar');
let lastScrollTop = 0;
let isScrolling = false;

window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;

  if (scrollTop > 100) {
    if (scrollTop > lastScrollTop) {
      // Scrolling DOWN
      navbar.style.transform = 'translateY(-100%)';
    } else {
      // Scrolling UP
      navbar.style.transform = 'translateY(0)';
    }
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
}, false);

// =============================================
// STAGGER ANIMATION ON LOAD
// =============================================

window.addEventListener('load', () => {
  const heroTag = document.querySelector('.hero-tag');
  const heroTitle = document.querySelector('.hero-title');
  const heroSubtitle = document.querySelector('.hero-subtitle');
  const techBadges = document.querySelector('.tech-badges');
  const ctaButtons = document.querySelector('.cta-buttons');

  const elements = [heroTag, heroTitle, heroSubtitle, techBadges, ctaButtons];

  elements.forEach((el, index) => {
    if (el) {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';

      setTimeout(() => {
        el.style.transition = 'all 0.6s ease-out';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, index * 100);
    }
  });
});

// =============================================
// ACTIVE NAV LINK ON SCROLL
// =============================================

const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;

    if (pageYOffset >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.style.color = 'var(--accent)';
    } else {
      link.style.color = 'var(--text-secondary)';
    }
  });
});

// =============================================
// PARALLAX EFFECT ON HERO
// =============================================

const heroSection = document.querySelector('.hero');
const heroBg = document.querySelector('.hero-bg');
const heroGrid = document.querySelector('.hero-grid');

window.addEventListener('scroll', () => {
  if (window.scrollY < window.innerHeight) {
    const offset = window.scrollY * 0.5;
    heroBg.style.transform = `translateY(${offset}px)`;
    heroGrid.style.transform = `translateY(${offset * 0.3}px)`;
  }
});

// =============================================
// SMOOTH HOVER EFFECTS FOR CARDS
// =============================================

const skillCards = document.querySelectorAll('.skill-card');
const projectCards = document.querySelectorAll('.project-card');

[...skillCards, ...projectCards].forEach((card) => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = (y - centerY) * 0.02;
    const rotateY = (centerX - x) * 0.02;

    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
  });
});

// =============================================
// COPY EMAIL ON CLICK
// =============================================

const emailLink = document.querySelector('.email-link');

if (emailLink) {
  emailLink.addEventListener('click', (e) => {
    e.preventDefault();
    const email = emailLink.getAttribute('href').replace('mailto:', '');

    navigator.clipboard.writeText(email).then(() => {
      const originalText = emailLink.textContent;
      emailLink.textContent = '✓ Copied!';

      setTimeout(() => {
        emailLink.textContent = originalText;
      }, 2000);
    });
  });
}

// =============================================
// DYNAMIC YEAR IN FOOTER
// =============================================

const year = new Date().getFullYear();
const footerText = document.querySelector('.footer p');

if (footerText) {
  footerText.textContent = `© ${year} Sanket Kumar Patil. Built with passion from Jalgaon, Maharashtra.`;
}

// =============================================
// SCROLL TO TOP BUTTON (HIDDEN, CAN BE ENABLED)
// =============================================

const scrollToTopButton = document.createElement('button');
scrollToTopButton.id = 'scrollToTop';
scrollToTopButton.innerHTML = '↑';
scrollToTopButton.style.cssText = `
  position: fixed;
  bottom: 2rem;
  right: 2rem;
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--accent), #9d6fff);
  border: none;
  color: white;
  font-size: 1.5rem;
  cursor: none;
  display: none;
  z-index: 99;
  transition: all 0.3s ease;
  box-shadow: 0 8px 24px rgba(108, 99, 255, 0.35);
`;

document.body.appendChild(scrollToTopButton);

window.addEventListener('scroll', () => {
  if (window.scrollY > 500) {
    scrollToTopButton.style.display = 'flex';
    scrollToTopButton.style.alignItems = 'center';
    scrollToTopButton.style.justifyContent = 'center';
  } else {
    scrollToTopButton.style.display = 'none';
  }
});

scrollToTopButton.addEventListener('click', () => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
});

scrollToTopButton.addEventListener('mouseenter', () => {
  scrollToTopButton.style.transform = 'translateY(-5px)';
  scrollToTopButton.style.boxShadow = '0 12px 32px rgba(108, 99, 255, 0.5)';
});

scrollToTopButton.addEventListener('mouseleave', () => {
  scrollToTopButton.style.transform = 'translateY(0)';
  scrollToTopButton.style.boxShadow = '0 8px 24px rgba(108, 99, 255, 0.35)';
});

// =============================================
// PERFORMANCE OPTIMIZATION
// =============================================

// Debounce function for scroll events
function debounce(func, delay) {
  let timeoutId;
  return function (...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// Throttle function for mousemove events
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// =============================================
// ACCESSIBILITY ENHANCEMENTS
// =============================================

// Keyboard navigation for mobile
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    // Close any open modals/menus if needed
  }
});

// Focus visible for keyboard navigation
document.querySelectorAll('a, button, [tabindex]').forEach((element) => {
  element.addEventListener('focus', () => {
    element.style.outline = '2px solid var(--accent)';
    element.style.outlineOffset = '2px';
  });

  element.addEventListener('blur', () => {
    element.style.outline = 'none';
  });
});

// =============================================
// LOGGER (For Development)
// =============================================

console.log('%cWelcome to Sanket\'s Portfolio!', 'color: #6c63ff; font-size: 16px; font-weight: bold;');
console.log('%cBuilt with React, Spring Boot, and Modern Web Technologies', 'color: #43e97b; font-size: 12px;');
console.log('%cLet\'s connect: https://www.linkedin.com/in/sanket-patil-910741241', 'color: #ff6584; font-size: 12px;');