/* Brynlee Ko — portfolio interactions
   - theme switcher (remembers the visitor's choice)
   - turns on scroll-driven effects
   - letter wave on load, Access Pass tilt
   - image/video slots: drop files into assets/images/ and they appear */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme switcher ---------- */
  var THEMES = ['cherry-soda', 'night-garden', 'persimmon-studio', 'sakura-cafe'];
  var buttons = document.querySelectorAll('[data-theme-pick]');
  var metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(slug, save) {
    if (THEMES.indexOf(slug) === -1) slug = THEMES[0];
    root.setAttribute('data-theme', slug);
    buttons.forEach(function (b) {
      var on = b.getAttribute('data-theme-pick') === slug;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.firstElementChild.style.boxShadow = on ? '0 0 0 2px var(--deep)' : 'none';
    });
    if (metaTheme) metaTheme.setAttribute('content', getComputedStyle(root).getPropertyValue('--deep').trim());
    if (save) {
      try { localStorage.setItem('bk-theme', slug); } catch (e) { /* private mode */ }
    }
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { applyTheme(b.getAttribute('data-theme-pick'), true); });
  });
  applyTheme(root.getAttribute('data-theme'), false);

  /* ---------- Scroll-driven effects ---------- */
  var page = document.querySelector('.page');
  if (page && !reduceMotion) page.classList.add('fx');

  /* ---------- Letter wave when the page loads ---------- */
  if (!reduceMotion && Element.prototype.animate) {
    document.querySelectorAll('h1 .ltr').forEach(function (el, i) {
      el.animate(
        [{ scale: '1' }, { scale: '1.22' }, { scale: '0.94' }, { scale: '1' }],
        { duration: 620, delay: 250 + i * 70, easing: 'cubic-bezier(.3,1.6,.5,1)' }
      );
    });
  }

  /* ---------- Access Pass leans toward the pointer ---------- */
  var hero = document.getElementById('top');
  var badge = document.querySelector('.sway');
  var finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  if (hero && badge && finePointer && !reduceMotion) {
    hero.addEventListener('pointermove', function (e) {
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      badge.style.setProperty('--tilt-y', (x * 16).toFixed(2) + 'deg');
      badge.style.setProperty('--tilt-x', (-y * 10).toFixed(2) + 'deg');
    });
    hero.addEventListener('pointerleave', function () {
      badge.style.setProperty('--tilt-y', '0deg');
      badge.style.setProperty('--tilt-x', '0deg');
    });
  }

  /* ---------- Image / video slots ----------
     Each placeholder has data-slot="name". Put assets/images/name.mp4 (or .webm, .gif, .webp,
     .png, .jpg, .jpeg) in the repo and it fills the placeholder automatically. Videos play muted
     on a loop while on screen; with reduced motion they don't autoplay and show controls. */
  var VIDEO_EXTENSIONS = ['mp4', 'webm'];
  var IMAGE_EXTENSIONS = ['gif', 'webp', 'png', 'jpg', 'jpeg'];
  var videoObserver = 'IntersectionObserver' in window && !reduceMotion
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { var p = e.target.play(); if (p && p.catch) p.catch(function () { e.target.controls = true; }); }
          else e.target.pause();
        });
      }, { threshold: 0.25 })
    : null;

  function tryImages(slot, name, exts) {
    exts = exts || IMAGE_EXTENSIONS;
    var i = 0;
    (function tryNext() {
      if (i >= exts.length) return;
      var img = new Image();
      img.alt = slot.getAttribute('data-alt') || '';
      img.decoding = 'async';
      img.onload = function () {
        slot.appendChild(img);
        slot.classList.add('has-img');
      };
      img.onerror = function () { i += 1; tryNext(); };
      img.src = 'assets/images/' + name + '.' + exts[i];
    })();
  }

  function tryVideos(slot, name, exts) {
    exts = exts || VIDEO_EXTENSIONS;
    var i = 0;
    (function tryNext() {
      if (i >= exts.length) { if (exts === VIDEO_EXTENSIONS) tryImages(slot, name); return; }
      var v = document.createElement('video');
      // iOS Safari only autoplays when muted/playsinline are real attributes, not just properties
      v.muted = true;
      v.defaultMuted = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.loop = true;
      v.playsInline = true;
      v.preload = 'metadata';
      v.setAttribute('aria-label', slot.getAttribute('data-alt') || '');
      if (reduceMotion) v.controls = true;
      v.onloadedmetadata = function () {
        v.onerror = null;
        if (slot.getAttribute('data-frame') === 'phone') {
          // Phone-app recordings sit inside a drawn phone, centred in the slot
          var phone = document.createElement('div');
          phone.className = 'phone';
          v.style.aspectRatio = v.videoWidth + ' / ' + v.videoHeight;
          phone.appendChild(v);
          slot.appendChild(phone);
          slot.classList.add('has-phone');
        } else {
          // data-fit="cover" keeps the slot's own size and crops the video to fill it;
          // otherwise the slot takes the video's shape so nothing is cut off.
          if (slot.getAttribute('data-fit') !== 'cover') {
            slot.style.aspectRatio = v.videoWidth + ' / ' + v.videoHeight;
          }
          slot.appendChild(v);
        }
        slot.classList.add('has-img', 'has-video');
        v.currentTime = 0.01; // paint the first frame right away, even before (or without) playback
        if (videoObserver) videoObserver.observe(v);
      };
      v.onerror = function () { i += 1; tryNext(); };
      v.src = 'assets/images/' + name + '.' + exts[i];
    })();
  }

  // data-src="name.ext" names the exact file, so it loads straight away with no guessing.
  // Slots without it fall back to trying each extension in turn.
  document.querySelectorAll('.slot[data-slot]').forEach(function (slot) {
    var name = slot.getAttribute('data-slot');
    var src = slot.getAttribute('data-src');
    var ext = src ? src.split('.').pop().toLowerCase() : '';
    if (src) name = src.slice(0, -(ext.length + 1)); // the file may be named differently from the slot
    if (src && VIDEO_EXTENSIONS.indexOf(ext) !== -1) tryVideos(slot, name, [ext]);
    else if (src && IMAGE_EXTENSIONS.indexOf(ext) !== -1) tryImages(slot, name, [ext]);
    else tryVideos(slot, name);
  });

  /* ---------- Before / After toggle ----------
     Buttons in .compare[data-compare="slot-name"] swap that slot's video file. */
  document.querySelectorAll('.compare[data-compare]').forEach(function (group) {
    var slot = document.querySelector('.slot[data-slot="' + group.getAttribute('data-compare') + '"]');
    var buttons = group.querySelectorAll('button[data-video]');
    if (!slot) return;
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var v = slot.querySelector('video');
        if (!v || btn.getAttribute('aria-pressed') === 'true') return;
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        v.src = 'assets/images/' + btn.getAttribute('data-video');
        v.setAttribute('aria-label', btn.getAttribute('data-label') || '');
        if (!reduceMotion) { var p = v.play(); if (p && p.catch) p.catch(function () { v.controls = true; }); }
        else v.addEventListener('loadedmetadata', function () { v.currentTime = 0.01; }, { once: true });
      });
    });
  });

  /* ---------- "Show more projects" ----------
     Cards marked data-more stay visible without JavaScript; with it, they start hidden
     and the button below the grid toggles them. */
  var grid = document.getElementById('project-grid');
  var moreBtn = document.querySelector('.more-btn');
  if (grid && moreBtn) {
    var extra = grid.querySelectorAll('[data-more]');
    var moreLabel = moreBtn.querySelector('.more-label');
    var setOpen = function (open) {
      extra.forEach(function (card) { card.hidden = !open; });
      moreBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      moreBtn.classList.toggle('open', open);
      moreLabel.textContent = open ? 'Show fewer projects' : 'Show more projects (' + extra.length + ')';
    };
    if (extra.length) {
      setOpen(false);
      moreBtn.parentNode.hidden = false;
      moreBtn.addEventListener('click', function () {
        var open = moreBtn.getAttribute('aria-expanded') !== 'true';
        // Collapsing removes cards above the button, so the page would jump. Keep the
        // button pinned at the same spot on screen with one instant scroll instead.
        var before = moreBtn.getBoundingClientRect().top;
        setOpen(open);
        if (!open) {
          var shift = moreBtn.getBoundingClientRect().top - before;
          if (shift) window.scrollTo({ top: window.scrollY + shift, behavior: 'instant' });
        }
      });
    }
  }
})();
