// Inline Tailwind CSS Config (For Play CDN)
if (window.tailwind) {
  window.tailwind.config = {
    darkMode: 'class',
    theme: {
      extend: {
        colors: {
          leafGreen: {
            DEFAULT: '#2E7D32',
            dark: '#1B5E20',
            light: '#4CAF50'
          },
          goldYellow: {
            DEFAULT: '#FBC02D',
            dark: '#F57F17',
            light: '#FFF59D'
          },
          creamWhite: {
            DEFAULT: '#FFF8E1',
            dark: '#F5F5F5',
            light: '#FFFDE7'
          },
          darkBg: {
            DEFAULT: '#121212',
            card: '#1E1E1E',
            border: '#2C2C2C'
          }
        },
        fontFamily: {
          sans: ['Inter', 'Nunito', 'sans-serif'],
          heading: ['Poppins', 'sans-serif']
        },
        animation: {
          'spin-slow': 'spin 12s linear infinite',
          'pulse-subtle': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        }
      }
    }
  };
}

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Custom Cursor
  initCustomCursor();

  // Initialize Smooth Scrolling (Lenis)
  initLenis();

  // Initialize AOS (Animate on Scroll)
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 1000,
      easing: 'ease-out-cubic',
      once: true,
      mirror: false
    });
  }

  // Navbar Sticky & Scroll Effects
  initNavbar();

  // Mobile Menu Toggler
  initMobileMenu();

  // Theme Toggle
  initThemeToggle();

  // Scroll to Top Button
  initScrollToTop();

  // Today's Special Notification Popup
  initSpecialNotification();

  // Initialize Interactive Cart Drawer
  initCart();
});

// Custom Cursor Follower
function initCustomCursor() {
  const dot = document.querySelector('.custom-cursor-dot');
  const outline = document.querySelector('.custom-cursor-outline');

  if (!dot || !outline) return;

  let mouseX = 0, mouseY = 0;
  let outlineX = 0, outlineY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Dot moves instantly
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  // Smooth follow animation for the outline using requestAnimationFrame
  function animateOutline() {
    // Linear interpolation: delay outline follow
    outlineX += (mouseX - outlineX) * 0.15;
    outlineY += (mouseY - outlineY) * 0.15;

    outline.style.left = `${outlineX}px`;
    outline.style.top = `${outlineY}px`;

    requestAnimationFrame(animateOutline);
  }
  animateOutline();

  // Hover states on links/buttons
  const hoverables = document.querySelectorAll('a, button, input, textarea, select, [role="button"], .hover-trigger');
  hoverables.forEach(item => {
    item.addEventListener('mouseenter', () => {
      document.body.classList.add('cursor-hover');
    });
    item.addEventListener('mouseleave', () => {
      document.body.classList.remove('cursor-hover');
    });
  });
}

// Lenis Smooth Scroll Setup
let lenisInstance = null;
function initLenis() {
  if (typeof Lenis !== 'undefined') {
    lenisInstance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenisInstance.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
  }
}

// Navbar Toggle & Sticky Logic
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('bg-darkBg/90', 'backdrop-blur-md', 'shadow-2xl', 'py-3');
      navbar.classList.remove('py-5', 'bg-transparent');
      // If light theme is active, use custom class
      if (document.body.classList.contains('light-theme')) {
        navbar.classList.add('bg-white/90');
      }
    } else {
      navbar.classList.remove('bg-darkBg/90', 'backdrop-blur-md', 'shadow-2xl', 'bg-white/90', 'py-3');
      navbar.classList.add('py-5', 'bg-transparent');
    }
  });
}

