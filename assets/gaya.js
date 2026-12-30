// Mode gelap dan penanda bagian yang sedang dibaca
(function () {
  'use strict';
  var root = document.documentElement, nav = document.querySelector('.nav');
  document.getElementById('mode').addEventListener('click', function () {
    var gelap = root.dataset.mode !== 'dark';
    if (gelap) root.dataset.mode = 'dark'; else delete root.dataset.mode;
    try { localStorage.setItem('ojekbe-mode', gelap ? 'dark' : 'light'); } catch (e) { /* mode privat */ }
  });
  var tautan = [].slice.call(document.querySelectorAll('.daftar a')), bagian = tautan.map(function (a) { return document.querySelector(a.hash); });
  function tandai() {
    nav.classList.toggle('turun', window.scrollY > 24);
    var kini = -1; bagian.forEach(function (b, i) { if (b.getBoundingClientRect().top < window.innerHeight * 0.35) kini = i; });
    if (window.innerHeight + window.scrollY >= root.scrollHeight - 4) kini = bagian.length - 1;
    tautan.forEach(function (a, i) { a.classList.toggle('aktif', i === kini); });
  }
  window.addEventListener('scroll', tandai, { passive: true }); window.addEventListener('resize', tandai); tandai();
})();
