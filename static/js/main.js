/**
* Template Name: Mentor
* Template URL: https://bootstrapmade.com/mentor-free-education-bootstrap-theme/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Template inheritance
   */
  async function loadTemplate() {
    try {
      const response = await fetch('maestra.html');
      const html = await response.text();
      const parser = new DOMParser();
      const doc = parser.parseFromString(html, 'text/html');
      
      // Get header and footer from master template
      const masterHeader = doc.querySelector('header').outerHTML;
      const masterFooter = doc.querySelector('footer').outerHTML;
      
      // Insert header and footer
      document.getElementById('header-placeholder').innerHTML = masterHeader;
      document.getElementById('footer-placeholder').innerHTML = masterFooter;
    } catch (error) {
      console.error('Error loading template:', error);
    }
  }

  document.addEventListener('DOMContentLoaded', loadTemplate);

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn?.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });
  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Handle logout
   */
  document.querySelector('.logout-link')?.addEventListener('click', function(e) {
    e.preventDefault();
    // Add your logout logic here
    // For example:
    // await logout();
    window.location.href = 'login.html';
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop?.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Password Recovery Functions
   */
  function initPasswordRecovery() {
    const resetForm = document.getElementById('resetForm');
    const verificationCodeInput = document.getElementById('verificationCode');

    // Send verification code function
    window.sendVerificationCode = function() {
      const email = document.getElementById('email').value;
      if (!email) {
        alert('Por favor ingresa tu correo electrónico');
        return;
      }

      // Here you would make an API call to send the verification code
      // For now, we'll just simulate the process
      document.getElementById('step1').style.display = 'none';
      document.getElementById('step2').style.display = 'block';
    };

    // Verification code input handler
    verificationCodeInput?.addEventListener('input', function() {
      const code = this.value;
      const newPassword = document.getElementById('newPassword');
      const confirmPassword = document.getElementById('confirmPassword');

      // Enable password fields if code is 6 digits
      if (code.length === 6) {
        newPassword.disabled = false;
        confirmPassword.disabled = false;
      } else {
        newPassword.disabled = true;
        confirmPassword.disabled = true;
      }
    });

    // Form submit handler
    resetForm?.addEventListener('submit', function(e) {
      e.preventDefault();
      const newPassword = document.getElementById('newPassword').value;
      const confirmPassword = document.getElementById('confirmPassword').value;

      if (newPassword !== confirmPassword) {
        alert('Las contraseñas no coinciden');
        return;
      }

      // Here you would make an API call to update the password
      // For now, we'll just simulate success
      alert('Contraseña actualizada exitosamente');
      window.location.href = 'login.html';
    });
  }

  // Initialize password recovery functionality
  window.addEventListener('load', initPasswordRecovery);

})();