// Mobile Hamburger Menu
function initMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  
  if (!menuBtn || !mobileMenu) return;

  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    mobileMenu.classList.toggle('flex');
    
    // Burger icon animation toggle
    const lines = menuBtn.querySelectorAll('span');
    if (lines.length >= 3) {
      lines[0].classList.toggle('transform');
      lines[0].classList.toggle('rotate-45');
      lines[0].classList.toggle('translate-y-2');
      
      lines[1].classList.toggle('opacity-0');
      
      lines[2].classList.toggle('transform');
      lines[2].classList.toggle('-rotate-45');
      lines[2].classList.toggle('-translate-y-2');
    }
  });

  // Close mobile menu on clicking any link
  const mobileLinks = mobileMenu.querySelectorAll('a');
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
      mobileMenu.classList.remove('flex');
      
      const lines = menuBtn.querySelectorAll('span');
      if (lines.length >= 3) {
        lines[0].classList.remove('transform', 'rotate-45', 'translate-y-2');
        lines[1].classList.remove('opacity-0');
        lines[2].classList.remove('transform', '-rotate-45', '-translate-y-2');
      }
    });
  });
}

// Dark/Light Theme Switching
function initThemeToggle() {
  const themeToggles = document.querySelectorAll('.theme-toggle-btn');
  
  // Check local storage for preference
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'light') {
    document.body.classList.add('light-theme');
    themeToggles.forEach(btn => btn.innerHTML = '<i class="fas fa-moon text-lg text-leafGreen"></i>');
  } else {
    themeToggles.forEach(btn => btn.innerHTML = '<i class="fas fa-sun text-lg text-goldYellow"></i>');
  }

  themeToggles.forEach(btn => {
    btn.addEventListener('click', () => {
      document.body.classList.toggle('light-theme');
      
      const isLight = document.body.classList.contains('light-theme');
      localStorage.setItem('theme', isLight ? 'light' : 'dark');
      
      // Update icons
      themeToggles.forEach(b => {
        b.innerHTML = isLight 
          ? '<i class="fas fa-moon text-lg text-leafGreen"></i>' 
          : '<i class="fas fa-sun text-lg text-goldYellow"></i>';
      });

      // Let Three.js scene know if theme changes (if custom method available)
      if (window.updateThreeBackgroundColors) {
        window.updateThreeBackgroundColors(isLight);
      }
    });
  });
}

// Scroll to Top logic
function initScrollToTop() {
  const s2tBtn = document.getElementById('scroll-to-top');
  if (!s2tBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      s2tBtn.classList.remove('opacity-0', 'pointer-events-none', 'translate-y-10');
      s2tBtn.classList.add('opacity-100', 'pointer-events-auto', 'translate-y-0');
    } else {
      s2tBtn.classList.add('opacity-0', 'pointer-events-none', 'translate-y-10');
      s2tBtn.classList.remove('opacity-100', 'pointer-events-auto', 'translate-y-0');
    }
  });

  s2tBtn.addEventListener('click', () => {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { duration: 1.5 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  });
}

// Today's Special Notification Popup
function initSpecialNotification() {
  const popup = document.getElementById('special-notification');
  if (!popup) return;

  // Show notification after 3 seconds
  setTimeout(() => {
    popup.classList.remove('translate-x-full', 'opacity-0');
    popup.classList.add('translate-x-0', 'opacity-100');
  }, 4000);

  // Close notification action
  const closeBtn = popup.querySelector('.close-notification');
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      popup.classList.remove('translate-x-0', 'opacity-100');
      popup.classList.add('translate-x-full', 'opacity-0');
    });
  }

  // Auto close after 10 seconds
  setTimeout(() => {
    if (popup.classList.contains('translate-x-0')) {
      popup.classList.remove('translate-x-0', 'opacity-100');
      popup.classList.add('translate-x-full', 'opacity-0');
    }
  }, 14000);
}

