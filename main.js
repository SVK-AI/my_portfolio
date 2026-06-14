document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     LUCIDE ICONS INITIALIZATION
     ========================================================================== */
  if (window.lucide) {
    window.lucide.createIcons();
  }

  /* ==========================================================================
     CUSTOM CURSOR CONTROL
     ========================================================================== */
  const cursor = document.querySelector('.custom-cursor');
  const cursorFollower = document.querySelector('.custom-cursor-follower');
  
  if (cursor && cursorFollower) {
    document.addEventListener('mousemove', (e) => {
      // Direct positioning for dot
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
      cursor.style.opacity = '1';

      // Smooth delay positioning for follower
      cursorFollower.animate({
        left: `${e.clientX}px`,
        top: `${e.clientY}px`
      }, { duration: 400, fill: 'forwards' });
      cursorFollower.style.opacity = '1';
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
      cursor.style.opacity = '0';
      cursorFollower.style.opacity = '0';
    });

    // Expand follower on interactive hovers
    const interactiveElements = document.querySelectorAll('a, button, .interest-badge, .contact-item-link, .cert-card, .scroll-avatar-widget');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => {
        cursorFollower.style.width = '52px';
        cursorFollower.style.height = '52px';
        cursorFollower.style.borderColor = 'var(--accent-cyan)';
        cursor.style.transform = 'translate(-50%, -50%) scale(1.5)';
      });
      el.addEventListener('mouseleave', () => {
        cursorFollower.style.width = '32px';
        cursorFollower.style.height = '32px';
        cursorFollower.style.borderColor = 'var(--accent-purple)';
        cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      });
    });
  }

  /* ==========================================================================
     MOBILE NAVIGATION TOGGLE
     ========================================================================== */
  const mobileNavToggle = document.querySelector('.mobile-nav-toggle');
  const navMenu = document.querySelector('.nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (mobileNavToggle && navMenu) {
    mobileNavToggle.addEventListener('click', () => {
      mobileNavToggle.classList.toggle('open');
      navMenu.classList.toggle('open');
    });

    // Close menu when clicking a link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNavToggle.classList.remove('open');
        navMenu.classList.remove('open');
      });
    });
  }

  /* ==========================================================================
     NAV BAR ACTIVE STATE & HEADER SCROLL EFFECT
     ========================================================================== */
  const header = document.querySelector('.header');
  const sections = document.querySelectorAll('section');

  window.addEventListener('scroll', () => {
    // Header background change
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Active link update based on scroll position
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - parseInt(getComputedStyle(document.documentElement).scrollPaddingTop) - 10;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  });

  /* ==========================================================================
     HERO SECTION TYPING ANIMATION
     ========================================================================== */
  const typingTarget = document.getElementById('typing-text');
  if (typingTarget) {
    const roles = [
      'an AI & Machine Learning Engineer.',
      'a Data Engineering Enthusiast.',
      'a Large Language Model (LLM) Builder.',
      'a RAG Solutions Developer.'
    ];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function type() {
      const currentRole = roles[roleIndex];
      if (isDeleting) {
        typingTarget.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typingSpeed = 50; // Faster deleting
      } else {
        typingTarget.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typingSpeed = 100; // Normal typing
      }

      if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typingSpeed = 2000; // Pause at end of word
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typingSpeed = 500; // Pause before typing next word
      }

      setTimeout(type, typingSpeed);
    }

    type();
  }

  /* ==========================================================================
     THEME TOGGLE (LIGHT / DARK MODE)
     ========================================================================== */
  const themeToggle = document.getElementById('theme-toggle');
  const body = document.body;

  // Load saved preference
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    body.className = savedTheme;
  } else {
    body.classList.add('dark-mode');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      if (body.classList.contains('dark-mode')) {
        body.classList.replace('dark-mode', 'light-mode');
        localStorage.setItem('theme', 'light-mode');
      } else {
        body.classList.replace('light-mode', 'dark-mode');
        localStorage.setItem('theme', 'dark-mode');
      }
      if (window.lucide) {
        window.lucide.createIcons();
      }
    });
  }

  /* ==========================================================================
     SCROLL REVEAL & SKILLS PROGRESS ANIMATION
     ========================================================================== */
  const revealElements = document.querySelectorAll('.reveal');
  const progressBars = document.querySelectorAll('.progress-bar');
  const skillsSection = document.getElementById('skills');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealElements.forEach(el => revealObserver.observe(el));

  // Skills progress trigger when skills section is in viewport
  if (skillsSection) {
    const skillsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          progressBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
          });
          skillsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
    skillsObserver.observe(skillsSection);
  }

  /* ==========================================================================
     REACTIVE SCROLL AVATAR WIDGET LOGIC
     ========================================================================== */
  const avatarWidget = document.getElementById('scroll-avatar-widget');
  const speechText = avatarWidget ? avatarWidget.querySelector('.speech-text') : null;
  
  let lastScrollY = window.scrollY;
  let speechTimeout;

  // Eye movement logic matching cursor direction
  const leftPupil = document.getElementById('left-eye-pupil');
  const rightPupil = document.getElementById('right-eye-pupil');

  document.addEventListener('mousemove', (e) => {
    if (!avatarWidget) return;
    const widgetRect = avatarWidget.getBoundingClientRect();
    
    // Find center of eyes inside viewport
    const widgetCenterX = widgetRect.left + widgetRect.width / 2;
    const widgetCenterY = widgetRect.top + widgetRect.height / 2;
    
    // Angle and distance of mouse from widget
    const dx = e.clientX - widgetCenterX;
    const dy = e.clientY - widgetCenterY;
    const distance = Math.sqrt(dx*dx + dy*dy);
    
    // Shift factor (max 1.8px deflection)
    const maxShift = 1.8;
    const shiftX = (dx / (distance || 1)) * maxShift;
    const shiftY = (dy / (distance || 1)) * maxShift;

    // Apply translations relative to initial cx/cy positions
    if (leftPupil && rightPupil) {
      leftPupil.setAttribute('transform', `translate(${shiftX}, ${shiftY})`);
      rightPupil.setAttribute('transform', `translate(${shiftX}, ${shiftY})`);
    }
  });

  function showSpeechBubble(message, duration = 3000) {
    if (!speechText) return;
    speechText.textContent = message;
    avatarWidget.classList.add('active-status');

    clearTimeout(speechTimeout);
    speechTimeout = setTimeout(() => {
      avatarWidget.classList.remove('active-status');
    }, duration);
  }

  function handleScrollAvatar() {
    if (!avatarWidget) return;
    
    const currentScrollY = window.scrollY;
    const isScrollingDown = currentScrollY > lastScrollY;
    const viewportHeight = window.innerHeight;
    const bodyHeight = document.body.offsetHeight;
    
    // Clear all state classes
    avatarWidget.classList.remove('state-idle', 'state-down', 'state-up', 'state-bottom');

    if (currentScrollY < 120) {
      // 1. Top of Page State
      avatarWidget.classList.add('state-idle');
      speechText.textContent = "Hey there! I'm Vishal. Let's explore! 👋";
    } else if (viewportHeight + currentScrollY >= bodyHeight - 100) {
      // 2. Bottom of Page State
      avatarWidget.classList.add('state-bottom');
      speechText.textContent = "Reach out, let's build something! 💬";
      // Auto bubble on arrival
      avatarWidget.classList.add('active-status');
    } else if (isScrollingDown) {
      // 3. Scrolling Down
      avatarWidget.classList.add('state-down');
      speechText.textContent = "Going down... check out my skills! 🚀";
      avatarWidget.classList.add('active-status');
    } else {
      // 4. Scrolling Up
      avatarWidget.classList.add('state-up');
      speechText.textContent = "Heading back up! ⚡";
      avatarWidget.classList.add('active-status');
    }

    lastScrollY = currentScrollY;
  }

  // Optimize scroll tracking with requestAnimationFrame
  let isScrolling = false;
  window.addEventListener('scroll', () => {
    if (!isScrolling) {
      window.requestAnimationFrame(() => {
        handleScrollAvatar();
        isScrolling = false;
      });
      isScrolling = true;
    }
  });

  // Tap/Click behavior: scroll back to top if at bottom or scrolling up
  if (avatarWidget) {
    avatarWidget.addEventListener('click', () => {
      const isUpOrBottom = avatarWidget.classList.contains('state-up') || 
                           avatarWidget.classList.contains('state-bottom') ||
                           window.scrollY > 200;
      if (isUpOrBottom) {
        showSpeechBubble("Zooming back to top! 💫", 1500);
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      } else {
        showSpeechBubble("Scroll down to read my portfolio! 👇", 2000);
      }
    });
  }

  // Initialize first state
  handleScrollAvatar();

  /* ==========================================================================
     CONTACT FORM SUBMISSION WITH FEEDBACK
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('.form-submit-btn');
      const originalBtnText = submitBtn.innerHTML;
      
      // UI feedback loading state
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending... <i data-lucide="loader" class="spin"></i>';
      if (window.lucide) window.lucide.createIcons();

      // Mock API trigger
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
        if (window.lucide) window.lucide.createIcons();

        // Display success response
        formFeedback.textContent = "Thank you, Vishal will get back to you shortly!";
        formFeedback.className = "form-feedback-message success";
        contactForm.reset();

        // Show bubble celebration
        if (avatarWidget) {
          showSpeechBubble("Success! Message sent to Vishal. 🎉", 4000);
          avatarWidget.classList.remove('state-idle', 'state-down', 'state-up');
          avatarWidget.classList.add('state-bottom');
        }

        // Hide success message after 5 seconds
        setTimeout(() => {
          formFeedback.style.display = 'none';
        }, 5000);

      }, 1500);
    });
  }

});
