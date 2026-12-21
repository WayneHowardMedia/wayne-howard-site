// Mobile navigation close on link click
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', () => {
    const toggle = document.getElementById('mobile-menu');
    if (toggle) toggle.checked = false;
  });
});

// Pre-select inquiry topic when arriving with ?topic=...
(function () {
  const params = new URLSearchParams(window.location.search);
  const topic = params.get('topic');
  const select = document.getElementById('inquiry-topic');
  if (topic && select) {
    for (const opt of select.options) {
      if (opt.value.toLowerCase() === topic.toLowerCase()) {
        opt.selected = true;
        break;
      }
    }
  }
})();
