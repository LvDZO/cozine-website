(function () {
  var root = document.body;

  try {
    if (localStorage.getItem('cozine-theme') === 'light') root.classList.add('light');
  } catch (e) {}

  var tog = document.getElementById('themeToggle');
  if (tog) {
    tog.addEventListener('click', function () {
      var light = !root.classList.contains('light');
      root.classList.toggle('light', light);
      try { localStorage.setItem('cozine-theme', light ? 'light' : 'dark'); } catch (e) {}
    });
  }

  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  var hero = document.querySelector('.hero');
  if (hero) requestAnimationFrame(function () { hero.classList.add('ready'); });

  // "What's new" badge: hover opens on desktop, click/Enter toggles pinned,
  // and focus opens it on touch and keyboard. Keep the sheet inside the viewport.
  var badge = document.querySelector('.badge');
  if (badge) {
    var sheet = badge.querySelector('.changelog');

    function placeSheet() {
      if (!sheet) return;
      var b = badge.getBoundingClientRect();
      var w = Math.min(268, Math.max(220, window.innerWidth - 24));
      var left = Math.min(Math.max(12, b.left), Math.max(12, window.innerWidth - w - 12));
      sheet.style.position = 'fixed';
      sheet.style.top = Math.round(b.bottom + 10) + 'px';
      sheet.style.left = Math.round(left) + 'px';
      sheet.style.right = 'auto';
      sheet.style.width = Math.round(w) + 'px';
      sheet.style.maxWidth = 'none';
    }

    function clearSheet() {
      if (!sheet) return;
      sheet.style.position = '';
      sheet.style.top = '';
      sheet.style.left = '';
      sheet.style.right = '';
      sheet.style.width = '';
      sheet.style.maxWidth = '';
    }

    function closePinned() {
      badge.classList.remove('pinned');
      if (badge.blur) badge.blur();
      clearSheet();
    }

    function togglePinned() {
      var pinned = badge.classList.toggle('pinned');
      if (pinned) placeSheet();
      else closePinned();
    }

    badge.addEventListener('click', function (e) {
      if (e.target.closest('.changelog')) return;
      togglePinned();
    });

    badge.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        togglePinned();
      } else if (e.key === 'Escape') {
        closePinned();
      }
    });

    badge.addEventListener('focus', placeSheet);
    badge.addEventListener('pointerdown', placeSheet);
    badge.addEventListener('blur', function () {
      if (!badge.classList.contains('pinned')) clearSheet();
    });

    window.addEventListener('resize', function () {
      if (badge.classList.contains('pinned') || badge.matches(':focus')) placeSheet();
    });

    window.addEventListener('scroll', function () {
      if (badge.classList.contains('pinned') || badge.matches(':focus')) placeSheet();
    }, { passive: true });

    document.addEventListener('pointerdown', function (e) {
      if (!badge.contains(e.target)) closePinned();
    });
  }
})();
