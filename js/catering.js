(function () {
  const cards = document.querySelectorAll('.flip-card');

  function toggle(card) {
    const flipped = card.classList.toggle('is-flipped');
    card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
  }

  cards.forEach(function (card) {
    card.addEventListener('click', function () {
      toggle(card);
    });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggle(card);
      }
    });
  });
})();
