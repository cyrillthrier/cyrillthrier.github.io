(function(){
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // intro curtain on the home page, once per visit
  var curtain = document.querySelector('template#curtain');
  if (curtain && !reduce) {
    var seen = false;
    try { seen = sessionStorage.getItem('ct-intro') === '1'; sessionStorage.setItem('ct-intro', '1'); } catch (e) {}
    if (!seen) {
      var c = curtain.content.firstElementChild.cloneNode(true);
      document.body.appendChild(c);
      setTimeout(function(){ c.remove(); }, 2300);
    }
  }
  // sticky header
  var top = document.querySelector('.top');
  var bar = document.querySelector('.progress');
  function onScroll(){
    var y = window.scrollY;
    if (top) top.classList.toggle('scrolled', y > 24);
    if (bar) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, y / h) : 0) + ')';
    }
  }
  window.addEventListener('scroll', onScroll, {passive: true});
  onScroll();
  // reveal on scroll
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function(es){
      es.forEach(function(e){ if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, {rootMargin: '0px 0px -8% 0px'});
    document.querySelectorAll('[data-reveal]').forEach(function(el, i){
      el.classList.add('reveal');
      el.style.transitionDelay = (el.dataset.reveal ? Number(el.dataset.reveal) * 0.12 : 0) + 's';
      io.observe(el);
    });
  }
  // enlarge graphic
  var d = document.querySelector('dialog');
  if (d) {
    var img = d.querySelector('img');
    document.querySelectorAll('.graphic').forEach(function(b){
      b.addEventListener('click', function(){ var s = b.querySelector('img'); img.src = s.src; img.alt = s.alt; d.showModal(); });
    });
    d.addEventListener('click', function(e){ if (e.target === d || e.target === img) d.close(); });
  }
})();
