/**
 * ==========================================================================
 * APP.JS - Portfolio Interactivity and Page UI Logic
 * Handles: Typing Carousel, Sticky Header, Scroll Animations, Tabbed Grids,
 * Search & Filters, Counter Animators, Contact Form validation, and Drawer Modals.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initializations
  initTypingAnimation();
  initStickyHeader();
  initMobileMenu();
  initScrollAnimations();
  initStatsCounters();
  initCertificationsFilter();
  initProjectModals();
  initContactForm();
});

/* ==========================================================================
   1. HERO TYPING CAROUSEL ANIMATION
   ========================================================================== */
function initTypingAnimation() {
  const targetElement = document.getElementById('typing-text');
  if (!targetElement) return;

  const titles = [
    'Cyber Security Engineer',
    'Software Developer',
    'AI Enthusiast',
    'Full Stack Developer',
    'Cloud Learner',
    'Blockchain Enthusiast'
  ];

  let titleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentTitle = titles[titleIndex];
    
    if (isDeleting) {
      targetElement.textContent = currentTitle.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Deleting is faster
    } else {
      targetElement.textContent = currentTitle.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // Standard typing speed
    }

    if (!isDeleting && charIndex === currentTitle.length) {
      // Pause at full word
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  }

  // Start typing loop
  setTimeout(type, 1000);
}

/* ==========================================================================
   2. STICKY HEADER & ACTIVE SCROLL SECTION TRACKING
   ========================================================================== */
