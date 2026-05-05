(function () {
  'use strict';

  var IMG_DIR = 'assets/images/';

  var container = document.getElementById('gallery-masonry');
  if (!container) return;

  var items = window.GALLERY_DATA;
  if (!items || !items.length) {
    container.innerHTML = '<p style="padding:2rem;color:var(--ember)">Gallery data not found.</p>';
    return;
  }

  /* ---- render ---- */

  function createTile(item, index) {
    var figure = document.createElement('figure');
    figure.className = 'tile';
    figure.setAttribute('data-index', index);

    if (item.image) {
      var img = document.createElement('img');
      img.src = IMG_DIR + item.image;
      img.alt = item.alt || '';
      img.loading = 'eager';
      img.onerror = function () {
        this.onerror = null;
        this.outerHTML = placeholderDiv(item.alt);
      };
      figure.appendChild(img);
    } else {
      figure.appendChild(placeholderDiv(item.alt));
    }

    var figcaption = document.createElement('figcaption');
    figcaption.className = 'caption';
    var label = document.createElement('span');
    label.className = 'label';
    label.textContent = item.label || item.alt;
    var desc = document.createElement('span');
    desc.className = 'desc';
    desc.textContent = item.description || '';
    figcaption.appendChild(label);
    figcaption.appendChild(desc);
    figure.appendChild(figcaption);

    figure.addEventListener('click', function () { openLightbox(index); });

    return figure;
  }

  function placeholderDiv(text) {
    var div = document.createElement('div');
    div.className = 'ph';
    div.textContent = '\u2022 ' + text;
    return div;
  }

  function renderGallery(items) {
    var frag = document.createDocumentFragment();
    items.forEach(function (item, i) {
      frag.appendChild(createTile(item, i));
    });
    container.appendChild(frag);
  }

  renderGallery(items);

  /* ---- lightbox ---- */

  var lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.setAttribute('aria-hidden', 'true');
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-label', 'Image viewer');
  lb.innerHTML =
    '<div class="lb-backdrop"></div>' +
    '<div class="lb-panel">' +
      '<button class="lb-close" aria-label="Close">&times;</button>' +
      '<button class="lb-prev" aria-label="Previous">\u2190</button>' +
      '<button class="lb-next" aria-label="Next">\u2192</button>' +
      '<div class="lb-image-wrap">' +
        '<img class="lb-img" src="" alt="" />' +
        '<div class="ph" style="display:none"></div>' +
      '</div>' +
      '<div class="lb-caption"></div>' +
    '</div>';

  document.body.appendChild(lb);

  var lbActive = false;
  var lbIndex = 0;
  var lbItems = [];

  var lbBackdrop = lb.querySelector('.lb-backdrop');
  var lbPanel = lb.querySelector('.lb-panel');
  var lbImg = lb.querySelector('.lb-img');
  var lbPh = lb.querySelector('.lb-image-wrap .ph');
  var lbCaption = lb.querySelector('.lb-caption');
  var lbClose = lb.querySelector('.lb-close');
  var lbPrev = lb.querySelector('.lb-prev');
  var lbNext = lb.querySelector('.lb-next');

  function openLightbox(index) {
    lbIndex = index;
    lbItems = container.querySelectorAll('.tile');
    lb.setAttribute('aria-hidden', 'false');
    lbActive = true;
    document.body.style.overflow = 'hidden';
    updateLightbox();
    requestAnimationFrame(function () { lb.classList.add('open'); });
  }

  function closeLightbox() {
    lbActive = false;
    lb.classList.remove('open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function updateLightbox() {
    var figure = lbItems[lbIndex];
    if (!figure) return;
    var tileImg = figure.querySelector('img');
    var tilePh = figure.querySelector('.ph');
    var labelEl = figure.querySelector('.label');
    var descEl = figure.querySelector('.desc');

    if (tileImg) {
      lbImg.src = tileImg.src;
      lbImg.alt = tileImg.alt;
      lbImg.style.display = 'block';
      lbPh.style.display = 'none';
    } else if (tilePh) {
      lbPh.textContent = tilePh.textContent;
      lbPh.style.display = 'grid';
      lbImg.style.display = 'none';
    }

    var label = labelEl ? labelEl.textContent : '';
    var desc = descEl ? descEl.textContent : '';
    lbCaption.innerHTML = '<span class="lb-label">' + label + '</span>' +
      (desc ? '<span class="lb-desc">' + desc + '</span>' : '');

    lbPrev.style.display = lbItems.length > 1 ? '' : 'none';
    lbNext.style.display = lbItems.length > 1 ? '' : 'none';
  }

  function prevImage() {
    if (lbItems.length < 2) return;
    lbIndex = (lbIndex - 1 + lbItems.length) % lbItems.length;
    updateLightbox();
  }

  function nextImage() {
    if (lbItems.length < 2) return;
    lbIndex = (lbIndex + 1) % lbItems.length;
    updateLightbox();
  }

  lbClose.addEventListener('click', closeLightbox);
  lbPrev.addEventListener('click', prevImage);
  lbNext.addEventListener('click', nextImage);
  lbBackdrop.addEventListener('click', closeLightbox);
  lbPanel.addEventListener('click', function (e) {
    if (e.target === lbPanel) closeLightbox();
  });
  lb.querySelector('.lb-image-wrap').addEventListener('click', function (e) { e.stopPropagation(); });
  lb.querySelector('.lb-caption').addEventListener('click', function (e) { e.stopPropagation(); });

  /* ---- swipe ---- */

  var swipeStartX = 0;
  var swipeStartY = 0;

  lbPanel.addEventListener('touchstart', function (e) {
    swipeStartX = e.changedTouches[0].clientX;
    swipeStartY = e.changedTouches[0].clientY;
  }, { passive: true });

  lbPanel.addEventListener('touchend', function (e) {
    if (!lbActive) return;
    var dx = e.changedTouches[0].clientX - swipeStartX;
    var dy = e.changedTouches[0].clientY - swipeStartY;
    if (Math.abs(dx) < 50 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
    if (dx < 0) nextImage();
    else prevImage();
    e.preventDefault();
  }, { passive: false });

  lbPanel.addEventListener('touchmove', function (e) {
    if (lbActive) e.preventDefault();
  }, { passive: false });

  document.addEventListener('keydown', function (e) {
    if (!lbActive) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') prevImage();
    if (e.key === 'ArrowRight') nextImage();
  });

})();
