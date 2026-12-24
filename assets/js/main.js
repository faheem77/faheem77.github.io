(function () {
  var root = document.documentElement;
  var themeBtn = document.getElementById('theme');
  var menuBtn = document.getElementById('menu');
  var nav = document.getElementById('nav');
  var darkQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function currentScheme() {
    var forced = root.style.colorScheme;
    if (forced === 'light' || forced === 'dark') { return forced; }
    return darkQuery.matches ? 'dark' : 'light';
  }

  function updateThemeLabel() {
    if (themeBtn) {
      themeBtn.textContent = currentScheme() === 'dark' ? 'Light mode' : 'Dark mode';
    }
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = currentScheme() === 'dark' ? 'light' : 'dark';
      root.style.colorScheme = next;
      try { localStorage.setItem('theme', next); } catch (e) {}
      updateThemeLabel();
    });
    if (darkQuery.addEventListener) {
      darkQuery.addEventListener('change', updateThemeLabel);
    }
    updateThemeLabel();
  }

  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (event) {
      if (event.target.tagName === 'A') {
        nav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var links = nav ? nav.querySelectorAll('a[href^="#"]') : [];
  var sections = [];
  Array.prototype.forEach.call(links, function (link) {
    var target = document.getElementById(link.getAttribute('href').slice(1));
    if (target) { sections.push({ link: link, target: target }); }
  });

  if ('IntersectionObserver' in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        sections.forEach(function (item) {
          if (item.target === entry.target) {
            item.link.setAttribute('aria-current', 'location');
          } else {
            item.link.removeAttribute('aria-current');
          }
        });
      });
    }, { rootMargin: '-35% 0px -60% 0px' });
    sections.forEach(function (item) { observer.observe(item.target); });
  }

  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
