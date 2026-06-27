/* ========================================================
   875・cafe — script.js
   ======================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ---------- スクロール時ヘッダースタイル変更 ----------
  const header = document.getElementById('site-header');

  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ---------- ハンバーガーメニュー ----------
  const hamburger = document.getElementById('hamburger');
  const mainNav   = document.getElementById('main-nav');

  hamburger.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    hamburger.classList.toggle('active', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  // ナビリンクをクリックしたらメニューを閉じる
  mainNav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  // ---------- スクロールアニメーション (Intersection Observer) ----------
  const fadeEls = document.querySelectorAll(
    '.about-grid, .lunch-feature, .bento-card, .cafe-feature-card, .cafe-card, .oeuvre-card, .reservation-block, .reservation-rules, .access-grid'
  );

  const ioOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -40px 0px',
  };

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, ioOptions);

  fadeEls.forEach(el => {
    el.classList.add('fade-init');
    io.observe(el);
  });

  // ---------- アクティブナビゲーション ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const ioNav = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.remove('active'));
        const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
        if (active) active.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(sec => ioNav.observe(sec));

  // ---------- スライドショー（Lunch & Bento） ----------
  const initSlider = (sliderSelector, slideSelector, intervalTime) => {
    const sliders = document.querySelectorAll(sliderSelector);
    sliders.forEach(slider => {
      const slides = slider.querySelectorAll(slideSelector);
      if (slides.length <= 1) return;
      let currentIndex = 0;
      setInterval(() => {
        slides[currentIndex].classList.remove('active');
        currentIndex = (currentIndex + 1) % slides.length;
        slides[currentIndex].classList.add('active');
      }, intervalTime);
    });
  };

  // Heroスライドショー (5秒間隔)
  initSlider('.hero-slider', '.hero-slide', 5000);
  // Lunchスライドショー (5秒間隔)
  initSlider('.lunch-slider', '.lunch-slide', 5000);
  // Bentoスライドショー (5秒間隔)
  initSlider('.bento-slider', '.bento-slide', 5000);

});
