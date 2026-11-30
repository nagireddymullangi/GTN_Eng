// GTN Engineering (India) Limited — GTN update_2 Interactive Scripts

document.addEventListener('DOMContentLoaded', () => {
  // 1. Sticky Glass Header Scroll State & Back-to-Top
  const header = document.querySelector('.site-header');
  const backTop = document.getElementById('backToTop');
  window.addEventListener('scroll', () => {
    if (header) header.classList.toggle('scrolled', window.scrollY > 24);
    if (backTop) backTop.classList.toggle('visible', window.scrollY > 360);
  });

  if (backTop) {
    backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  // 2. Mobile Navigation Toggle
  const menuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');
  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // 3. Home Hero Carousel
  const slides = Array.from(document.querySelectorAll('.hero-slide'));
  const dots = Array.from(document.querySelectorAll('.hero-dot'));
  const heroTitles = document.querySelectorAll('[data-slide-content]');
  let currentSlide = 0;
  let timer = null;

  function showSlide(index) {
    if (!slides.length) return;
    currentSlide = (index + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
    dots.forEach((d, i) => d.classList.toggle('active', i === currentSlide));
    heroTitles.forEach((c, i) => {
      c.style.display = i === currentSlide ? 'block' : 'none';
    });
  }

  if (slides.length) {
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    if (prevBtn) prevBtn.addEventListener('click', () => { showSlide(currentSlide - 1); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { showSlide(currentSlide + 1); resetTimer(); });
    dots.forEach((dot, idx) => {
      dot.addEventListener('click', () => { showSlide(idx); resetTimer(); });
    });
    function resetTimer() {
      clearInterval(timer);
      timer = setInterval(() => showSlide(currentSlide + 1), 6000);
    }
    showSlide(0);
    resetTimer();
  }

  // 4. "What We Deliver" Interactive Tabs (Home & Products)
  const tabBtns = document.querySelectorAll('.deliver-tab');
  const tabPanels = document.querySelectorAll('.deliver-panel');
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach((b) => b.classList.toggle('active', b === btn));
      tabPanels.forEach((p) => p.classList.toggle('active', p.id === target));
    });
  });

  // 5. Gallery Filter & Lightbox Modal
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.classList.toggle('active', b === btn));
      galleryItems.forEach((item) => {
        const itemCat = item.getAttribute('data-category');
        item.style.display = cat === 'all' || itemCat === cat ? '' : 'none';
      });
    });
  });

  const lightbox = document.getElementById('galleryLightbox');
  if (lightbox) {
    const lbImg = document.getElementById('lightboxImg');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbCat = document.getElementById('lightboxCat');
    const lbClose = document.getElementById('lightboxClose');

    galleryItems.forEach((item) => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        const title = item.querySelector('h4')?.textContent || '';
        const cat = item.querySelector('span')?.textContent || '';
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        lbTitle.textContent = title;
        lbCat.textContent = cat;
        lightbox.classList.add('open');
      });
    });

    const closeLB = () => lightbox.classList.remove('open');
    if (lbClose) lbClose.addEventListener('click', closeLB);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLB();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeLB();
    });
  }

  // 6. Products Portfolio Table Live Filter
  const portfolioSearch = document.getElementById('portfolioSearch');
  const portfolioRows = document.querySelectorAll('#portfolioTable tbody tr');
  if (portfolioSearch && portfolioRows.length) {
    portfolioSearch.addEventListener('input', (e) => {
      const q = e.target.value.trim().toLowerCase();
      portfolioRows.forEach((row) => {
        row.style.display = row.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  }

  // 7. Contact Page: Geolocation Distance Calculator & Form Feedback
  const locateBtn = document.getElementById('findNearestUnit');
  const geoStatus = document.getElementById('geoStatus');
  if (locateBtn && geoStatus) {
    const haversineKm = (lat1, lon1, lat2, lon2) => {
      const toRad = (v) => (v * Math.PI) / 180;
      const R = 6371;
      const dLat = toRad(lat2 - lat1);
      const dLon = toRad(lon2 - lon1);
      const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
      return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    };

    locateBtn.addEventListener('click', () => {
      if (!navigator.geolocation) {
        geoStatus.textContent = 'Geolocation is not supported by this browser.';
        return;
      }
      geoStatus.textContent = 'Detecting your coordinates...';
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          const cards = document.querySelectorAll('[data-lat][data-lng]');
          let nearestName = '';
          let minKm = Infinity;
          cards.forEach((card) => {
            const lat = parseFloat(card.getAttribute('data-lat'));
            const lng = parseFloat(card.getAttribute('data-lng'));
            const dist = haversineKm(latitude, longitude, lat, lng);
            const distEl = card.querySelector('.geo-distance');
            if (distEl) distEl.textContent = `${dist.toFixed(1)} km from you`;
            if (dist < minKm) {
              minKm = dist;
              nearestName = card.getAttribute('data-unit') || 'GTN Facility';
            }
          });
          geoStatus.textContent = `Your location: ${latitude.toFixed(4)}° N, ${longitude.toFixed(4)}° E — Nearest facility: ${nearestName} (${minKm.toFixed(1)} km away).`;
        },
        () => {
          geoStatus.textContent = 'Location access was declined. You can still inspect GPS coordinates and interactive Google Maps below.';
        }
      );
    });
  }

  const contactForm = document.getElementById('gtnContactForm');
  const formFeedback = document.getElementById('formFeedback');
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = contactForm.querySelector('[name="name"]').value.trim();
      const email = contactForm.querySelector('[name="email"]').value.trim();
      formFeedback.style.display = 'block';
      formFeedback.textContent = `Thank you, ${name || 'Partner'}! Your inquiry from ${email} has been prepared for marketing@gtnindustries.com. Our team will respond shortly.`;
      contactForm.reset();
    });
  }
});
