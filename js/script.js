// ════════════ LPK TEKNIK PERDANA — SCRIPTS ════════════

// Mobile navigation toggle
document.getElementById('hamburger').addEventListener('click', function () {
  document.getElementById('navLinks').classList.toggle('active');
});
document.querySelectorAll('.nav-links a').forEach(function (link) {
  link.addEventListener('click', function () {
    document.getElementById('navLinks').classList.remove('active');
  });
});

// Navbar shadow on scroll
window.addEventListener('scroll', function () {
  var nav = document.getElementById('navbar');
  nav.style.boxShadow = window.scrollY > 50 ? '0 2px 20px rgba(11,29,58,.08)' : 'none';
});

// Scroll reveal animation
var observer = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add('visible');
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);
document.querySelectorAll('.reveal').forEach(function (el) {
  observer.observe(el);
});

// Form submission → WhatsApp redirect with form data
document.getElementById('submitBtn').addEventListener('click', function (e) {
  e.preventDefault();
  var nama = document.getElementById('fNama').value;
  var hp = document.getElementById('fHp').value;
  var email = document.getElementById('fEmail').value;
  var program = document.getElementById('fProgram').value;
  var pesan = document.getElementById('fPesan').value;

  var text = 'Halo LPK Teknik Perdana, saya ingin mendaftar pelatihan.%0A%0A';
  if (nama) text += 'Nama: ' + encodeURIComponent(nama) + '%0A';
  if (hp) text += 'HP: ' + encodeURIComponent(hp) + '%0A';
  if (email) text += 'Email: ' + encodeURIComponent(email) + '%0A';
  if (program) text += 'Program: ' + encodeURIComponent(program) + '%0A';
  if (pesan) text += 'Pesan: ' + encodeURIComponent(pesan) + '%0A';

  window.open('https://wa.me/6289527990578?text=' + text, '_blank');
});
