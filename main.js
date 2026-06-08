document.addEventListener('DOMContentLoaded', () => {
  // --- Scroll Interactivity ---
  const header = document.querySelector('header');
  const scrollThreshold = 50;

  const handleScroll = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  // Run on load in case page is already scrolled
  handleScroll();
  window.addEventListener('scroll', handleScroll);

  // --- Dynamic Sliding Hover Capsule ---
  const navList = document.querySelector('.nav-list');
  const hoverBackdrop = document.querySelector('.nav-hover-backdrop');
  const navLinks = document.querySelectorAll('.nav-link');

  if (navList && hoverBackdrop) {
    navLinks.forEach(link => {
      link.addEventListener('mouseenter', () => {
        const linkRect = link.getBoundingClientRect();
        const listRect = navList.getBoundingClientRect();

        // Calculate dimensions relative to the nav-list container
        const left = linkRect.left - listRect.left;
        const width = linkRect.width;
        const height = linkRect.height;
        const top = linkRect.top - listRect.top;

        // Apply styles to the sliding capsule
        hoverBackdrop.style.left = `${left}px`;
        hoverBackdrop.style.width = `${width}px`;
        hoverBackdrop.style.height = `${height}px`;
        hoverBackdrop.style.top = `${top}px`;
      });
    });

    // Reset backdrop placement if mouse leaves the nav-list entirely
    navList.addEventListener('mouseleave', () => {
      // Small timeout to allow transition to fade out before resetting position
      setTimeout(() => {
        // Only reset if mouse is still outside
        if (!navList.matches(':hover')) {
          hoverBackdrop.style.width = '0px';
          hoverBackdrop.style.left = '0px';
        }
      }, 300);
    });
  }

  // --- Resolve Active Link by Filename ---
  const resolveActiveLink = () => {
    const currentPath = window.location.pathname;
    // Extract filename from the end of the path (e.g. "index.html")
    let filename = currentPath.substring(currentPath.lastIndexOf('/') + 1);
    
    // Default to index.html if path ends in slash or empty
    if (!filename || filename === '') {
      filename = 'index.html';
    }

    let foundActive = false;
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      
      // Match the href attribute (e.g. "services.html")
      if (filename === href || (filename === '' && href === 'index.html')) {
        link.classList.add('active');
        foundActive = true;
      } else {
        link.classList.remove('active');
      }
    });

    // Fallback: If no match found (e.g. running on server with clean URLs),
    // check if href is included in the path
    if (!foundActive) {
      navLinks.forEach(link => {
        const href = link.getAttribute('href');
        const cleanHref = href.replace('.html', '');
        if (currentPath.includes(cleanHref) && cleanHref !== 'index') {
          link.classList.add('active');
        }
      });
    }
  };

  resolveActiveLink();

  // --- Mobile Hamburger Menu ---
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      }
    });

    // Close mobile menu when clicking any nav link
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // --- Dark/Light Theme Switcher ---
  const themeToggle = document.getElementById('theme-toggle');
  
  const applyTheme = (theme) => {
    document.body.setAttribute('data-theme', theme);
  };

  const getSavedTheme = () => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved;
    // Fallback to system preferences
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  };

  // Set initial theme
  const initialTheme = getSavedTheme();
  applyTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const currentTheme = document.body.getAttribute('data-theme') || 'dark';
      const newTheme = currentTheme === 'light' ? 'dark' : 'light';
      applyTheme(newTheme);
      localStorage.setItem('theme', newTheme);
    });
  }
});