function initStickyHeader() {
  const header = document.querySelector('.header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    // Add scrolled class to header
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Dynamic Active Nav link highlight
    let currentSection = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSection}`) {
        link.classList.add('active');
      }
    });
  });
}

/* ==========================================================================
   3. MOBILE NAVIGATION DRAWER TOGGLE
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.getElementById('navToggleBtn');
  const navList = document.getElementById('navList');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!toggleBtn || !navList) return;

  toggleBtn.addEventListener('click', () => {
    navList.classList.toggle('active');
    const icon = toggleBtn.querySelector('i');
    if (navList.classList.contains('active')) {
      icon.className = 'lucide-x';
    } else {
      icon.className = 'lucide-menu';
    }
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navList.classList.remove('active');
      const icon = toggleBtn.querySelector('i');
      if (icon) icon.className = 'lucide-menu';
    });
  });
}

/* ==========================================================================
   4. SCROLL INTERSECTION OBSERVER FOR FADE-IN ANIMATIONS
   ========================================================================== */
function initScrollAnimations() {
  const fadeElements = document.querySelectorAll('.fade-in-up');
  
  const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('appeared');
        observer.unobserve(entry.target); // Trigger animation only once
      }
    });
  }, observerOptions);

  fadeElements.forEach(el => observer.observe(el));
}

/* ==========================================================================
   5. STATS ANIMATED COUNTERS
   ========================================================================== */
function initStatsCounters() {
  const statsSection = document.getElementById('about');
  const counters = document.querySelectorAll('.stat-number');
  
  if (!statsSection || counters.length === 0) return;

  let hasAnimated = false;

  const countUp = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const suffix = counter.getAttribute('data-suffix') || '';
      let count = 0;
      const speed = 40; // Duration factor
      const increment = Math.ceil(target / speed) || 1;

      const updateCount = () => {
        count += increment;
        if (count >= target) {
          counter.textContent = target + suffix;
        } else {
          counter.textContent = count + suffix;
          requestAnimationFrame(updateCount);
        }
      };
      
      updateCount();
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !hasAnimated) {
        countUp();
        hasAnimated = true;
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsSection);
}

/* ==========================================================================
   6. CERTIFICATIONS FILTER & SEARCH SYSTEM
   ========================================================================== */
function initCertificationsFilter() {
  const searchInput = document.getElementById('certSearch');
  const catButtons = document.querySelectorAll('.cert-cat-btn');
  const certCards = document.querySelectorAll('.cert-card');

  if (!certCards.length) return;

  let currentCategory = 'all';
  let searchQuery = '';

  const filterCards = () => {
    certCards.forEach(card => {
      const cardCats = card.getAttribute('data-categories').split(' ');
      const cardTitle = card.querySelector('.cert-title').textContent.toLowerCase();
      const cardIssuer = card.querySelector('.cert-issuer').textContent.toLowerCase();
      
      const matchesCategory = currentCategory === 'all' || cardCats.includes(currentCategory);
      const matchesSearch = cardTitle.includes(searchQuery) || cardIssuer.includes(searchQuery);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
        // Subtle animate in
        card.style.opacity = '1';
        card.style.transform = 'scale(1)';
      } else {
        card.style.display = 'none';
        card.style.opacity = '0';
        card.style.transform = 'scale(0.95)';
      }
    });
  };

  // Search input handler
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value.toLowerCase().trim();
      filterCards();
    });
  }

  // Category buttons handler
  catButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      catButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentCategory = btn.getAttribute('data-cat');
      filterCards();
    });
  });

  // Toggle clicked class on click
  certCards.forEach(card => {
    card.addEventListener('click', () => {
      card.classList.toggle('clicked');
    });
  });
}

/* ==========================================================================
   7. PROJECT DESCRIPTION DRAWER MODALS
   ========================================================================== */
function initProjectModals() {
  const openButtons = document.querySelectorAll('.btn-view-details');
  const modals = document.querySelectorAll('.project-modal');
  const closeButtons = document.querySelectorAll('.modal-close');

  if (!openButtons.length) return;

  openButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetId = btn.getAttribute('data-target');
      const modal = document.getElementById(targetId);
      if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Stop background scrolling
      }
    });
  });

  const closeModal = (modal) => {
    modal.classList.remove('active');
    document.body.style.overflow = ''; // Re-enable background scrolling
  };

  closeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.project-modal');
      closeModal(modal);
    });
  });

  // Close when clicking overlay background
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });
}

/* ==========================================================================
   8. SECURE CONTACT FORM VALIDATION & SIMULATED SUBMIT
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const submitBtn = document.getElementById('contactSubmitBtn');
  const alertBox = document.getElementById('contactFormAlert');

  if (!form || !submitBtn) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Collect values
    const nameInput = document.getElementById('formName');
    const emailInput = document.getElementById('formEmail');
    const subjectInput = document.getElementById('formSubject');
    const msgInput = document.getElementById('formMessage');

    // Simple validation check
    if (!nameInput.value || !emailInput.value || !msgInput.value) {
      showAlert('Please fill in all required fields.', 'error');
      return;
    }

    // Email pattern check
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value)) {
      showAlert('Please enter a valid email address.', 'error');
      return;
    }

    // Set UI state to sending
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="lucide-loader animate-spin"></i> Sending message...';

    // Simulate database delivery / SMTP delay
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="lucide-send"></i> Send Message';
      
      // Show Premium success message
      showAlert('Thank you! Your message was delivered successfully. I will get back to you shortly.', 'success');
      
      // Clear form
      form.reset();
    }, 1500);
  });

  function showAlert(msg, type) {
    if (!alertBox) return;
    
    alertBox.textContent = msg;
    alertBox.style.display = 'block';
    
    if (type === 'success') {
      alertBox.className = 'form-alert form-alert-success';
    } else {
      alertBox.className = 'form-alert form-alert-error';
      // Style inline for error quickly
      alertBox.style.backgroundColor = 'rgba(239, 68, 68, 0.1)';
      alertBox.style.color = '#EF4444';
      alertBox.style.borderColor = 'rgba(239, 68, 68, 0.2)';
      alertBox.style.borderStyle = 'solid';
      alertBox.style.borderWidth = '1px';
    }

    // Scroll to alert slightly
    alertBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}
