(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- 导航 ---------- */
  var nav = document.querySelector('.nav');
  var toggle = document.querySelector('.nav-toggle');
  var header = document.querySelector('.site-header');

  if (nav && toggle) {
    var setNav = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    };

    toggle.addEventListener('click', function () {
      setNav(!nav.classList.contains('is-open'));
    });

    nav.querySelectorAll('.nav-links a').forEach(function (link) {
      link.addEventListener('click', function () {
        setNav(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') setNav(false);
    });

    document.addEventListener('click', function (event) {
      if (!nav.contains(event.target)) setNav(false);
    });
  }

  if (header) {
    var onScrollHeader = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScrollHeader();
    window.addEventListener('scroll', onScrollHeader, { passive: true });
  }

  /* ---------- 滚动渐显 ---------- */
  var revealItems = Array.prototype.slice.call(document.querySelectorAll('.reveal'));

  if (revealItems.length) {
    if (reduceMotion) {
      revealItems.forEach(function (el) {
        el.classList.add('is-visible');
      });
    } else {
      revealItems.forEach(function (el, index) {
        el.style.transitionDelay = Math.min(index % 6, 5) * 60 + 'ms';
      });

      var revealVisible = function () {
        var viewport = window.innerHeight || document.documentElement.clientHeight;

        revealItems = revealItems.filter(function (el) {
          var rect = el.getBoundingClientRect();
          if (rect.top < viewport - 40 && rect.bottom > 0) {
            el.classList.add('is-visible');
            return false;
          }
          return true;
        });
      };

      var ticking = false;
      var requestReveal = function () {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(function () {
          revealVisible();
          ticking = false;
        });
      };

      revealVisible();
      window.addEventListener('scroll', requestReveal, { passive: true });
      window.addEventListener('resize', requestReveal);
      window.addEventListener('load', revealVisible);
    }
  }

  /* ---------- 工具箱筛选 ---------- */
  var filterBar = document.querySelector('[data-filters]');

  if (filterBar) {
    var buttons = filterBar.querySelectorAll('.filter-btn');
    var cards = document.querySelectorAll('.tool-card[data-category]');
    var counter = document.querySelector('[data-count]');
    var emptyTip = document.querySelector('[data-empty]');

    var applyFilter = function (filter) {
      var shown = 0;

      cards.forEach(function (card) {
        var match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) shown += 1;
      });

      if (counter) counter.textContent = shown;
      if (emptyTip) emptyTip.hidden = shown !== 0;
    };

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        buttons.forEach(function (other) {
          other.classList.remove('is-active');
          other.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active');
        btn.setAttribute('aria-pressed', 'true');
        applyFilter(btn.getAttribute('data-filter'));
      });
    });

    applyFilter('all');
  }

  /* ---------- 回到顶部 ---------- */
  var toTop = document.querySelector('.to-top');

  if (toTop) {
    var onScrollTop = function () {
      toTop.classList.toggle('is-visible', window.scrollY > 420);
    };
    onScrollTop();
    window.addEventListener('scroll', onScrollTop, { passive: true });

    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }
})();
