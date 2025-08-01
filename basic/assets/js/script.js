'use strict';

/**
 * Element toggle function
 * @param {Element} elem - The element to toggle
 */
const toggleElem = (elem) => {
  elem.classList.toggle("active");
};

/**
 * Navbar toggle functionality
 */
const initNavbar = () => {
  const navbar = document.querySelector("[data-navbar]");
  const navTogglers = document.querySelectorAll("[data-nav-toggler]");
  const overlay = document.querySelector("[data-overlay]");
  
  // Check if elements exist to prevent errors
  if (!navbar || !overlay) return;

  // Function to open the mobile menu
  const openMobileMenu = () => {
    navbar.classList.add("active");
    overlay.classList.add("active");
    document.body.classList.add("nav-active");
    document.body.style.overflow = "hidden"; // Prevent scrolling when menu is open
  };

  // Function to close the mobile menu
  const closeMobileMenu = () => {
    navbar.classList.remove("active");
    overlay.classList.remove("active");
    document.body.classList.remove("nav-active");
    document.body.style.overflow = ""; // Restore scrolling
  };

  // Add click event listeners to all nav togglers
  navTogglers.forEach(toggler => {
    toggler.addEventListener("click", (e) => {
      e.preventDefault(); // Prevent default behavior
      
      // Check if the navbar is already active
      if (navbar.classList.contains("active")) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  });

  // Close mobile menu when clicking on overlay
  overlay.addEventListener("click", closeMobileMenu);

  // Close mobile menu when pressing Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && navbar.classList.contains("active")) {
      closeMobileMenu();
    }
  });

  // Close mobile menu when window is resized to desktop size
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 992 && navbar.classList.contains("active")) {
      closeMobileMenu();
    }
  });
};

/**
 * Header sticky & back to top button functionality
 */
const initHeaderScroll = () => {
  const header = document.querySelector("[data-header]");
  const backTopBtn = document.querySelector("[data-back-top-btn]");
  
  const handleScroll = () => {
    if (window.scrollY >= 100) {
      header.classList.add("active", "header-anim");
      backTopBtn.classList.add("active");
    } else {
      header.classList.remove("active", "header-anim");
      backTopBtn.classList.remove("active");
    }
  };

  window.addEventListener("scroll", handleScroll);
};

/**
 * Search box toggle functionality
 */
const initSearchBox = () => {
  const searchTogglers = document.querySelectorAll("[data-search-toggler]");
  const searchBox = document.querySelector("[data-search-box]");

  searchTogglers.forEach(toggler => {
    toggler.addEventListener("click", () => {
      toggleElem(searchBox);
    });
  });
};

/**
 * Wishlist button toggle functionality
 */
const initWishlistButtons = () => {
  const wishlistBtns = document.querySelectorAll("[data-whish-btn]");

  wishlistBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      toggleElem(btn);
    });
  });
};

/**
 * Smooth scrolling for anchor links
 */
const initSmoothScroll = () => {
  const navLinks = document.querySelectorAll('.navbar-link[href^="#"]');
  const navbar = document.querySelector("[data-navbar]");
  const overlay = document.querySelector("[data-overlay]");
  
  // Function to close mobile menu
  const closeMobileMenu = () => {
    if (navbar && overlay) {
      navbar.classList.remove("active");
      overlay.classList.remove("active");
      document.body.classList.remove("nav-active");
      document.body.style.overflow = "";
    }
  };
  
  navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        // Close mobile menu first
        closeMobileMenu();
        
        // Wait a short time for the menu to close before scrolling
        setTimeout(() => {
          const navbarHeight = document.querySelector('[data-header]')?.offsetHeight || 0;
          const targetPosition = targetElement.offsetTop - navbarHeight;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }, 300);
      }
    });
  });
};

/**
 * Form validation for newsletter
 */
const initFormValidation = () => {
  const newsletterForm = document.querySelector('.newsletter-form');
  
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
      const phoneInput = this.querySelector('input[name="phone_number"]');
      const phoneRegex = /^[0-9]{10,15}$/;
      
      if (!phoneRegex.test(phoneInput.value)) {
        e.preventDefault();
        alert('Please enter a valid phone number (10-15 digits)');
      }
    });
  }
};

/**
 * Gallery lightbox functionality
 */
const initGalleryLightbox = () => {
  const galleryItems = document.querySelectorAll('.gallery-item');
  
  // Create lightbox elements if they don't exist
  if (!document.querySelector('.lightbox')) {
    const lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    
    const lightboxImg = document.createElement('img');
    lightboxImg.className = 'lightbox-img';
    
    const lightboxClose = document.createElement('span');
    lightboxClose.className = 'lightbox-close';
    lightboxClose.innerHTML = '&times;';
    
    const lightboxCaption = document.createElement('div');
    lightboxCaption.className = 'lightbox-caption';
    
    lightbox.appendChild(lightboxImg);
    lightbox.appendChild(lightboxClose);
    lightbox.appendChild(lightboxCaption);
    document.body.appendChild(lightbox);
    
    // Close lightbox when clicking on close button or outside the image
    lightboxClose.addEventListener('click', () => {
      lightbox.classList.remove('active');
    });
    
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) {
        lightbox.classList.remove('active');
      }
    });
  }
  
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = document.querySelector('.lightbox-img');
  const lightboxCaption = document.querySelector('.lightbox-caption');
  
  // Add click event to gallery items
  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      const caption = item.querySelector('.gallery-overlay span');
      
      lightboxImg.src = img.src;
      lightboxCaption.textContent = caption ? caption.textContent : '';
      lightbox.classList.add('active');
    });
  });
  
  // Close lightbox with Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('active')) {
      lightbox.classList.remove('active');
    }
  });
};

/**
 * Lazy loading for images
 */
const initLazyLoading = () => {
  if ('IntersectionObserver' in window) {
    const lazyImages = document.querySelectorAll('img[loading="lazy"]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.classList.add('loaded');
          observer.unobserve(img);
        }
      });
    });
    
    lazyImages.forEach(img => {
      imageObserver.observe(img);
    });
  }
};

/**
 * Animate memories timeline on scroll
 */
const initMemoriesAnimation = () => {
  const memoryItems = document.querySelectorAll('.memory-item');
  
  if (!memoryItems.length) return;
  
  const animateMemories = () => {
    memoryItems.forEach((item, index) => {
      const itemPosition = item.getBoundingClientRect().top;
      const screenPosition = window.innerHeight / 1.2;
      
      if (itemPosition < screenPosition) {
        // Add a delay based on the item's index
        setTimeout(() => {
          item.classList.add('fade-in');
          item.style.opacity = '1';
        }, index * 200);
      }
    });
  };
  
  // Set initial opacity to 0
  memoryItems.forEach(item => {
    item.style.opacity = '0';
    item.classList.remove('fade-in');
  });
  
  // Run once on load
  animateMemories();
  
  // Run on scroll
  window.addEventListener('scroll', animateMemories);
};

/**
 * Initialize all functionality when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeaderScroll();
  initSearchBox();
  initWishlistButtons();
  initSmoothScroll();
  initFormValidation();
  initGalleryLightbox();
  initLazyLoading();
  initMemoriesAnimation();
});