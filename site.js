/* Bookshelf: click a book to show its year and title. */
(function () {
  function pick(e) {
    var link = e.target.closest && e.target.closest('a.stand');
    if (!link) return;
    e.preventDefault();
    e.stopPropagation();
    document.querySelectorAll('a.stand').forEach(function (x) { x.classList.toggle('on', x === link); });
    var img = link.querySelector('img');
    var alt = img ? img.alt : '';
    var year = document.querySelector('.lgo-year');
    var place = document.querySelector('.lgo-place');
    if (year) year.textContent = alt.slice(0, 4);
    if (place) place.textContent = alt.slice(5);
  }
  document.addEventListener('click', pick, true);
})();
