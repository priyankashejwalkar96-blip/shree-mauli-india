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

  // Activate category filter from URL hash (e.g. products.html#spices)
  const applyCategoryFromHash = () => {
    const hash = window.location.hash.replace('#', '').trim();
    if (!hash || !filterBtns.length) return;
    const matchingBtn = Array.from(filterBtns).find((b) => b.dataset.filter === hash);
    if (matchingBtn) {
      matchingBtn.click();
    }
  };

  applyCategoryFromHash();
  window.addEventListener('hashchange', applyCategoryFromHash);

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

  // Product Details Page Loader
  const pdTitleEl = document.getElementById('pdTitle');
  if (pdTitleEl) {
    const productsData = {
      'red-onion': {
        cat: 'Export • Fresh Vegetables',
        title: 'Red Onion',
        img: 'images/product-red-onion.jpg',
        desc: 'Export-grade Nashik Red Onions, cured and packed in ventilated mesh bags for long-distance transit.',
        origin: 'Nashik, Maharashtra, India',
        packaging: '5 kg / 10 kg / 20 kg / 25 kg Leno mesh bags',
        freight: 'Sea Reefer & Dry Container / Air Freight',
        certs: 'APEDA, FSSAI & Phytosanitary Certified'
      },
      'potato': {
        cat: 'Export • Fresh Vegetables',
        title: 'Potato',
        img: 'images/product-potato.jpg',
        desc: 'Farm-fresh, uniform-size Indian potatoes sorted and graded for global wholesale and retail markets.',
        origin: 'Maharashtra & Gujarat, India',
        packaging: '10 kg / 20 kg / 25 kg mesh or jute bags',
        freight: 'Sea Reefer & Air Freight',
        certs: 'APEDA, FSSAI & Phytosanitary Certified'
      },
      'garlic': {
        cat: 'Export • Fresh Vegetables',
        title: 'Garlic',
        img: 'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?auto=format&fit=crop&w=800&q=80',
        desc: 'Aromatic, well-cured Indian garlic bulbs with tight cloves and extended shelf life.',
        origin: 'Madhya Pradesh & Maharashtra, India',
        packaging: '5 kg / 10 kg / 20 kg mesh bags or cartons',
        freight: 'Sea & Air Freight',
        certs: 'APEDA, FSSAI & Phytosanitary Certified'
      },
      'green-chilli': {
        cat: 'Export • Fresh Vegetables',
        title: 'Green Chilli',
        img: 'images/product-green-chilli.jpg',
        desc: 'Fresh, pungent G4 green chillies air-freighted in ventilated cartons to preserve crispness.',
        origin: 'Maharashtra, India',
        packaging: '4 kg / 5 kg ventilated corrugated cartons',
        freight: 'Temperature-controlled Air Freight',
        certs: 'APEDA, FSSAI & Phytosanitary Certified'
      },
      'other-fresh-vegetables': {
        cat: 'Export • Fresh Vegetables',
        title: 'Other Fresh Vegetables',
        img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=80',
        desc: 'Seasonal farm-fresh Indian vegetables graded and packed to international buyer specifications.',
        origin: 'Pune & Nashik, Maharashtra, India',
        packaging: 'Custom export cartons & crates',
        freight: 'Air & Sea Reefer Freight',
        certs: 'APEDA, FSSAI & Phytosanitary Certified'
      },
      'pomegranate': {
        cat: 'Export • Fresh Fruits',
        title: 'Pomegranate',
        img: 'images/product-pomegranate.jpg',
        desc: 'Ruby-red Bhagwa pomegranates with high brix and export-grade sorting.',
        origin: 'Solapur & Nashik, Maharashtra, India',
        packaging: '3.5 kg / 5 kg ventilated corrugated cartons',
        freight: 'Temperature-controlled Air & Sea Reefer',
        certs: 'APEDA, FSSAI, Phytosanitary & GlobalG.A.P.'
      },
      'grapes': {
        cat: 'Export • Fresh Fruits',
        title: 'Grapes',
        img: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=800&q=80',
        desc: 'Crisp Thompson Seedless & black grapes from Nashik vineyards, pre-cooled for export.',
        origin: 'Nashik, Maharashtra, India',
        packaging: '4.5 kg / 5 kg punnets in master cartons',
        freight: 'Temperature-controlled Air & Sea Reefer',
        certs: 'APEDA, FSSAI & GlobalG.A.P.'
      },
      'watermelon': {
        cat: 'Export • Fresh Fruits',
        title: 'Watermelon',
        img: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
        desc: 'Sweet, juicy export-quality watermelons with careful handling and cushioned packing.',
        origin: 'Maharashtra, India',
        packaging: 'Export-grade corrugated bins / cartons',
        freight: 'Sea Reefer & Air Freight',
        certs: 'APEDA, FSSAI & Phytosanitary Certified'
      },
      'orange': {
        cat: 'Export • Fresh Fruits',
        title: 'Orange',
        img: 'images/product-orange.jpg',
        desc: 'Fresh Nagpur oranges with vibrant color and natural citrus sweetness.',
        origin: 'Nagpur, Maharashtra, India',
        packaging: '10 kg / 15 kg ventilated cartons',
        freight: 'Sea Reefer & Air Freight',
        certs: 'APEDA, FSSAI & Phytosanitary Certified'
      },
      'sweet-lime': {
        cat: 'Export • Fresh Fruits',
        title: 'Sweet Lime',
        img: 'images/product-sweet-lime.jpg',
        desc: 'Juicy, hand-picked Mosambi (Sweet Lime) for fresh juice & retail markets.',
        origin: 'Maharashtra, India',
        packaging: '10 kg / 15 kg ventilated cartons',
        freight: 'Sea Reefer & Air Freight',
        certs: 'APEDA, FSSAI & Phytosanitary Certified'
      },
      'banana': {
        cat: 'Export • Fresh Fruits',
        title: 'Banana',
        img: 'images/product-banana.jpg',
        desc: 'Grand Naine (G9) Cavendish bananas packed in export-grade ventilated boxes.',
        origin: 'Jalgaon & Solapur, Maharashtra, India',
        packaging: '13 kg / 13.5 kg export cartons',
        freight: 'Sea Reefer Freight',
        certs: 'APEDA, FSSAI & Phytosanitary Certified'
      },
      'fresh-coconut': {
        cat: 'Export • Agro Commodities',
        title: 'Fresh Coconut',
        img: 'images/product-fresh-coconut.jpg',
        desc: 'Semi-husked & mature Indian coconuts with rich kernel and natural water.',
        origin: 'South India & Maharashtra',
        packaging: '25 / 30 pcs PP woven bags',
        freight: 'Sea Container Freight',
        certs: 'APEDA, FSSAI & Phytosanitary Certified'
      },
      'basmati-rice': {
        cat: 'Export • Agro Commodities',
        title: 'Basmati Rice',
        img: 'images/product-basmati-rice.jpg',
        desc: 'Aged 1121 & Traditional extra-long-grain aromatic Basmati rice.',
        origin: 'Punjab & Haryana, India',
        packaging: '5 kg / 10 kg / 25 kg / 50 kg PP & Jute bags',
        freight: 'Sea Container Freight',
        certs: 'APEDA, FSSAI & ISO 22000:2018'
      },
      'non-basmati-rice': {
        cat: 'Export • Agro Commodities',
        title: 'Non-Basmati Rice',
        img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
        desc: 'IR64, Sona Masoori, and Swarna parboiled & raw rice varieties for bulk export.',
        origin: 'India',
        packaging: '25 kg / 50 kg PP woven bags',
        freight: 'Sea Container Freight',
        certs: 'APEDA, FSSAI & ISO 22000:2018'
      },
      'moringa-powder': {
        cat: 'Export • Agro Commodities',
        title: 'Moringa Powder',
        img: 'images/product-moringa-powder.jpg',
        desc: '100% pure, shade-dried organic Moringa leaf powder for nutraceutical & food markets.',
        origin: 'Maharashtra & Tamil Nadu, India',
        packaging: '10 kg / 20 kg / 25 kg food-grade lined cartons',
        freight: 'Air & Sea Freight',
        certs: 'FSSAI, APEDA & ISO 22000:2018'
      },
      'indian-spices': {
        cat: 'Export • Agro Commodities',
        title: 'Indian Spices',
        img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=800&q=80',
        desc: 'Whole & ground turmeric, cumin, coriander, and red chilli spices.',
        origin: 'Sangli, Unjha & Guntur, India',
        packaging: '10 kg / 25 kg / 50 kg moisture-barrier bags',
        freight: 'Sea & Air Freight',
        certs: 'Spices Board, FSSAI & ISO 22000:2018'
      },
      'corn-ddgs': {
        cat: 'Import Category',
        title: 'Corn DDGS',
        img: 'images/import-corn-ddgs.jpg',
        desc: 'High-protein Dried Distillers Grains with Solubles for livestock and poultry feed.',
        origin: 'Global Sourcing',
        packaging: '50 kg PP bags / Bulk container',
        freight: 'Sea Container Freight',
        certs: 'Import Quality & Lab Tested'
      },
      'rice-ddgs': {
        cat: 'Import Category',
        title: 'Rice DDGS',
        img: 'images/import-rice-ddgs.jpg',
        desc: 'Nutrient-rich Rice Dried Distillers Grains with Solubles for balanced animal nutrition.',
        origin: 'Global Sourcing',
        packaging: '50 kg PP bags / Bulk container',
        freight: 'Sea Container Freight',
        certs: 'Import Quality & Lab Tested'
      },
      'animal-feed-ingredients': {
        cat: 'Import Category',
        title: 'Animal Feed Ingredients',
        img: 'images/category-import-feed.jpg',
        desc: 'Quality-tested feed raw materials and protein supplements for commercial feed mills.',
        origin: 'Global Sourcing',
        packaging: '50 kg bags / Jumbo bags',
        freight: 'Sea Container Freight',
        certs: 'Import Quality & Lab Tested'
      },
      'agricultural-commodities': {
        cat: 'Import Category',
        title: 'Agricultural Commodities',
        img: 'images/category-grains-pulses.jpg',
        desc: 'Bulk grains, pulses, and agro raw materials sourced from trusted international suppliers.',
        origin: 'Global Sourcing',
        packaging: '25 kg / 50 kg PP bags / Bulk',
        freight: 'Sea Container Freight',
        certs: 'Phytosanitary & Quality Certified'
      },
      'pomegranates': {
        cat: 'Fresh Fruits',
        title: 'Fresh Pomegranates (Bhagwa)',
        img: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=800&q=80',
        desc: 'Deep red arils, high brix level, export-grade 3.5 kg / 5 kg corrugated box packing. Hand-harvested from Solapur & Nashik orchards.',
        origin: 'Solapur & Nashik, Maharashtra, India',
        packaging: '3.5 kg / 5 kg ventilated corrugated cartons',
        freight: 'Temperature-controlled Air & Sea Reefer',
        certs: 'APEDA, FSSAI, Phytosanitary & GlobalG.A.P.'
      },
      'mangoes-bananas': {
        cat: 'Fresh Fruits',
        title: 'Alphonso Mangoes & G9 Bananas',
        img: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=700&q=80',
        desc: 'GI-tagged Ratnagiri Alphonso, Kesar mangoes & G9 Cavendish bananas with pre-cooling and cold-chain dispatch.',
        origin: 'Ratnagiri & Jalgaon, Maharashtra, India',
        packaging: '2.5 kg / 4 kg mango boxes; 13 kg banana cartons',
        freight: 'Air Cargo & Reefer Sea Container',
        certs: 'APEDA, FSSAI, Hot-Water Treatment & Phytosanitary'
      },
      'onions': {
        cat: 'Fresh Vegetables',
        title: 'Nashik Red & White Onions',
        img: 'https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?auto=format&fit=crop&w=700&q=80',
        desc: 'Well-cured, uniform size grading (45mm–65mm+), pungent aroma, and long shelf life in mesh bag packaging.',
        origin: 'Lasalgaon & Nashik, Maharashtra, India',
        packaging: '10 kg / 20 kg / 25 kg Leno Mesh Bags',
        freight: '20ft / 40ft Reefer & Ventilated Containers',
        certs: 'APEDA, FSSAI & Phytosanitary Certificate'
      },
      'chillies-okra': {
        cat: 'Fresh Vegetables',
        title: 'G4 Green Chillies & Tender Okra',
        img: 'https://images.unsplash.com/photo-1588252303782-cb80119abd6d?auto=format&fit=crop&w=700&q=80',
        desc: 'Farm-fresh G4 green chillies and tender export-grade okra packed for rapid air & sea freight.',
        origin: 'Maharashtra & Gujarat, India',
        packaging: '3.5 kg / 5 kg ventilated corrugated boxes',
        freight: 'Express Air Freight & Reefer Sea',
        certs: 'APEDA, FSSAI, MRL Residue Tested & Phytosanitary'
      },
      'cashews-raisins': {
        cat: 'Natural Dry Fruits',
        title: 'W180 / W240 Cashews & Raisins',
        img: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=700&q=80',
        desc: 'Premium whole white cashews and golden/green Nashik raisins in vacuum-sealed export cartons.',
        origin: 'Konkan & Sangli, Maharashtra, India',
        packaging: '10 kg / 20 kg vacuum-sealed tin/carton packs',
        freight: 'Sea Container & Air Cargo',
        certs: 'FSSAI, ISO 22000:2018 & Phytosanitary'
      },
      'almonds-walnuts': {
        cat: 'Natural Dry Fruits',
        title: 'Almonds, Walnuts & Dates',
        img: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?auto=format&fit=crop&w=700&q=80',
        desc: 'Carefully sorted, moisture-controlled dry fruits with custom private-label retail packs.',
        origin: 'Jammu & Kashmir / Imported & Graded in India',
        packaging: '5 kg / 10 kg food-grade cartons & retail pouches',
        freight: 'Sea & Air Freight',
        certs: 'FSSAI, ISO 22000:2018 & Lab Tested'
      },
      'turmeric-cumin': {
        cat: 'Aromatic Spices',
        title: 'Turmeric, Cumin & Red Chilli',
        img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=700&q=80',
        desc: 'High-curcumin Salem/Erode turmeric, aromatic Jeera, and Guntur/Byadgi chillies compliant with EU & US MRL standards.',
        origin: 'Sangli, Erode, Unjha & Guntur, India',
        packaging: '25 kg / 50 kg PP & Kraft Paper Bags',
        freight: '20ft / 40ft Dry & Reefer Containers',
        certs: 'Spices Board, APEDA, FSSAI & NABL Lab Reports'
      },
      'cardamom-pepper': {
        cat: 'Aromatic Spices',
        title: 'Cardamom, Black Pepper & Coriander',
        img: 'https://images.unsplash.com/photo-1532336414038-cf19250c5757?auto=format&fit=crop&w=700&q=80',
        desc: 'Aromatic whole and ground Indian spices, lab-tested for volatile oil content and packed in moisture-barrier bags.',
        origin: 'Kerala, Karnataka & Rajasthan, India',
        packaging: '10 kg / 25 kg multi-wall moisture-barrier bags',
        freight: 'Air & Sea Freight',
        certs: 'Spices Board, FSSAI & ISO 22000:2018'
      },
      'basmati-millets': {
        cat: 'Grains & Pulses',
        title: '1121 Basmati Rice & Millets',
        img: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=700&q=80',
        desc: 'Extra-long grain 1121 Basmati, Sona Masoori, and nutritious Indian millets in bulk PP bags.',
        origin: 'Punjab, Haryana & Maharashtra, India',
        packaging: '25 kg / 50 kg PP, Jute & Non-Woven Bags',
        freight: '20ft / 40ft Dry Sea Containers',
        certs: 'APEDA, FSSAI, ISO 22000 & Fumigation Certificate'
      },
      'chickpeas-lentils': {
        cat: 'Grains & Pulses',
        title: 'Chickpeas, Lentils & Pulses',
        img: 'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?auto=format&fit=crop&w=700&q=80',
        desc: 'Sortex-cleaned Kabuli chana, yellow/red lentils, and moong dal for global bulk buyers.',
        origin: 'Madhya Pradesh & Maharashtra, India',
        packaging: '25 kg / 50 kg PP & Jute Sacks',
        freight: '20ft / 40ft Dry Sea Containers',
        certs: 'APEDA, FSSAI & Phytosanitary Certificate'
      },
      'jaggery-honey': {
        cat: 'Other Food Products',
        title: 'Organic Jaggery & Raw Honey',
        img: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?auto=format&fit=crop&w=700&q=80',
        desc: 'Chemical-free Kolhapur jaggery powder/blocks and pure multiflora honey in export jars and bulk drums.',
        origin: 'Kolhapur & Western Ghats, India',
        packaging: '500g / 1kg retail jars & 25 kg bulk packs',
        freight: 'Sea & Air Freight',
        certs: 'APEDA, FSSAI & ISO 22000:2018'
      },
      'dehydrated-onion': {
        cat: 'Other Food Products',
        title: 'Dehydrated Onion & Garlic',
        img: 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=700&q=80',
        desc: 'Export-grade dehydrated white/red onion flakes, powder, and minced garlic for global food processors.',
        origin: 'Mahuva, Gujarat & Maharashtra, India',
        packaging: '14 kg / 20 kg poly-lined cartons',
        freight: '20ft / 40ft Dry Sea Containers',
        certs: 'APEDA, FSSAI, ISO 22000 & Lab Tested'
      }
    };

    const params = new URLSearchParams(window.location.search);
    const id = params.get('product') || params.get('id') || 'pomegranates';
    const item = productsData[id] || productsData['pomegranates'];

    document.title = `${item.title} | Shree Mauli India`;
    document.getElementById('pdCat').textContent = item.cat;
    document.getElementById('pdBannerTitle').textContent = item.title;
    const breadCat = document.getElementById('pdBreadCat');
    const breadTitle = document.getElementById('pdBreadTitle');
    if (breadCat) breadCat.textContent = item.cat;
    if (breadTitle) breadTitle.textContent = item.title;
    pdTitleEl.textContent = item.title;
    const pdSubtitle = document.getElementById('pdSubtitle');
    if (pdSubtitle) pdSubtitle.textContent = `Premium Quality ${item.title} Exporter from India`;
    const pdSku = document.getElementById('pdSku');
    if (pdSku) pdSku.textContent = `SMI-${id.slice(0, 4).toUpperCase()}-01`;
    document.getElementById('pdDesc').textContent = `Shree Mauli India is a trusted exporter of ${item.title}, sourced directly from certified Indian farms. ${item.desc}`;
    const pdImg = document.getElementById('pdImg');
    pdImg.src = item.img;
    pdImg.alt = item.title;
    document.getElementById('pdOrigin').textContent = item.origin;
    const pdGrade = document.getElementById('pdGrade');
    const pdMoq = document.getElementById('pdMoq');
    if (pdGrade) pdGrade.textContent = item.grade || 'Export Grade A (Sorted & Graded)';
    if (pdMoq) pdMoq.textContent = item.moq || '500 kg (Air) / 1×20ft Container (Sea)';
    document.getElementById('pdPackaging').textContent = item.packaging;
    document.getElementById('pdFreight').textContent = item.freight;
    document.getElementById('pdCerts').textContent = item.certs;
  }
});
