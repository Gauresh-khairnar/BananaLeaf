// Home Page specific scripts (GSAP ScrollTrigger & Three.js ambient background)

document.addEventListener('DOMContentLoaded', () => {
  initCinematicLoader();
  initHeroTextAnimation();
  initThreeBackground();
  initTestimonialsSlider();
  initParallaxSections();
});

// 6-Scene Cinematic Loading Screen Timeline
function initCinematicLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;

  // Prevent scroll during loading
  document.body.style.overflow = 'hidden';

  const soundwave = document.querySelector('.sound-wave-container');
  const leafFlaps = document.querySelectorAll('.leaf-flap');
  const dishes = document.querySelectorAll('.loader-dish');
  const goldenPlate = document.getElementById('loader-golden-plate');
  const titleContainer = document.getElementById('loader-title-container');
  const percentLoader = document.getElementById('loader-percent-container');

  // GSAP main timeline
  const tl = gsap.timeline();

  // Set initial states
  gsap.set(soundwave, { opacity: 0, scale: 0.8 });
  gsap.set(leafFlaps, { scale: 0.8, opacity: 0, rotationY: 45 });
  gsap.set(dishes, { opacity: 0, scale: 0.2, y: 50 });
  gsap.set(goldenPlate, { opacity: 0, scale: 0.5, rotation: 0 });
  gsap.set(titleContainer, { opacity: 0, y: 20 });
  gsap.set(percentLoader, { opacity: 0, scale: 0.8 });

  // Scene 1: Dark Intro
  tl.to(soundwave, { opacity: 1, scale: 1, duration: 1.2, ease: 'power2.out' });

  // Scene 2: Banana Leaf Reveal
  tl.to(soundwave, { opacity: 0, scale: 1.3, duration: 0.8, delay: 0.6, ease: 'power2.in' });
  tl.to(leafFlaps, { 
    opacity: 1, 
    scale: 1, 
    rotationY: 0, 
    duration: 1.6, 
    stagger: 0.25, 
    ease: 'back.out(1.5)' 
  }, '-=0.4');

  // Scene 3: Premium Food Animation (South Indian dishes appear over gold plate)
  tl.to(goldenPlate, { opacity: 1, scale: 1, rotation: 360, duration: 2.2, ease: 'power2.out' }, '-=0.6');
  tl.to(dishes, { 
    opacity: 1, 
    scale: 1, 
    y: 0, 
    duration: 1, 
    stagger: 0.25, 
    ease: 'back.out(1.4)' 
  }, '-=1.4');

  // Scene 4: Hotel Name Reveal
  tl.to(titleContainer, { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }, '-=0.4');

  // Scene 5: Dynamic Loading Animation (Percentage counter)
  tl.to(percentLoader, { opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(1.2)' }, '-=0.6');

  // Animate the actual loader counter from 0 to 100
  let progressObj = { value: 0 };
  tl.to(progressObj, {
    value: 100,
    duration: 4.8,
    ease: 'power1.inOut',
    onUpdate: () => {
      const percentage = Math.floor(progressObj.value);
      const textNode = document.getElementById('loader-percentage-num');
      if (textNode) {
        textNode.textContent = percentage;
      }
      // Fill circular spice loader stroke-dashoffset
      const circle = document.getElementById('loader-spice-circle');
      if (circle) {
        // Circumference of radius 40 circle is ~251.2
        const strokeDashOffset = 251.2 - (percentage / 100) * 251.2;
        circle.style.strokeDashoffset = strokeDashOffset;
      }
    }
  }, '-=0.2');

  // Scene 6: Seamless transition into home page
  // Dishes and text fade out
  tl.to(dishes, { scale: 0.8, opacity: 0, duration: 0.6, ease: 'power2.in' });
  tl.to(goldenPlate, { scale: 1.4, opacity: 0, duration: 0.6, ease: 'power2.in' }, '-=0.6');
  tl.to(titleContainer, { scale: 1.2, opacity: 0, duration: 0.6, ease: 'power2.in' }, '-=0.6');
  tl.to(percentLoader, { scale: 0.8, opacity: 0, duration: 0.6, ease: 'power2.in' }, '-=0.6');
  
  // Fold wings open (slide them left/right)
  const leftWing = document.querySelector('.loader-split-left');
  const rightWing = document.querySelector('.loader-split-right');
  tl.to(leftWing, { xPercent: -100, duration: 1.4, ease: 'power4.inOut' }, '-=0.2');
  tl.to(rightWing, { xPercent: 100, duration: 1.4, ease: 'power4.inOut' }, '-=1.4');
  
  // Fade out main loader screen
  tl.to(loader, { opacity: 0, duration: 0.6, ease: 'power2.out', onComplete: () => {
    loader.classList.add('hidden');
    document.body.style.overflow = ''; // Restore scrolling
    
    // Trigger Hero Entrance Animations
    gsap.from('.hero-zoom-bg', { scale: 1.3, duration: 2.8, ease: 'power3.out' });
    gsap.from('#typing-hero-text', { opacity: 0, y: 35, duration: 1.2, delay: 0.4 });
  }}, '-=0.6');
}

// GSAP Typist Animation for Hero text
function initHeroTextAnimation() {
  const heroHeading = document.getElementById('typing-hero-text');
  if (!heroHeading) return;

  const words = ["Taste of South India", "Luxury Dinning Experience", "Authentic Heritage"];
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let txt = '';

  function type() {
    const currentWord = words[wordIndex];
    if (isDeleting) {
      txt = currentWord.substring(0, charIndex - 1);
      charIndex--;
    } else {
      txt = currentWord.substring(0, charIndex + 1);
      charIndex++;
    }

    heroHeading.innerHTML = `<span class="border-r-4 border-goldYellow pr-1 animate-pulse-subtle">${txt}</span>`;

    let typeSpeed = 100;
    if (isDeleting) {
      typeSpeed /= 2; // Delete faster
    }

    if (!isDeleting && charIndex === currentWord.length) {
      typeSpeed = 2000; // Pause at end of word
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typeSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typeSpeed);
  }

  // Start typewriter
  setTimeout(type, 1500);

  // Hero background slow zoom animation using GSAP
  gsap.to('.hero-zoom-bg', {
    scale: 1.15,
    duration: 20,
    ease: 'none',
    repeat: -1,
    yoyo: true
  });
}

// Three.js Ambient Particle System Background
let scene, camera, renderer, particleSystem;
let mouse = { x: 0, y: 0 };
let targetMouse = { x: 0, y: 0 };

function initThreeBackground() {
  const container = document.getElementById('three-canvas-container');
  if (!container || typeof THREE === 'undefined') return;

  // Scene
  scene = new THREE.Scene();

  // Camera
  camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 100;

  // Renderer
  renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  // Particle Geometry (floating spices/lights)
  const particleCount = 120;
  const geometry = new THREE.BufferGeometry();
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const sizes = new Float32Array(particleCount);

  // Palette: soft leaf green, gold, warm orange, cream
  const palette = [
    new THREE.Color('#81C784'), // Soft green
    new THREE.Color('#FBC02D'), // Gold yellow
    new THREE.Color('#FFCC80'), // Warm orange
    new THREE.Color('#FFFDF7')  // Cream white
  ];

  for (let i = 0; i < particleCount; i++) {
    // Spread particles in a 3D box
    positions[i * 3] = (Math.random() - 0.5) * 200;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 200;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 100;

    // Pick random color from palette
    const col = palette[Math.floor(Math.random() * palette.length)];
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;

    // Random size
    sizes[i] = Math.random() * 4 + 1.5;
  }

  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  // Particle Material (Soft glowing points)
  // Creating a programmatical canvas texture for glowing circles
  const pTexture = createCircleTexture();

  const material = new THREE.PointsMaterial({
    size: 4,
    map: pTexture,
    vertexColors: true,
    transparent: true,
    opacity: 0.6,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  particleSystem = new THREE.Points(geometry, material);
  scene.add(particleSystem);

  // Track mouse coordinates
  window.addEventListener('mousemove', (e) => {
    targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
    targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
  });

  // Handle Resize
  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  // Dark/Light theme sync colors helper
  window.updateThreeBackgroundColors = function(isLight) {
    const updatedPalette = isLight 
      ? [new THREE.Color('#81C784'), new THREE.Color('#FBC02D'), new THREE.Color('#FFCC80')]
      : [new THREE.Color('#2E7D32'), new THREE.Color('#FBC02D'), new THREE.Color('#FFF8E1')];
    
    const colorsAttr = particleSystem.geometry.attributes.color;
    for (let i = 0; i < particleCount; i++) {
      const col = updatedPalette[Math.floor(Math.random() * updatedPalette.length)];
      colorsAttr.array[i * 3] = col.r;
      colorsAttr.array[i * 3 + 1] = col.g;
      colorsAttr.array[i * 3 + 2] = col.b;
    }
    colorsAttr.needsUpdate = true;
  };

  // Run update initially based on starting theme
  if (document.body.classList.contains('light-theme')) {
    window.updateThreeBackgroundColors(true);
  }

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);

    // Smooth lerp mouse positioning
    mouse.x += (targetMouse.x - mouse.x) * 0.05;
    mouse.y += (targetMouse.y - mouse.y) * 0.05;

    // Gently rotate particle cloud
    particleSystem.rotation.y = Date.now() * 0.00003 + mouse.x * 0.15;
    particleSystem.rotation.x = Date.now() * 0.00001 + mouse.y * 0.15;

    // Float particles upward slowly
    const posArr = particleSystem.geometry.attributes.position.array;
    for (let i = 0; i < particleCount; i++) {
      posArr[i * 3 + 1] += 0.05; // Y coordinate
      // Wrap around box boundaries
      if (posArr[i * 3 + 1] > 100) {
        posArr[i * 3 + 1] = -100;
        posArr[i * 3] = (Math.random() - 0.5) * 200;
      }
    }
    particleSystem.geometry.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }
  animate();
}

// Generate circular soft texture dynamically
function createCircleTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext('2d');

  // Radial gradient
  const grad = ctx.createRadialGradient(8, 8, 0, 8, 8, 8);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.3, 'rgba(255, 255, 255, 0.8)');
  grad.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 16, 16);

  const texture = new THREE.Texture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// Auto-sliding Testimonials Logic
