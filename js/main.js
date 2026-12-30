/**
 * Shree Mauli India - Wireframe Interactions
 * Vanilla JS ready for WordPress theme enqueue
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');
  const scrollTopBtn = document.getElementById('scrollTop');
  const filterBtns = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');
  const quoteForm = document.getElementById('quoteForm');
  const formStatus = document.getElementById('formStatus');

  // Mobile Menu Toggle
  if (mobileToggle && mainNav) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mainNav.classList.toggle('open');
      mobileToggle.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mainNav.classList.remove('open');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Sticky Header Shadow & Scroll-to-Top Button
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      header?.classList.add('scrolled');
      scrollTopBtn?.classList.add('visible');
    } else {
      header?.classList.remove('scrolled');
      scrollTopBtn?.classList.remove('visible');
    }
  });

  scrollTopBtn?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Product Category Filter
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      filterBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');

      productCards.forEach((card) => {
        const category = card.dataset.category;
        if (filter === 'all' || category === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Quote Form Validation (Wireframe Demo)
  quoteForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const country = document.getElementById('country').value.trim();
    const message = document.getElementById('message').value.trim();

    if (!fullName || !email || !country || !message) {
      formStatus.textContent = 'Please fill in all required fields marked with *.';
      formStatus.className = 'form-status error';
      return;
    }

    formStatus.textContent = 'Thank you! Your export enquiry has been recorded (wireframe demo).';
    formStatus.className = 'form-status success';
    quoteForm.reset();
  });

  // Hero Banner Slider
  const slides = document.querySelectorAll('.banner-slider .slide');
  const prevBtn = document.getElementById('sliderPrev');
  const nextBtn = document.getElementById('sliderNext');
  const dotsWrap = document.getElementById('sliderDots');

  if (slides.length > 0 && dotsWrap) {
    let current = 0;
    let timer;

    slides.forEach((_, idx) => {
      const dot = document.createElement('button');
      dot.className = `slider-dot${idx === 0 ? ' active' : ''}`;
      dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
      dot.addEventListener('click', () => goTo(idx));
      dotsWrap.appendChild(dot);
    });

    const dots = dotsWrap.querySelectorAll('.slider-dot');

    function goTo(index) {
      slides[current].classList.remove('active');
      dots[current].classList.remove('active');
      current = (index + slides.length) % slides.length;
      slides[current].classList.add('active');
      dots[current].classList.add('active');
    }

    function startAuto() {
      timer = setInterval(() => goTo(current + 1), 4500);
    }

    prevBtn?.addEventListener('click', () => { clearInterval(timer); goTo(current - 1); startAuto(); });
    nextBtn?.addEventListener('click', () => { clearInterval(timer); goTo(current + 1); startAuto(); });

    startAuto();
  }

  // Get a Quote Modal (works across all pages)
  const quoteTriggers = document.querySelectorAll('.header-actions .btn-primary, #openQuoteModal');
  if (quoteTriggers.length > 0) {
    const modalBackdrop = document.createElement('div');
    modalBackdrop.className = 'quote-modal-backdrop';
    modalBackdrop.setAttribute('role', 'dialog');
    modalBackdrop.setAttribute('aria-modal', 'true');
    modalBackdrop.setAttribute('aria-labelledby', 'quoteModalTitle');
    modalBackdrop.innerHTML = `
      <div class="quote-modal">
        <div class="quote-modal-header">
          <div>
            <span class="eyebrow" style="margin-bottom:4px;">Export Enquiry</span>
            <h3 id="quoteModalTitle">Request an Export Quote</h3>
          </div>
          <button type="button" class="quote-modal-close" aria-label="Close modal">&times;</button>
        </div>
        <form id="modalQuoteForm" novalidate>
          <div class="form-row">
            <div class="form-group">
              <label for="mName">Full Name *</label>
              <input type="text" id="mName" placeholder="Your name" required />
            </div>
            <div class="form-group">
              <label for="mCompany">Company Name</label>
              <input type="text" id="mCompany" placeholder="Your company" />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label for="mEmail">Email Address *</label>
              <input type="email" id="mEmail" placeholder="you@company.com" required />
            </div>
            <div class="form-group">
              <label for="mCountry">Destination Country *</label>
              <input type="text" id="mCountry" placeholder="e.g. UAE, UK, USA" required />
            </div>
          </div>
          <div class="form-group">
            <label for="mProduct">Product of Interest</label>
            <select id="mProduct">
              <option value="">Select a category</option>
              <option value="Fresh Fruits">Fresh Fruits</option>
              <option value="Fresh Vegetables">Fresh Vegetables</option>
              <option value="Indian Spices">Indian Spices</option>
              <option value="Grains & Pulses">Grains &amp; Pulses</option>
              <option value="Other">Other / Custom Requirement</option>
            </select>
          </div>
          <div class="form-group">
            <label for="mMsg">Requirement Details *</label>
            <textarea id="mMsg" rows="3" placeholder="Quantity, packaging preference, destination port..." required></textarea>
          </div>
          <button type="submit" class="btn btn-primary btn-full">Submit Export Enquiry</button>
          <p class="form-status" id="modalFormStatus" aria-live="polite"></p>
        </form>
      </div>
    `;
    document.body.appendChild(modalBackdrop);

    const closeBtn = modalBackdrop.querySelector('.quote-modal-close');
    const modalForm = modalBackdrop.querySelector('#modalQuoteForm');
    const modalStatus = modalBackdrop.querySelector('#modalFormStatus');

    const closeModal = () => modalBackdrop.classList.remove('open');

    quoteTriggers.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        modalBackdrop.classList.add('open');
      });
    });

    closeBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) closeModal();
    });

    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = modalBackdrop.querySelector('#mName').value.trim();
      const email = modalBackdrop.querySelector('#mEmail').value.trim();
      const country = modalBackdrop.querySelector('#mCountry').value.trim();
      const msg = modalBackdrop.querySelector('#mMsg').value.trim();

      if (!name || !email || !country || !msg) {
        modalStatus.textContent = 'Please fill in all required fields marked with *.';
        modalStatus.className = 'form-status error';
        return;
      }

      modalStatus.textContent = 'Thank you! Your export enquiry has been recorded.';
      modalStatus.className = 'form-status success';
      modalForm.reset();
    });
  }

  // Animated Stats Counter
  const counters = document.querySelectorAll('.counter');
  if (counters.length > 0) {
    const animateCounter = (el) => {
      const target = Number(el.dataset.target);
      const suffix = el.dataset.suffix || '';
      const duration = 1400;
      const startTime = performance.now();

      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * target);
        el.textContent = `${value}${suffix}`;
        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          el.textContent = `${target}${suffix}`;
        }
      };

      requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach((c) => observer.observe(c));
  }

  // FAQ Accordion
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length > 0) {
    faqItems.forEach((item) => {
      const btn = item.querySelector('.faq-question');
      if (!btn) return;
      btn.addEventListener('click', () => {
        const isActive = item.classList.contains('active');
        faqItems.forEach((el) => {
          el.classList.remove('active');
          const elBtn = el.querySelector('.faq-question');
          if (elBtn) elBtn.setAttribute('aria-expanded', 'false');
        });
        if (!isActive) {
          item.classList.add('active');
          btn.setAttribute('aria-expanded', 'true');
        }
      });
    });
  }
});
