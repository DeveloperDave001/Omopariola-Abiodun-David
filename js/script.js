// Preloader
document.addEventListener('DOMContentLoaded', function() {
  setTimeout(function() {
    document.getElementById('preloader').classList.add('hide');
    setTimeout(function() {
      document.getElementById('preloader').style.display = 'none';
    }, 200);
  }, 800);
});

// Custom Cursor
const cursor = document.getElementById('cursor');
const ring = document.getElementById('cursorRing');
let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
});

function animateRing() {
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;
  ring.style.left = ringX + 'px';
  ring.style.top = ringY + 'px';
  requestAnimationFrame(animateRing);
}
animateRing();

document.querySelectorAll('a, button').forEach(el => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width = '6px';
    cursor.style.height = '6px';
    ring.style.width = '60px';
    ring.style.height = '60px';
  });
  el.addEventListener('mouseleave', () => {
    cursor.style.width = '12px';
    cursor.style.height = '12px';
    ring.style.width = '40px';
    ring.style.height = '40px';
  });
});

// Scroll Reveal
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });
reveals.forEach(el => observer.observe(el));

// Filter tabs
document.querySelectorAll('.filter-tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
  });
});

// Hero parallax
window.addEventListener('scroll', () => {
  const hero = document.getElementById('hero');
  const scrolled = window.scrollY;
  const img = hero.querySelector('.hero-img-wrapper img');
  if (img) img.style.transform = `scale(1.1) translateY(${scrolled * 0.15}px)`;
});

// Behance Lazy Load with Thumbnails
  const behanceItems = document.querySelectorAll('.behance-lazy');
if (behanceItems.length) {
  let loadQueue = [];
  let isProcessing = false;

  function processQueue() {
    if (isProcessing || loadQueue.length === 0) return;
    isProcessing = true;

    const { item, src, placeholder } = loadQueue.shift();

    const iframe = document.createElement('iframe');
    iframe.src = src;
    iframe.height = '316';
    iframe.width = '404';
    iframe.allowFullscreen = true;
    iframe.style.border = 'none';
    iframe.allow = 'clipboard-write';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    iframe.loading = 'lazy';
    item.appendChild(iframe);

    iframe.addEventListener('load', () => {
      if (placeholder) {
        placeholder.style.opacity = '0';
        placeholder.style.pointerEvents = 'none';
      }
      isProcessing = false;
      setTimeout(processQueue, 300);
    });

    iframe.addEventListener('error', () => {
      isProcessing = false;
      setTimeout(processQueue, 300);
    });
  }

  const behanceObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const item = entry.target;
        const src = item.getAttribute('data-behance-src');
        const placeholder = item.querySelector('.behance-placeholder');

        if (src && !item.querySelector('iframe')) {
          loadQueue.push({ item, src, placeholder });
          processQueue();
        }

        behanceObserver.unobserve(item);
      }
    });
  }, { rootMargin: '50px' });

  behanceItems.forEach(item => behanceObserver.observe(item));
}