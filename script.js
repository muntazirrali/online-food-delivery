// ===== MOBILE MENU =====
function toggleMenu() {
  const nav = document.getElementById('navLinks');
  nav.classList.toggle('open');
}

// Close menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// ===== NAVBAR SCROLL EFFECT =====
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.08)';
  } else {
    navbar.style.boxShadow = 'none';
  }
});

// ===== MENU FILTER =====
function filterMenu(category, btn) {
  // Update active button
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  // Filter cards
  const cards = document.querySelectorAll('#menuGrid .food-card');
  cards.forEach(card => {
    if (category === 'all' || card.dataset.cat === category) {
      card.style.display = 'block';
      card.style.animation = 'fadeInUp 0.4s ease';
    } else {
      card.style.display = 'none';
    }
  });
}

// ===== ADD TO CART =====
function addToCart(btn) {
  const toast = document.getElementById('cartToast');
  if (toast) {
    toast.style.display = 'flex';
    toast.style.alignItems = 'center';
    toast.style.gap = '10px';
    setTimeout(() => { toast.style.display = 'none'; }, 2500);
  }
  btn.innerHTML = '<i class="fas fa-check"></i>';
  btn.style.background = '#4caf50';
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-plus"></i>';
    btn.style.background = 'var(--primary)';
  }, 2000);
}

// ===== ORDER TRACKING =====
function trackOrder() {
  const input = document.getElementById('orderInput');
  const progress = document.getElementById('orderProgress');
  const initial = document.getElementById('initialState');

  if (!input || !input.value.trim()) {
    input.style.borderColor = 'var(--primary)';
    input.placeholder = 'Please enter an order ID!';
    return;
  }

  if (progress && initial) {
    initial.style.display = 'none';
    progress.style.display = 'block';
    progress.style.animation = 'fadeInUp 0.5s ease';
  }
}

// Allow Enter key for tracking
const trackInput = document.getElementById('orderInput');
if (trackInput) {
  trackInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') trackOrder();
  });
}

// ===== CONTACT FORM =====
function submitForm() {
  const name = document.getElementById('contactName');
  const email = document.getElementById('contactEmail');
  const msg = document.getElementById('contactMsg');
  const success = document.getElementById('successMsg');

  if (!name || !name.value.trim()) {
    alert('Please enter your name.');
    return;
  }
  if (!email || !email.value.trim()) {
    alert('Please enter your email.');
    return;
  }
  if (!msg || !msg.value.trim()) {
    alert('Please write a message.');
    return;
  }

  // Show success message
  if (success) {
    success.style.display = 'block';
    success.style.animation = 'fadeInUp 0.4s ease';
  }

  // Clear form
  if (name) name.value = '';
  if (email) email.value = '';
  if (msg) msg.value = '';
  const phone = document.getElementById('contactPhone');
  const subject = document.getElementById('contactSubject');
  if (phone) phone.value = '';
  if (subject) subject.selectedIndex = 0;

  setTimeout(() => {
    if (success) success.style.display = 'none';
  }, 5000);
}

// ===== FAQ TOGGLE =====
function toggleFaq(item) {
  const answer = item.querySelector('p');
  const icon = item.querySelector('i');
  const isOpen = answer.style.display === 'block';

  // Close all
  document.querySelectorAll('.faq-item p').forEach(p => p.style.display = 'none');
  document.querySelectorAll('.faq-item i').forEach(i => i.style.transform = 'rotate(0deg)');

  if (!isOpen) {
    answer.style.display = 'block';
    icon.style.transform = 'rotate(180deg)';
    item.style.borderColor = 'var(--primary)';
  } else {
    item.style.borderColor = 'var(--border)';
  }
}

// ===== SCROLL ANIMATIONS =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.food-card, .step-card, .team-card, .value-card, .cat-card, .info-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease, border-color 0.3s, box-shadow 0.3s';
  observer.observe(el);
});
