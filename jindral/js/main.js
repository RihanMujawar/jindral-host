// Elite Horizon Academy - Core JS Framework

document.addEventListener('DOMContentLoaded', () => {
  // 0. Theme Toggle (Dark/Light Mode)
  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('theme');
  
  // Apply saved theme or detect system preference
  const applyTheme = (theme) => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  };

  if (savedTheme) {
    applyTheme(savedTheme);
  } else {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'dark' : 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // 1. Preloader
  const preloader = document.getElementById('preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      setTimeout(() => {
        preloader.classList.add('opacity-0');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 500);
      }, 300);
    });
    // Fallback if load event already fired
    if (document.readyState === 'complete') {
      setTimeout(() => {
        preloader.classList.add('opacity-0');
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 500);
      }, 300);
    }
  }

  // 2. Sticky Navbar on Scroll
  const nav = document.querySelector('nav');
  if (nav) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 20) {
        nav.classList.add('scrolled', 'shadow-md');
        nav.classList.remove('py-6');
        nav.classList.add('py-4');
      } else {
        nav.classList.remove('scrolled', 'shadow-md');
        nav.classList.remove('py-4');
        nav.classList.add('py-6');
      }
    });
  }

  // 3. Mobile Hamburger Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (mobileMenuBtn && mobileMenu) {
    const iconOpen = mobileMenuBtn.querySelector('.menu-open');
    const iconClose = mobileMenuBtn.querySelector('.menu-close');

    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
      mobileMenu.classList.toggle('flex');
      
      // Toggle burger / close icon
      iconOpen.classList.toggle('hidden');
      iconClose.classList.toggle('hidden');
    });
  }

  // 4. Scroll Reveal Animations (IntersectionObserver)
  const revealElements = document.querySelectorAll('.reveal');
  const revealOnScroll = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Trigger animation once
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(element => {
    revealOnScroll.observe(element);
  });

  // 5. Scroll-to-Top Button
  const scrollTopBtn = document.getElementById('scroll-to-top');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 500) {
        scrollTopBtn.classList.remove('opacity-0', 'invisible');
        scrollTopBtn.classList.add('opacity-100', 'visible');
      } else {
        scrollTopBtn.classList.add('opacity-0', 'invisible');
        scrollTopBtn.classList.remove('opacity-100', 'visible');
      }
    });

    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // 6. Dynamic Achievements Counter
  const counterElements = document.querySelectorAll('.counter');
  if (counterElements.length > 0) {
    const animateCounters = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = entry.target;
          const endValue = parseInt(target.getAttribute('data-target'), 10);
          const duration = 2000; // 2 seconds
          const frameRate = 1000 / 60; // 60fps
          const totalFrames = Math.round(duration / frameRate);
          let currentFrame = 0;

          const updateCounter = () => {
            currentFrame++;
            const progress = currentFrame / totalFrames;
            // Ease-out expo function
            const easeProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const currentValue = Math.floor(easeProgress * endValue);
            
            target.textContent = currentValue;

            if (currentFrame < totalFrames) {
              requestAnimationFrame(updateCounter);
            } else {
              target.textContent = endValue + (target.getAttribute('data-suffix') || '');
            }
          };

          requestAnimationFrame(updateCounter);
          observer.unobserve(target);
        }
      });
    };

    const counterObserver = new IntersectionObserver(animateCounters, {
      threshold: 0.2
    });

    counterElements.forEach(counter => {
      counterObserver.observe(counter);
    });
  }

  // 7. Testimonials Auto-sliding Carousel
  const carouselContainer = document.getElementById('testimonial-carousel');
  if (carouselContainer) {
    const slides = carouselContainer.querySelectorAll('.carousel-slide');
    const dots = carouselContainer.querySelectorAll('.carousel-dot');
    const prevBtn = carouselContainer.querySelector('.carousel-prev');
    const nextBtn = carouselContainer.querySelector('.carousel-next');
    
    let currentSlide = 0;
    let slideInterval;

    const showSlide = (index) => {
      // Bounds check
      if (index >= slides.length) currentSlide = 0;
      else if (index < 0) currentSlide = slides.length - 1;
      else currentSlide = index;

      // Update Slides
      slides.forEach((slide, i) => {
        if (i === currentSlide) {
          slide.classList.remove('hidden');
          slide.classList.add('block', 'animate-fade-in');
        } else {
          slide.classList.add('hidden');
          slide.classList.remove('block', 'animate-fade-in');
        }
      });

      // Update Dots
      if (dots.length > 0) {
        dots.forEach((dot, i) => {
          if (i === currentSlide) {
            dot.classList.add('bg-luxury-gold', 'w-8');
            dot.classList.remove('bg-gray-300', 'w-3');
          } else {
            dot.classList.remove('bg-luxury-gold', 'w-8');
            dot.classList.add('bg-gray-300', 'w-3');
          }
        });
      }
    };

    const startSlideInterval = () => {
      clearInterval(slideInterval);
      slideInterval = setInterval(() => {
        showSlide(currentSlide + 1);
      }, 5000); // 5 seconds auto play
    };

    if (prevBtn && nextBtn) {
      prevBtn.addEventListener('click', () => {
        showSlide(currentSlide - 1);
        startSlideInterval();
      });
      nextBtn.addEventListener('click', () => {
        showSlide(currentSlide + 1);
        startSlideInterval();
      });
    }

    if (dots.length > 0) {
      dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
          showSlide(i);
          startSlideInterval();
        });
      });
    }

    // Initialize
    showSlide(0);
    startSlideInterval();
  }

  // 8. Interactive Lightbox (for gallery.html)
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');
  if (galleryItems.length > 0 && lightbox) {
    const lightboxImg = lightbox.querySelector('.lightbox-image');
    const lightboxTitle = lightbox.querySelector('.lightbox-title');
    const lightboxCategory = lightbox.querySelector('.lightbox-category');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');

    let currentGalleryIndex = 0;

    const openLightbox = (index) => {
      currentGalleryIndex = index;
      const item = galleryItems[index];
      const imgSrc = item.getAttribute('data-src') || item.querySelector('img').getAttribute('src');
      const title = item.getAttribute('data-title') || 'Elite Horizon Campus';
      const category = item.getAttribute('data-category') || 'Gallery';

      lightboxImg.src = imgSrc;
      lightboxTitle.textContent = title;
      lightboxCategory.textContent = category;

      lightbox.classList.remove('opacity-0', 'pointer-events-none');
      lightbox.classList.add('active');
      document.body.style.overflow = 'hidden'; // Stop background scrolling
    };

    const closeLightbox = () => {
      lightbox.classList.add('opacity-0', 'pointer-events-none');
      lightbox.classList.remove('active');
      document.body.style.overflow = ''; // Restore scroll
    };

    const nextImage = () => {
      let nextIndex = currentGalleryIndex + 1;
      if (nextIndex >= galleryItems.length) nextIndex = 0;
      openLightbox(nextIndex);
    };

    const prevImage = () => {
      let prevIndex = currentGalleryIndex - 1;
      if (prevIndex < 0) prevIndex = galleryItems.length - 1;
      openLightbox(prevIndex);
    };

    galleryItems.forEach((item, index) => {
      item.addEventListener('click', (e) => {
        e.preventDefault();
        openLightbox(index);
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (nextBtn) nextBtn.addEventListener('click', nextImage);
    if (prevBtn) prevBtn.addEventListener('click', prevImage);

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextImage();
      if (e.key === 'ArrowLeft') prevImage();
    });

    // Close on click backdrop
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox || e.target.closest('.lightbox-backdrop-target')) {
        closeLightbox();
      }
    });
  }

  // 9. Toast Notifications Framework
  window.showToast = (message, title = 'Success', type = 'success') => {
    // Check if container exists
    let container = document.getElementById('toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toast-container';
      container.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-3 max-w-sm w-full px-4 sm:px-0';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `transform translate-y-5 opacity-0 transition-all duration-400 ease-out bg-white border-l-4 rounded-xl shadow-xl p-4 flex items-start gap-3 glass-card`;
    
    let borderCol = 'border-[#D4AF37]'; // default luxury gold
    let iconSvg = `<svg class="w-6 h-6 text-[#D4AF37] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;
    
    if (type === 'error') {
      borderCol = 'border-red-500';
      iconSvg = `<svg class="w-6 h-6 text-red-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;
    } else if (type === 'info') {
      borderCol = 'border-blue-500';
      iconSvg = `<svg class="w-6 h-6 text-blue-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>`;
    }

    toast.classList.add(borderCol);

    toast.innerHTML = `
      ${iconSvg}
      <div class="flex-grow">
        <h4 class="font-bold text-gray-900 text-sm">${title}</h4>
        <p class="text-xs text-gray-500 mt-0.5">${message}</p>
      </div>
      <button class="text-gray-400 hover:text-gray-600 transition-colors">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
      </button>
    `;

    container.appendChild(toast);

    // Animate in
    setTimeout(() => {
      toast.classList.remove('translate-y-5', 'opacity-0');
    }, 10);

    // Close button action
    const closeBtn = toast.querySelector('button');
    closeBtn.addEventListener('click', () => {
      toast.classList.add('translate-y-[-10px]', 'opacity-0');
      setTimeout(() => toast.remove(), 400);
    });

    // Auto close
    setTimeout(() => {
      if (toast.parentNode) {
        toast.classList.add('translate-y-[-10px]', 'opacity-0');
        setTimeout(() => toast.remove(), 400);
      }
    }, 4000);
  };

  // 10. Interactive Forms (Contact & Newsletter)
  const contactForm = document.getElementById('contact-form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      
      // Loading State animation
      submitBtn.disabled = true;
      submitBtn.innerHTML = `<span class="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>Sending...`;

      setTimeout(() => {
        // Reset and trigger toast
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        window.showToast("Your message has been received. Our luxury academic advisory board will reach out to you within 24 hours.", "Message Sent", "success");
      }, 1500);
    });
  }

  const newsletterForms = document.querySelectorAll('.newsletter-form');
  newsletterForms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const submitBtn = form.querySelector('button[type="submit"]');
      
      if (input && input.value.trim() !== '') {
        submitBtn.disabled = true;
        const origContent = submitBtn.innerHTML;
        submitBtn.innerHTML = `<span class="inline-block w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></span>`;

        setTimeout(() => {
          window.showToast(`Thank you for subscribing! Premium insights will be sent to ${input.value}.`, "Subscription Successful", "success");
          form.reset();
          submitBtn.disabled = false;
          submitBtn.innerHTML = origContent;
        }, 1200);
      }
    });
  });

  // 11. Courses Dynamic Filter and Search (courses.html)
  const courseSearchInput = document.getElementById('course-search');
  const filterPills = document.querySelectorAll('.filter-pill');
  const courseCards = document.querySelectorAll('.course-card');

  if (courseCards.length > 0) {
    let currentCategory = 'all';
    let searchQuery = '';

    const filterCourses = () => {
      courseCards.forEach(card => {
        const category = card.getAttribute('data-category').toLowerCase();
        const title = card.querySelector('.course-title').textContent.toLowerCase();
        const desc = card.querySelector('.course-desc').textContent.toLowerCase();

        const matchesCategory = currentCategory === 'all' || category === currentCategory;
        const matchesSearch = title.includes(searchQuery) || desc.includes(searchQuery);

        if (matchesCategory && matchesSearch) {
          card.classList.remove('hidden');
          // Simple visual fade in
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          setTimeout(() => {
            card.style.transition = 'all 0.4s ease';
            card.style.opacity = '1';
            card.style.transform = 'scale(1)';
          }, 50);
        } else {
          card.classList.add('hidden');
        }
      });
    };

    if (courseSearchInput) {
      courseSearchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        filterCourses();
      });
    }

    if (filterPills.length > 0) {
      filterPills.forEach(pill => {
        pill.addEventListener('click', () => {
          filterPills.forEach(p => p.classList.remove('bg-royal-blue', 'text-white'));
          filterPills.forEach(p => p.classList.add('bg-white', 'text-gray-600', 'hover:bg-gray-50'));
          
          pill.classList.remove('bg-white', 'text-gray-600', 'hover:bg-gray-50');
          pill.classList.add('bg-royal-blue', 'text-white');

          currentCategory = pill.getAttribute('data-category').toLowerCase();
          filterCourses();
        });
      });
    }
  }

  // 12. Active Nav Highlighting
  const activePage = window.location.pathname.split('/').pop() || 'index.html';
  const navLinks = document.querySelectorAll('.nav-link');
  
  navLinks.forEach(link => {
    const href = link.getAttribute('href');
    if (href === activePage) {
      link.classList.add('text-royal-blue', 'font-semibold');
      // Create subtle gold bar under active item for desktop only
      if (!link.classList.contains('mobile-link')) {
        const bar = document.createElement('span');
        bar.className = 'absolute bottom-[-6px] left-0 right-0 h-[2px] bg-luxury-gold rounded-full transition-all duration-300';
        link.classList.add('relative');
        link.appendChild(bar);
      }
    }
  });
});
