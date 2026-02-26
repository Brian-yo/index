// 1. Efek Klik Tombol Pesan
document.getElementById('btnPesan').addEventListener('click', function() {
    alert('Terima kasih! Kami akan mengarahkan Anda ke formulir pemesanan.');
    window.location.href = '#kontak';
});

// 2. Validasi Formulir Kontak
document.getElementById('formKontak').addEventListener('submit', function(e) {
    e.preventDefault();
    const nama = this.querySelectorAll('input')[0].value;
    
    if(nama) {
        alert(`Halo ${nama}, pesan Anda telah terkirim!`);
        this.reset();
    }
});

// 3. Efek Fade-In saat Scroll
const observerOptions = { threshold: 0.2 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, observerOptions);

document.querySelectorAll('section').forEach(section => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "all 0.6s ease-out";
    observer.observe(section);
});