function initTestimonialsSlider() {
  const container = document.getElementById('testimonials-slider');
  if (!container) return;

  const slides = container.querySelectorAll('.testimonial-slide');
  let currentIndex = 0;
  
  if (slides.length <= 1) return;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.add('hidden', 'opacity-0', 'scale-95');
      slide.classList.remove('block', 'opacity-100', 'scale-100');
      if (i === index) {
        slide.classList.remove('hidden', 'scale-95');
        // Give browser brief tick to add transition
        setTimeout(() => {
          slide.classList.add('block', 'opacity-100', 'scale-100');
        }, 30);
      }
    });
  }

  // Next slide helper
  function nextSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide(currentIndex);
  }

  // Auto scroll every 5 seconds
  let interval = setInterval(nextSlide, 5000);

  // Set initial visible
  showSlide(0);

  // Add dot navigation dynamically
  const navDotsContainer = document.getElementById('testimonials-dots');
  if (navDotsContainer) {
    slides.forEach((_, i) => {
      const dot = document.createElement('button');
      dot.className = `w-3 h-3 rounded-full border border-goldYellow transition-all ${i === 0 ? 'bg-goldYellow w-6' : 'bg-transparent'}`;
      dot.addEventListener('click', () => {
        clearInterval(interval);
        currentIndex = i;
        showSlide(currentIndex);
        updateDots();
        interval = setInterval(nextSlide, 5000);
      });
      navDotsContainer.appendChild(dot);
    });

    function updateDots() {
      const dots = navDotsContainer.querySelectorAll('button');
      dots.forEach((dot, index) => {
        if (index === currentIndex) {
          dot.classList.add('bg-goldYellow', 'w-6');
          dot.classList.remove('bg-transparent');
        } else {
          dot.classList.remove('bg-goldYellow', 'w-6');
          dot.classList.add('bg-transparent');
        }
      });
    }

    // Wrap showSlide with dots updater
    const originalShow = showSlide;
    showSlide = function(index) {
      originalShow(index);
      updateDots();
    };
  }
}

// Parallax scrolling sections
function initParallaxSections() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // GSAP Parallax speed modifier on about image
  gsap.to('.parallax-img', {
    yPercent: -20,
    ease: 'none',
    scrollTrigger: {
      trigger: '.parallax-img',
      start: 'top bottom',
      end: 'bottom top',
      scrub: true
    }
  });

  // Tilt effect for cards using GSAP
  const tiltCards = document.querySelectorAll('.tilt-card');
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const xc = rect.width / 2;
      const yc = rect.height / 2;
      
      const angleX = (yc - y) / 15; // Max 10 deg tilt
      const angleY = (x - xc) / 15;
      
      gsap.to(card, {
        rotationX: angleX,
        rotationY: angleY,
        transformPerspective: 800,
        ease: 'power2.out',
        duration: 0.5,
        overwrite: 'auto'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotationX: 0,
        rotationY: 0,
        ease: 'power2.out',
        duration: 0.5,
        overwrite: 'auto'
      });
    });
  });
}
