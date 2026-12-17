/* Carousel: arrows, dots, and keyboard support for every .carousel on the page.
   Moves one card at a time; works whether one or two cards are visible. */
document.querySelectorAll('.carousel').forEach(function (carousel) {
  var track = carousel.querySelector('.carousel-track');
  var slides = carousel.querySelectorAll('.carousel-slide');
  var prev = carousel.querySelector('.carousel-btn.prev');
  var next = carousel.querySelector('.carousel-btn.next');
  var dotsWrap = carousel.querySelector('.carousel-dots');
  var dots = [];

  // Distance from one card to the next (card width + gap)
  function step() {
    return slides[1].offsetLeft - slides[0].offsetLeft;
  }

  // Number of stops = how far the track can scroll, in cards, plus the first
  function stops() {
    return Math.round((track.scrollWidth - track.clientWidth) / step()) + 1;
  }

  function current() {
    return Math.round(track.scrollLeft / step());
  }

  function goTo(i) {
    i = Math.max(0, Math.min(stops() - 1, i));
    track.scrollTo({ left: i * step() });
  }

  // One dot per stop; rebuilt when the layout changes (e.g. phone vs desktop)
  function buildDots() {
    var n = stops();
    if (dots.length === n) return;
    dotsWrap.innerHTML = '';
    dots = [];
    for (var i = 0; i < n; i++) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Go to position ' + (i + 1));
      dot.addEventListener('click', goTo.bind(null, i));
      dotsWrap.appendChild(dot);
      dots.push(dot);
    }
  }

  function update() {
    buildDots();
    var i = current();
    dots.forEach(function (d, n) { d.setAttribute('aria-current', n === i ? 'true' : 'false'); });
    prev.disabled = i === 0;
    next.disabled = i >= dots.length - 1;
  }

  prev.addEventListener('click', function () { goTo(current() - 1); });
  next.addEventListener('click', function () { goTo(current() + 1); });

  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current() - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current() + 1); }
  });

  var t;
  track.addEventListener('scroll', function () {
    clearTimeout(t);
    t = setTimeout(update, 60);
  });
  window.addEventListener('resize', update);

  update();
});
