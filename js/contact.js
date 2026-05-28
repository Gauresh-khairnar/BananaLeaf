// Contact Us & Table Booking Form Handlers

document.addEventListener('DOMContentLoaded', () => {
  initContactForm();
  initBookingForm();
});

// Validator utility helpers
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

function validatePhone(phone) {
  const re = /^[6-9]\d{9}$/; // Indian mobile numbers
  return re.test(phone);
}

function shakeElement(element) {
  if (typeof gsap === 'undefined') return;
  // GSAP quick shake effect
  gsap.fromTo(element, 
    { x: -10 }, 
    { x: 10, duration: 0.1, repeat: 5, yoyo: true, onComplete: () => {
      gsap.set(element, { x: 0 });
    }}
  );
  element.classList.add('border-red-500');
  element.addEventListener('focus', () => {
    element.classList.remove('border-red-500');
  }, { once: true });
}

// Contact Form Handler
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]');
    const phone = form.querySelector('[name="phone"]');
    const email = form.querySelector('[name="email"]');
    const message = form.querySelector('[name="message"]');
    const submitBtn = form.querySelector('.submit-btn');

    let isValid = true;

    if (!name.value.trim()) {
      shakeElement(name);
      isValid = false;
    }
    if (!validatePhone(phone.value.trim())) {
      shakeElement(phone);
      isValid = false;
    }
    if (!validateEmail(email.value.trim())) {
      shakeElement(email);
      isValid = false;
    }
    if (!message.value.trim()) {
      shakeElement(message);
      isValid = false;
    }

    if (!isValid) return;

    // Loading button state
    setButtonLoading(submitBtn, true);

    setTimeout(() => {
      setButtonLoading(submitBtn, false);
      showSuccessPopup("Message Sent!", "Thank you for reaching out. We have received your query and will reply via email shortly.");
      form.reset();
    }, 1800);
  });
}

// Booking Form Handler
function initBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="book_name"]');
    const phone = form.querySelector('[name="book_phone"]');
    const guests = form.querySelector('[name="book_guests"]');
    const date = form.querySelector('[name="book_date"]');
    const time = form.querySelector('[name="book_time"]');
    const submitBtn = form.querySelector('.submit-btn');

    let isValid = true;

    if (!name.value.trim()) {
      shakeElement(name);
      isValid = false;
    }
    if (!validatePhone(phone.value.trim())) {
      shakeElement(phone);
      isValid = false;
    }
    if (!guests.value || parseInt(guests.value) < 1) {
      shakeElement(guests);
      isValid = false;
    }
    if (!date.value) {
      shakeElement(date);
      isValid = false;
    }
    if (!time.value) {
      shakeElement(time);
      isValid = false;
    }

    if (!isValid) return;

    // Loading button state
    setButtonLoading(submitBtn, true);

    setTimeout(() => {
      setButtonLoading(submitBtn, false);
      showSuccessPopup(
        "Table Reserved! 🎉", 
        `Your reservation for ${guests.value} guests on ${date.value} at ${time.value} is confirmed. A SMS with details has been sent to ${phone.value}.`
      );
      form.reset();
    }, 2000);
  });
}

// Button loading state toggler
function setButtonLoading(button, isLoading) {
  const originalText = button.getAttribute('data-original-text') || button.innerHTML;
  
  if (isLoading) {
    if (!button.getAttribute('data-original-text')) {
      button.setAttribute('data-original-text', originalText);
    }
    button.disabled = true;
    button.innerHTML = `
      <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-darkBg inline" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Processing...
    `;
    button.classList.add('opacity-80', 'cursor-not-allowed');
  } else {
    button.disabled = false;
    button.innerHTML = originalText;
    button.classList.remove('opacity-80', 'cursor-not-allowed');
  }
}

// Success Popup Modal manager
function showSuccessPopup(title, description) {
  let modal = document.getElementById('success-modal');
  
  if (!modal) {
    modal = document.createElement('div');
    modal.id = 'success-modal';
    modal.className = 'fixed inset-0 z-[10000] flex items-center justify-center bg-darkBg/80 backdrop-blur-md hidden opacity-0 transition-opacity duration-300';
    modal.innerHTML = `
      <div class="glass-card max-w-md p-8 rounded-3xl border border-goldYellow/20 text-center shadow-2xl mx-4 transform scale-90 transition-transform duration-300">
        <div class="w-16 h-16 bg-leafGreen/10 border border-leafGreen/30 rounded-full flex items-center justify-center mx-auto mb-6 text-leafGreen text-3xl">
          <i class="fas fa-check-circle"></i>
        </div>
        <h3 id="modal-title" class="font-heading font-bold text-2xl text-goldYellow mb-4"></h3>
        <p id="modal-desc" class="text-sm text-creamWhite/70 leading-relaxed mb-6"></p>
        <button id="modal-close-btn" class="w-full py-3 bg-leafGreen border border-goldYellow/30 text-creamWhite font-heading font-semibold rounded-full shadow-lg hover:bg-leafGreen-dark transition-all">
          Awesome!
        </button>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('#modal-close-btn').addEventListener('click', () => {
      hideSuccessPopup();
    });
  }

  // Populate data
  modal.querySelector('#modal-title').textContent = title;
  modal.querySelector('#modal-desc').innerHTML = description;

  // Show modal
  modal.classList.remove('hidden');
  // Tick for opacity transition
  setTimeout(() => {
    modal.classList.remove('opacity-0');
    modal.querySelector('.glass-card').classList.remove('scale-90');
    modal.querySelector('.glass-card').classList.add('scale-100');
  }, 10);
}

function hideSuccessPopup() {
  const modal = document.getElementById('success-modal');
  if (!modal) return;

  modal.classList.add('opacity-0');
  modal.querySelector('.glass-card').classList.add('scale-90');
  modal.querySelector('.glass-card').classList.remove('scale-100');

  setTimeout(() => {
    modal.classList.add('hidden');
  }, 300);
}
