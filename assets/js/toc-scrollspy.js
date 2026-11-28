(function () {
  function init() {
    var tocLinks = document.querySelectorAll(".toc a[href^='#']");
    if (!tocLinks.length) return;

    var items = [];
    tocLinks.forEach(function (link) {
      var id = decodeURIComponent(link.getAttribute("href").slice(1));
      var heading = document.getElementById(id);
      if (heading) items.push({ id: id, link: link, heading: heading });
    });
    if (!items.length) return;

    function setActive(id) {
      items.forEach(function (item) {
        item.link.classList.toggle("toc-active", item.id === id);
      });
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "0px 0px -70% 0px", threshold: 0 }
    );

    items.forEach(function (item) {
      observer.observe(item.heading);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
