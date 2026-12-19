(() => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let navigating = false;

  function transition(action) {
    if (navigating) return;
    navigating = true;

    if (reducedMotion.matches) {
      action();
      return;
    }

    document.body.classList.remove("page-arriving");
    document.body.classList.add("page-leaving");
    window.setTimeout(action, 220);
  }

  window.navigateToPage = (url) => {
    transition(() => window.location.assign(url));
  };

  window.navigateBack = () => {
    transition(() => {
      if (window.history.length > 1) {
        window.history.back();
      } else {
        window.location.assign("Date.html");
      }
    });
  };

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (
      !link ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target ||
      link.hasAttribute("download")
    ) {
      return;
    }

    const destination = new URL(link.href, window.location.href);
    if (destination.origin !== window.location.origin || destination.href === window.location.href) {
      return;
    }

    event.preventDefault();
    window.navigateToPage(destination.href);
  });

  function playEntry() {
    if (reducedMotion.matches || !document.body) return;
    navigating = false;
    document.body.classList.remove("page-leaving", "page-arriving");
    void document.body.offsetWidth;
    document.body.classList.add("page-arriving");
  }

  document.addEventListener("DOMContentLoaded", playEntry);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) playEntry();
  });
})();
