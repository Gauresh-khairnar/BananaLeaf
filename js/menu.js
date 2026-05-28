// Menu Page Functionality & Animations

document.addEventListener('DOMContentLoaded', () => {
  initMenuFilters();
  initMenuSearch();
  initAddToCartAnimation();
  initStickyCategories();
});

// Category Tab Filtering
function initMenuFilters() {
  const tabs = document.querySelectorAll('.menu-tab');
  const items = document.querySelectorAll('.menu-card');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Remove active states
      tabs.forEach(t => {
        t.classList.remove('bg-goldYellow', 'text-darkBg', 'border-goldYellow');
        t.classList.add('bg-white/5', 'text-creamWhite', 'border-white/10');
      });

      // Add active state to clicked
      tab.classList.remove('bg-white/5', 'text-creamWhite', 'border-white/10');
      tab.classList.add('bg-goldYellow', 'text-darkBg', 'border-goldYellow');

      const selectedCategory = tab.getAttribute('data-category');

      // Animate filter grid using GSAP
      items.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        
        if (selectedCategory === 'all' || itemCategory === selectedCategory) {
          item.classList.remove('hidden');
          // Scale reveal
          gsap.fromTo(item, 
            { scale: 0.8, opacity: 0 }, 
            { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(1.2)', clearProps: 'all' }
          );
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });
}

// Search Filter Input
function initMenuSearch() {
  const searchInput = document.getElementById('menu-search-input');
  if (!searchInput) return;

  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    const items = document.querySelectorAll('.menu-card');
    
    // Switch active tab to 'All' when searching to look across categories
    if (query !== '') {
      const allTab = document.querySelector('.menu-tab[data-category="all"]');
      if (allTab && !allTab.classList.contains('bg-goldYellow')) {
        allTab.click();
      }
    }

    items.forEach(item => {
      const name = item.querySelector('h3').textContent.toLowerCase();
      const desc = item.querySelector('p').textContent.toLowerCase();

      if (name.includes(query) || desc.includes(query)) {
        item.classList.remove('hidden');
      } else {
        item.classList.add('hidden');
      }
    });
  });
}

// Floating Add-to-Cart Animation
function initAddToCartAnimation() {
  const addButtons = document.querySelectorAll('.add-to-cart-btn');

  addButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();

      // Find navbar cart element
      const cartIcon = document.querySelector('.navbar-cart-icon') || document.querySelector('.theme-toggle-btn');
      if (!cartIcon) return;

      // Extract item info from card
      const card = btn.closest('.menu-card');
      const name = card.querySelector('h3').textContent.trim();
      const priceText = card.querySelector('.bg-leafGreen').textContent.replace('₹', '').trim();
      const price = parseInt(priceText) || 0;
      const image = card.querySelector('img').src;
      const id = name.toLowerCase().replace(/\s+/g, '-');

      // Get positions
      const btnRect = btn.getBoundingClientRect();
      const cartRect = cartIcon.getBoundingClientRect();

      // Create floating element
      const particle = document.createElement('div');
      particle.className = 'fixed w-6 h-6 bg-leafGreen rounded-full z-[9999] flex items-center justify-center text-[10px] text-goldYellow shadow-lg border border-goldYellow/30 pointer-events-none';
      particle.innerHTML = '<i class="fas fa-leaf"></i>';
      particle.style.left = `${btnRect.left + btnRect.width / 2 - 12}px`;
      particle.style.top = `${btnRect.top + btnRect.height / 2 - 12}px`;
      document.body.appendChild(particle);

      // Animate floating particle using GSAP
      gsap.to(particle, {
        x: cartRect.left - btnRect.left + (cartRect.width / 2) - 10,
        y: cartRect.top - btnRect.top + (cartRect.height / 2) - 10,
        scale: 0.3,
        opacity: 0.5,
        duration: 0.8,
        ease: 'power2.inOut',
        onComplete: () => {
          // Remove particle
          particle.remove();

          // Trigger main.js cart state update
          if (window.addToCart) {
            window.addToCart({ id, name, price, image });
          }

          // Bounce badge visual
          const badges = document.querySelectorAll('.cart-count');
          badges.forEach(badge => {
            badge.classList.remove('scale-100');
            badge.classList.add('scale-125');
            setTimeout(() => {
              badge.classList.remove('scale-125');
              badge.classList.add('scale-100');
            }, 300);
          });
        }
      });
    });
  });
}

// Show a temporary floating toast
function showCartToast(text) {
  let container = document.getElementById('cart-toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'cart-toast-container';
    container.className = 'fixed bottom-24 right-6 z-[9999] flex flex-col space-y-2 pointer-events-none';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = 'px-4 py-2.5 bg-leafGreen border border-goldYellow/40 text-creamWhite font-heading font-semibold text-xs rounded-xl shadow-2xl flex items-center space-x-2 animate-bounce';
  toast.innerHTML = `<i class="fas fa-circle-check text-goldYellow"></i> <span>${text}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    gsap.to(toast, {
      opacity: 0,
      y: -20,
      duration: 0.4,
      onComplete: () => toast.remove()
    });
  }, 2500);
}

// Sticky Category Subbar
function initStickyCategories() {
  const subbar = document.getElementById('sticky-category-subbar');
  if (!subbar) return;

  const initialTop = subbar.offsetTop;

  window.addEventListener('scroll', () => {
    if (window.scrollY > initialTop - 70) {
      subbar.classList.add('fixed', 'top-[70px]', 'bg-darkBg/95', 'backdrop-blur-md', 'shadow-lg', 'border-b', 'border-white/5');
      // Light Mode support
      if (document.body.classList.contains('light-theme')) {
        subbar.classList.add('bg-white/95');
      }
      subbar.classList.remove('relative');
    } else {
      subbar.classList.remove('fixed', 'top-[70px]', 'bg-darkBg/95', 'backdrop-blur-md', 'shadow-lg', 'border-b', 'border-white/5', 'bg-white/95');
      subbar.classList.add('relative');
    }
  });
}
