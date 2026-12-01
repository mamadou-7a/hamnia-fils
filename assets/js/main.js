/**
 * HAMNIA & FILS SARLU — Interactive UX Script
 * - Scroll-spy active navigation & smooth scroll reveal animations
 * - Product category filtering
 * - Photo gallery lightbox
 * - Direct WhatsApp inquiry handler
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Day / Night Theme Switcher (Default: Day Mode)
  const themeToggle = document.getElementById('themeToggle');
  // Ensure Day mode is default on load
  document.documentElement.setAttribute('data-theme', 'light');

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
    });
  }

  // 2. Mobile Navigation Toggle
  const mobileToggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  const navItems = document.querySelectorAll('.nav-link');

  if (mobileToggle && navLinks) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    navItems.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }

  // 3. Sticky Navbar, Back-to-Top Arrow & Active Section Scroll-Spy
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const sections = document.querySelectorAll('section[id]');

  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    if (backToTop) {
      if (window.scrollY > 380) {
        backToTop.classList.add('visible');
      } else {
        backToTop.classList.remove('visible');
      }
    }

    const scrollPos = window.scrollY + 140;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navItems.forEach((item) => {
          item.classList.toggle('active', item.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 4. Rich Section Animations, Staggered Grids & Animated Number Counters
  const aboutImages = document.querySelector('.about-images');
  const aboutContent = document.querySelector('.about-content');
  const contactFormEl = document.querySelector('.contact-form-modern');
  const mapCardEl = document.querySelector('.map-card');

  if (aboutImages) aboutImages.classList.add('reveal-left');
  if (aboutContent) aboutContent.classList.add('reveal-right');
  if (contactFormEl) contactFormEl.classList.add('reveal-left');
  if (mapCardEl) mapCardEl.classList.add('reveal-right');

  // Apply staggered cascade delays to multi-card groups
  const staggerGroups = [
    '.brands-list .brand-chip',
    '.timeline-cards .timeline-item',
    '.pillars-grid .pillar-card',
    '.brand-mini-cards .mini-card',
    '.gallery-grid .gallery-item',
    '.contact-strip .strip-item'
  ];

  staggerGroups.forEach((selector) => {
    const items = document.querySelectorAll(selector);
    items.forEach((item, index) => {
      item.classList.add('stagger-item');
      item.style.setProperty('--stagger-delay', `${index * 90}ms`);
    });
  });

  const animatedNodes = document.querySelectorAll(
    '.reveal, .reveal-left, .reveal-right, .reveal-zoom, .stagger-item'
  );

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          } else {
            // Re-trigger animations smoothly when scrolling back through sections
            entry.target.classList.remove('visible');
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    animatedNodes.forEach((el) => observer.observe(el));
  } else {
    animatedNodes.forEach((el) => el.classList.add('visible'));
  }

  // 4b. Animated Number Counters (30+, 5, 100%)
  const statCounters = document.querySelectorAll('.stat-num[data-target]');
  const heroStatsBox = document.querySelector('.hero-stats');

  const animateCounter = (el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(target)) return;

    if (el._rafId) cancelAnimationFrame(el._rafId);

    const duration = target <= 10 ? 900 : 1500;
    const startTime = performance.now();

    const update = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth ease-out cubic curve
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(eased * target);
      el.textContent = `${current}${suffix}`;

      if (progress < 1) {
        el._rafId = requestAnimationFrame(update);
      } else {
        el.textContent = `${target}${suffix}`;
        el._rafId = null;
      }
    };

    el.textContent = `0${suffix}`;
    el._rafId = requestAnimationFrame(update);
  };

  if (statCounters.length > 0) {
    if ('IntersectionObserver' in window && heroStatsBox) {
      const statsObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              statCounters.forEach((counter) => animateCounter(counter));
            }
          });
        },
        { threshold: 0.25 }
      );
      statsObserver.observe(heroStatsBox);
    } else {
      statCounters.forEach((counter) => animateCounter(counter));
    }
  }

  // 4. Interactive Brand Showroom Spotlight
  const brandData = {
    paps: {
      watermark: "PAP'S",
      image: 'assets/images/product-paps.jpg',
      badge: 'Gamme Vedette • Plusieurs Saveurs',
      cat: 'BOISSONS & JUS DE FRUITS',
      title: "Jus Naturels Pap's",
      desc: "Des jus de fruits rafraîchissants et riches en goût naturel, déclinés en plusieurs saveurs fruitées pour accompagner chaque moment de convivialité en famille partout au Mali.",
      highlights: [
        { val: 'Multi-Saveurs', lbl: 'Arômes fruités & intenses' },
        { val: 'Qualité Pure', lbl: 'Traçabilité certifiée' },
        { val: 'Gros & Demi-gros', lbl: 'Packs & palettes' }
      ]
    },
    nutrilac: {
      watermark: 'NUTRILAC',
      image: 'assets/images/product-nutrilac.png',
      badge: 'Nutrition Infantile & Familiale • Blé 400g',
      cat: 'CÉRÉALES & NUTRITION LACTÉE',
      title: 'Céréales Lactées Nutrilac',
      desc: "Farine lactée et céréales nutritives à base de blé et de lait, enrichies en vitamines et minéraux essentiels pour accompagner la croissance et l'équilibre alimentaire au quotidien.",
      highlights: [
        { val: 'Blé & Lait', lbl: 'Recette onctueuse & complète' },
        { val: 'Vitamines +', lbl: 'Fer, Calcium & Énergie' },
        { val: 'Format 400g', lbl: 'Conditionnement hermétique' }
      ]
    },
    mulik: {
      watermark: 'MULIK',
      image: 'assets/images/product-mulik.webp',
      badge: 'Boisson Lactée Gourmande • Multi-Parfums',
      cat: 'BOISSONS LACTÉES & MILKSHAKES',
      title: 'Mulik MilkShake',
      desc: 'Délicieux milkshakes onctueux déclinés en plusieurs parfums gourmands (fraise, vanille, chocolat, banane), alliant la douceur du lait à des arômes naturels irrésistibles.',
      highlights: [
        { val: '4+ Saveurs', lbl: 'Fraise, Vanille, Chocolat...' },
        { val: 'Texture Riche', lbl: 'Douceur lactée prête à boire' },
        { val: 'Forte Rotation', lbl: 'Plébiscité en boutique' }
      ]
    },
    doubleseven: {
      watermark: '77 ENERGY',
      image: 'assets/images/product-double-seven.jpg',
      badge: 'Haute Performance • Boisson Énergisante',
      cat: 'BOISSONS ÉNERGISANTES',
      title: 'Double Seven (77) Energy Drink',
      desc: "Boisson énergisante premium formulée pour stimuler la vigilance, combattre la fatigue et accompagner les journées intenses avec un goût vif et rafraîchissant.",
      highlights: [
        { val: 'Boost Vitalité', lbl: 'Concentration & endurance' },
        { val: 'Canette Alu', lbl: 'Fraîcheur longue durée' },
        { val: 'Pack de 24', lbl: 'Distribution nationale' }
      ]
    },
    promess: {
      watermark: 'PROMESS',
      image: 'assets/images/product-promess.webp',
      badge: 'Qualité Laitière Supérieure • Entier & Écrémé',
      cat: 'PRODUITS LAITIERS UHT',
      title: 'Promess — Lait Entier & Écrémé',
      desc: 'Lait UHT de haute qualité (disponible en lait entier et lait écrémé), naturellement riche en calcium et en protéines, issu de filières laitières internationales rigoureusement sélectionnées.',
      highlights: [
        { val: '100% Lait UHT', lbl: 'Entier ou Écrémé 1 Litre' },
        { val: 'Calcium & Protéines', lbl: 'Vitalité quotidienne' },
        { val: 'Conservation Longue', lbl: 'Idéal climat & stockage' }
      ]
    }
  };

  const stage = document.getElementById('spotlightStage');
  const spotWatermark = document.getElementById('spotWatermark');
  const spotImage = document.getElementById('spotImage');
  const spotBadge = document.getElementById('spotBadge');
  const spotCat = document.getElementById('spotCat');
  const spotTitle = document.getElementById('spotTitle');
  const spotDesc = document.getElementById('spotDesc');
  const spotHighlights = document.getElementById('spotHighlights');
  const dockButtons = document.querySelectorAll('.dock-btn');
  const miniCards = document.querySelectorAll('.mini-card');

  const selectBrand = (key) => {
    const item = brandData[key];
    if (!item || !stage) return;

    dockButtons.forEach((b) => b.classList.toggle('active', b.getAttribute('data-brand') === key));
    miniCards.forEach((c) => c.classList.toggle('active', c.getAttribute('data-brand') === key));

    stage.classList.remove('stage-animating');
    // Force reflow to trigger keyframe transition smoothly on every brand switch
    void stage.offsetWidth;
    stage.classList.add('stage-animating');

    stage.setAttribute('data-theme', key);
    spotWatermark.textContent = item.watermark;
    spotImage.src = item.image;
    spotImage.alt = item.title;
    spotBadge.textContent = item.badge;
    spotCat.textContent = item.cat;
    spotTitle.textContent = item.title;
    spotDesc.textContent = item.desc;

    spotHighlights.innerHTML = item.highlights
      .map(
        (h) => `
        <div class="hl-box">
          <span class="hl-val">${h.val}</span>
          <span class="hl-lbl">${h.lbl}</span>
        </div>
      `
      )
      .join('');
  };

  dockButtons.forEach((btn) => {
    btn.addEventListener('click', () => selectBrand(btn.getAttribute('data-brand')));
  });

  miniCards.forEach((card) => {
    card.addEventListener('click', () => selectBrand(card.getAttribute('data-brand')));
  });

  // 5. Gallery Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxClose = document.getElementById('lightboxClose');
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      const imgEl = item.querySelector('img');
      if (imgEl && lightbox && lightboxImg) {
        lightboxImg.src = imgEl.src;
        lightbox.classList.add('open');
        lightbox.setAttribute('aria-hidden', 'false');
      }
    });
  });

  const closeLightbox = () => {
    if (lightbox) {
      lightbox.classList.remove('open');
      lightbox.setAttribute('aria-hidden', 'true');
    }
  };

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // 6. Interactive Scrollable Map with GPS-Locked Logo Marker (12.672462402380651, -7.910042205647576)
  const mapEl = document.getElementById('hamniaMap');
  if (mapEl && typeof L !== 'undefined') {
    const lat = 12.672462402380651;
    const lng = -7.910042205647576;

    const map = L.map('hamniaMap', {
      center: [lat, lng],
      zoom: 16,
      scrollWheelZoom: true,
      dragging: true
    });

    // Fast Google Maps Street & Satellite Hybrid tile layers
    const streetLayer = L.tileLayer('https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}&hl=fr', {
      maxZoom: 20,
      attribution: '&copy; Google Maps'
    });

    const satelliteHybridLayer = L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}&hl=fr', {
      maxZoom: 20,
      attribution: '&copy; Google Maps Satellite'
    });

    // Default layer: Plan (Street)
    streetLayer.addTo(map);

    // Plan / Satellite Toggle Buttons
    const modeButtons = document.querySelectorAll('.map-mode-btn');
    modeButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        modeButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');

        const mode = btn.getAttribute('data-mode');
        if (mode === 'hybrid') {
          if (map.hasLayer(streetLayer)) map.removeLayer(streetLayer);
          satelliteHybridLayer.addTo(map);
        } else {
          if (map.hasLayer(satelliteHybridLayer)) map.removeLayer(satelliteHybridLayer);
          streetLayer.addTo(map);
        }
      });
    });

    const logoPin = L.divIcon({
      className: 'hamnia-gps-icon',
      html: `
        <div class="map-pin-anchor">
          <div class="marker-bubble">
            <img src="assets/images/logo-hamnia.jpg" alt="HAMNIA & FILS" />
            <div class="marker-text">
              <strong>HAMNIA &amp; FILS</strong>
              <span>Titibougou, Bamako</span>
            </div>
          </div>
          <div class="marker-arrow"></div>
          <div class="marker-dot"></div>
        </div>
      `,
      iconSize: [0, 0],
      iconAnchor: [0, 0]
    });

    const marker = L.marker([lat, lng], { icon: logoPin }).addTo(map);
    marker.on('click', () => {
      window.open(
        `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
        '_blank',
        'noopener'
      );
    });

    setTimeout(() => {
      map.invalidateSize();
    }, 250);
  }

  // 7. Contact Form Submission (Direct WhatsApp Inquiry)
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const phone = document.getElementById('phone').value.trim();
      const product = document.getElementById('product').value;
      const message = document.getElementById('message').value.trim();

      const text = `Bonjour HAMNIA & FILS,\n\n*Nom / Société :* ${name}\n*Téléphone :* ${phone}\n*Gamme :* ${product}\n*Message :* ${message}`;
      const whatsappUrl = `https://api.whatsapp.com/send?phone=22393676851&text=${encodeURIComponent(text)}`;
      window.open(whatsappUrl, '_blank', 'noopener');
    });
  }
});
