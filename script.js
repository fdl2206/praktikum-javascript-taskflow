const btnNav = document.querySelector('.btn-nav'); // yang salah adalah bagian .btn-nav sebelumnya adalah .btn-nav-salah soalnya classnya beda.

btnNav.addEventListener('click', function(e) {
  e.preventDefault();
  alert('Selamat datang di TaskFlow!');
});


const heading = document.getElementById('hero-heading'); // bagian ini error gara gara id nya belum ditambahin di html

heading.innerText = 'TaskFlow – Solusi Tim Modern';


const cards = document.querySelectorAll('.feature-card'); // class nya type harusnya feature-card tanpa s

let total = 0;
for (let i = 0; i < cards.length; i++) { // error soalnya hitungan index mulai dari 0 jadi harus pake < bukan <=
  total++;
}

console.log('Jumlah fitur: ' + total);


const btnCoba = document.querySelector('.btn-primary');

btnCoba.addEventListener('click', function() {
  const originalText = btnCoba.innerText;
  const originalColor = btnCoba.style.backgroundColor;

  btnCoba.innerText = 'Mendaftar...';
  btnCoba.style.backgroundColor = '#94a3b8';

  setTimeout(function() {
    btnCoba.innerText = originalText;
    btnCoba.style.backgroundColor = originalColor;
  }, 2000);
});


const allCards = document.querySelectorAll('.feature-card');

allCards.forEach(card => {
  card.addEventListener('click', function() {
    allCards.forEach(item => item.classList.remove('active'));
    
    this.classList.add('active');
  });
});

const inputReview = document.getElementById('review-input');
const btnReview = document.getElementById('review-btn');
const msgReview = document.getElementById('review-msg');

btnReview.addEventListener('click', function() {
  const value = inputReview.value.trim();

  if (value === "") {
    msgReview.innerText = 'Ulasan tidak boleh kosong.';
    msgReview.style.color = '#ef4444';
  } else if (value.length < 10) {
    msgReview.innerText = 'Ulasan terlalu singkat. Minimal 10 karakter.';
    msgReview.style.color = '#f97316';
  } else {
    msgReview.innerText = 'Ulasan berhasil dikirim! Terima kasih.';
    msgReview.style.color = '#22c55e';
    inputReview.value = '';
  }
});