// Slide-out Cart Drawer Management
function initCart() {
  // Inject Cart Drawer Panel HTML at the bottom of the body if not present
  if (!document.getElementById('cart-drawer-container')) {
    const drawerContainer = document.createElement('div');
    drawerContainer.id = 'cart-drawer-container';
    drawerContainer.className = 'cart-drawer-container';
    drawerContainer.innerHTML = `
      <div class="cart-overlay"></div>
      <div class="cart-drawer flex flex-col h-full w-full max-w-[400px]">
        <!-- Header -->
        <div class="px-5 py-4 border-b border-white/5 flex items-center justify-between">
          <div class="flex items-center space-x-2.5">
            <span class="w-8 h-8 rounded-full bg-leafGreen/15 border border-goldYellow/20 flex items-center justify-center text-leafGreen">
              <i class="fas fa-shopping-basket"></i>
            </span>
            <div>
              <h4 class="font-heading font-bold text-sm tracking-wide text-cream-custom">Your Leaf Cart</h4>
              <span class="text-[9px] text-goldYellow font-semibold uppercase tracking-wider block mt-0.5">The New Banana Leaf</span>
            </div>
          </div>
          <button id="cart-drawer-close" class="text-creamWhite/70 hover:text-goldYellow transition-colors w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center border border-white/5">
            <i class="fas fa-times text-sm"></i>
          </button>
        </div>

        <!-- Items Container -->
        <div id="cart-drawer-items" class="flex-grow overflow-y-auto p-5 space-y-4 no-scrollbar">
          <!-- Dynamically populated by JS -->
        </div>

        <!-- Summary & Actions -->
        <div class="p-5 border-t border-white/5 bg-black/10 flex flex-col space-y-4">
          <div class="flex items-center justify-between text-sm">
            <span class="opacity-60 text-cream-custom">Cart Subtotal</span>
            <span id="cart-subtotal" class="font-heading font-bold text-goldYellow text-base">₹0</span>
          </div>
          <button id="cart-checkout-btn" class="w-full btn-glow py-3 bg-leafGreen border border-goldYellow/30 text-creamWhite font-heading font-bold text-sm rounded-full shadow-lg hover:bg-leafGreen-dark transition-all">
            Proceed to Checkout
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(drawerContainer);
  }

  // Bind Open/Close Event Listeners
  const cartButtons = document.querySelectorAll('.navbar-cart-icon');
  const container = document.getElementById('cart-drawer-container');
  const closeBtn = document.getElementById('cart-drawer-close');
  const overlay = container.querySelector('.cart-overlay');
  const checkoutBtn = document.getElementById('cart-checkout-btn');

  cartButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      container.classList.add('active');
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      container.classList.remove('active');
    });
  }

  if (overlay) {
    overlay.addEventListener('click', () => {
      container.classList.remove('active');
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const cart = window.getCart();
      if (cart.length === 0) {
        alert("Your cart is empty! Add some delicious dishes first.");
        return;
      }
      container.classList.remove('active');
      
      // Call Checkout Success Modal
      if (window.showSuccessPopup) {
        window.showSuccessPopup(
          "Order Placed! 🍽️",
          `Thank you for ordering. Your items are being prepared with care and fresh spices. A summary has been sent to your phone.`
        );
      } else {
        alert("Order placed successfully!");
      }
      window.saveCart([]);
    });
  }

  // Define Cart Methods on window object for cross-file accessibility
  window.getCart = () => {
    try {
      return JSON.parse(localStorage.getItem('leafCart')) || [];
    } catch (e) {
      return [];
    }
  };

  window.saveCart = (cart) => {
    localStorage.setItem('leafCart', JSON.stringify(cart));
    window.updateCartUI();
  };

  window.addToCart = (item) => {
    const cart = window.getCart();
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image || 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=150&q=80',
        quantity: 1
      });
    }
    window.saveCart(cart);
    
    // Pop global toast notification
    if (window.showCartToast) {
      window.showCartToast(`${item.name} added to cart!`);
    }
  };

  window.updateQuantity = (itemId, delta) => {
    let cart = window.getCart();
    const item = cart.find(i => i.id === itemId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      cart = cart.filter(i => i.id !== itemId);
    }
    window.saveCart(cart);
  };

  window.removeFromCart = (itemId) => {
    let cart = window.getCart();
    cart = cart.filter(i => i.id !== itemId);
    window.saveCart(cart);
  };

  window.updateCartUI = () => {
    const cart = window.getCart();
    const itemsContainer = document.getElementById('cart-drawer-items');
    const subtotalText = document.getElementById('cart-subtotal');
    const badgeCounters = document.querySelectorAll('.cart-count');

    // Calculate totals
    let totalItems = 0;
    let totalPrice = 0;

    cart.forEach(item => {
      totalItems += item.quantity;
      totalPrice += item.price * item.quantity;
    });

    // Update badges
    badgeCounters.forEach(badge => {
      badge.textContent = totalItems;
    });

    // Update subtotal
    if (subtotalText) {
      subtotalText.textContent = `₹${totalPrice}`;
    }

    // Render items list
    if (!itemsContainer) return;

    if (cart.length === 0) {
      itemsContainer.innerHTML = `
        <div class="flex flex-col items-center justify-center text-center py-20 opacity-55">
          <i class="fas fa-shopping-basket text-5xl text-goldYellow mb-4"></i>
          <p class="text-sm text-cream-custom">Your cart is empty.</p>
          <span class="text-xs text-cream-custom/40 mt-1">Check out our tasty menu options!</span>
        </div>
      `;
      return;
    }

    itemsContainer.innerHTML = cart.map(item => `
      <div class="cart-item-row flex items-center justify-between pb-3 mb-3">
        <div class="flex items-center space-x-3">
          <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-cover rounded-xl border border-white/10">
          <div>
            <h5 class="font-heading font-bold text-xs leading-none text-cream-custom">${item.name}</h5>
            <span class="text-[10px] text-goldYellow font-semibold block mt-1">₹${item.price}</span>
          </div>
        </div>
        
        <div class="flex items-center space-x-3">
          <!-- Quantity toggler -->
          <div class="flex items-center bg-white/5 border border-white/10 rounded-full px-2 py-1 space-x-2 text-xs">
            <button onclick="window.updateQuantity('${item.id}', -1)" class="w-4 h-4 flex items-center justify-center hover:text-goldYellow transition-colors text-cream-custom">-</button>
            <span class="font-semibold text-cream-custom">${item.quantity}</span>
            <button onclick="window.updateQuantity('${item.id}', 1)" class="w-4 h-4 flex items-center justify-center hover:text-goldYellow transition-colors text-cream-custom">+</button>
          </div>
          <!-- Trash -->
          <button onclick="window.removeFromCart('${item.id}')" class="text-red-400 hover:text-red-500 text-xs w-7 h-7 rounded-full bg-red-500/5 hover:bg-red-500/15 flex items-center justify-center border border-red-500/10 transition-all">
            <i class="fas fa-trash-alt"></i>
          </button>
        </div>
      </div>
    `).join('');
  };

  // Show a temporary floating toast
  window.showCartToast = (text) => {
    let container = document.getElementById('cart-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'cart-toast-container';
      container.className = 'fixed bottom-24 right-6 z-[9999] flex flex-col space-y-2 pointer-events-none';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'px-4 py-2.5 bg-leafGreen border border-goldYellow/40 text-creamWhite font-heading font-semibold text-xs rounded-xl shadow-2xl flex items-center space-x-2 animate-bounce';
    toast.innerHTML = `<i class="fas fa-circle-check text-goldYellow"></i> <span class="text-creamWhite">${text}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      if (typeof gsap !== 'undefined') {
        gsap.to(toast, {
          opacity: 0,
          y: -20,
          duration: 0.4,
          onComplete: () => toast.remove()
        });
      } else {
        toast.remove();
      }
    }, 2500);
  };

  // Bind Home page dummy add-to-cart buttons
  const dummyButtons = document.querySelectorAll('.add-to-cart-dummy');
  dummyButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const card = btn.closest('.tilt-card');
      const name = card.querySelector('h3').textContent.trim();
      const priceText = card.querySelector('.bg-leafGreen').textContent.replace('₹', '').trim();
      const price = parseInt(priceText) || 0;
      const imgEl = card.querySelector('img');
      const image = imgEl ? imgEl.src : '';
      const id = name.toLowerCase().replace(/\s+/g, '-');

      if (window.addToCart) {
        window.addToCart({ id, name, price, image });
      }
    });
  });

  // Run updates once on load
  window.updateCartUI();
}
