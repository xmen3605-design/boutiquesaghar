(function () {
  'use strict';

  var cfg = window.bsThemeData || {};

  // Mobile Drawer
  var drawer = document.getElementById('bs-mobile-drawer');
  var openBtn = document.getElementById('bs-mobile-menu-open');
  var closeBtn = document.getElementById('bs-mobile-menu-close');
  if (drawer && openBtn) {
    openBtn.addEventListener('click', function () { drawer.hidden = false; });
  }
  if (drawer && closeBtn) {
    closeBtn.addEventListener('click', function () { drawer.hidden = true; });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) drawer.hidden = true;
    });
  }

  // Light / Dark Theme Toggle
  var themeToggle = document.getElementById('bs-theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      try {
        localStorage.setItem('bs-saghar-theme', next);
      } catch (e) {}
    });
  }

  // Contact Modal
  var contactBtn = document.getElementById('bs-contact-open');
  var contactModal = document.getElementById('bs-contact-modal');
  if (contactBtn && contactModal) {
    contactBtn.addEventListener('click', function () { contactModal.hidden = false; });
    contactModal.addEventListener('click', function (e) {
      if (e.target === contactModal) contactModal.hidden = true;
    });
  }

  // Live AJAX Product Search
  var searchInput = document.getElementById('bs-live-search-input');
  var searchResults = document.getElementById('bs-live-search-results');
  var timer = null;
  if (searchInput && searchResults && cfg.ajaxUrl) {
    searchInput.addEventListener('input', function () {
      var q = searchInput.value.trim();
      clearTimeout(timer);
      if (q.length < 2) {
        searchResults.hidden = true;
        searchResults.innerHTML = '';
        return;
      }
      timer = setTimeout(function () {
        var url = cfg.ajaxUrl + '?action=bs_live_search&nonce=' + encodeURIComponent(cfg.nonce || '') + '&q=' + encodeURIComponent(q);
        fetch(url)
          .then(function (r) { return r.json(); })
          .then(function (res) {
            if (!res || !res.success || !res.data.length) {
              searchResults.innerHTML = '<p class="bs-muted" style="padding:8px;">' + (cfg.searchEmpty || 'نتیجه‌ای یافت نشد.') + '</p>';
              searchResults.hidden = false;
              return;
            }
            var html = res.data.map(function (item) {
              var img = item.thumb ? '<img src="' + item.thumb + '" alt="" />' : '';
              return '<a class="bs-search-hit" href="' + item.url + '">' + img + '<div><strong>' + item.title + '</strong><div class="bs-muted">' + (item.price || '') + '</div></div></a>';
            }).join('');
            searchResults.innerHTML = html;
            searchResults.hidden = false;
          })
          .catch(function () {
            searchResults.hidden = true;
          });
      }, 280);
    });
    document.addEventListener('click', function (e) {
      if (!searchInput.contains(e.target) && !searchResults.contains(e.target)) {
        searchResults.hidden = true;
      }
    });
  }

  // Countdown Timers
  var countdowns = document.querySelectorAll('[data-bs-countdown]');
  if (countdowns.length) {
    function tick() {
      var now = new Date();
      var end = new Date();
      end.setHours(24, 0, 0, 0);
      var diff = Math.max(0, Math.floor((end - now) / 1000));
      var h = String(Math.floor(diff / 3600)).padStart(2, '0');
      var m = String(Math.floor((diff % 3600) / 60)).padStart(2, '0');
      var s = String(diff % 60).padStart(2, '0');
      countdowns.forEach(function (el) {
        var uh = el.querySelector('[data-unit="h"]');
        var um = el.querySelector('[data-unit="m"]');
        var us = el.querySelector('[data-unit="s"]');
        if (uh) uh.textContent = h;
        if (um) um.textContent = m;
        if (us) us.textContent = s;
      });
    }
    tick();
    setInterval(tick, 1000);
  }

  // Restock Alert ("به من اطلاع بده") Modal
  var notifyModal = document.getElementById('bs-notify-modal');
  var notifyForm = document.getElementById('bs-notify-form');
  var notifyPid = document.getElementById('bs-notify-product-id');
  var notifyName = document.getElementById('bs-notify-product-name');
  var notifyFeedback = document.getElementById('bs-notify-feedback');

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('.bs-notify-trigger');
    if (btn && notifyModal) {
      notifyPid.value = btn.getAttribute('data-product-id') || '';
      notifyName.textContent = btn.getAttribute('data-product-name') || '';
      notifyFeedback.hidden = true;
      notifyModal.hidden = false;
    }
  });

  if (notifyForm && cfg.ajaxUrl) {
    notifyForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var body = new URLSearchParams();
      body.append('action', 'bs_restock_alert');
      body.append('nonce', cfg.nonce || '');
      body.append('product_id', notifyPid.value);
      body.append('email', document.getElementById('bs-notify-email').value);

      fetch(cfg.ajaxUrl, { method: 'POST', body: body })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          notifyFeedback.textContent = (res && res.data && res.data.message) ? res.data.message : (cfg.notifyThanks || 'ثبت شد.');
          notifyFeedback.style.color = (res && res.success) ? '#047857' : '#be123c';
          notifyFeedback.hidden = false;
          if (res && res.success) notifyForm.reset();
        })
        .catch(function () {
          notifyFeedback.textContent = cfg.notifyError || 'خطا در ثبت اطلاعات.';
          notifyFeedback.style.color = '#be123c';
          notifyFeedback.hidden = false;
        });
    });
  }

  // Smooth 3D Tilt & Deep Maroon / Neon Yellow Glow on Product Cards
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) {
    var activeCard = null;
    var rafId = 0;
    var pendingEvent = null;
    var maxTilt = 6.5;

    function resetCard(card) {
      if (!card) return;
      delete card.dataset.tilting;
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      card.style.setProperty('--glow-x', '50%');
      card.style.setProperty('--glow-y', '12%');
    }

    function applyTilt() {
      rafId = 0;
      var e = pendingEvent;
      if (!e) return;
      var card = e.target && e.target.closest ? e.target.closest('.bs-product-card') : null;
      if (activeCard && activeCard !== card) {
        resetCard(activeCard);
        activeCard = null;
      }
      if (!card) return;
      var rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      var ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      card.dataset.tilting = 'true';
      card.style.setProperty('--tilt-x', (-ny * maxTilt).toFixed(2) + 'deg');
      card.style.setProperty('--tilt-y', (nx * maxTilt).toFixed(2) + 'deg');
      card.style.setProperty('--glow-x', (((nx + 1) / 2) * 100).toFixed(1) + '%');
      card.style.setProperty('--glow-y', (((ny + 1) / 2) * 100).toFixed(1) + '%');
      activeCard = card;
    }

    document.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      pendingEvent = e;
      if (!rafId) rafId = window.requestAnimationFrame(applyTilt);
    }, { passive: true });

    document.addEventListener('pointerout', function (e) {
      if (activeCard && (!e.relatedTarget || !activeCard.contains(e.relatedTarget))) {
        resetCard(activeCard);
        activeCard = null;
      }
    }, { passive: true });

    document.addEventListener('pointerleave', function () {
      resetCard(activeCard);
      activeCard = null;
    }, { passive: true });
  }
})();
