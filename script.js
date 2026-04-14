// 1. Ambil Nama Tamu dari Parameter URL (?to=NamaTamu)
const urlParams = new URLSearchParams(window.location.search);
const namaTamu = urlParams.get('to');
if (namaTamu) {
    const elCover = document.getElementById('nama-tamu-cover');
    const elInput = document.getElementById('nama-tamu-input');
    if (elCover) elCover.innerText = namaTamu;
    if (elInput) elInput.value = namaTamu;
}

const lagu = document.getElementById('lagu');
const musicBtn = document.getElementById('music-control');
let isPlaying = false;

// 2. Fungsi Membuka Undangan (Animasi Cover Naik)
function bukaUndangan() {
    const cover = document.getElementById('cover');
    const mainContent = document.getElementById('main-content');

    // Geser cover ke atas
    if (cover) cover.style.transform = 'translateY(-100vh)';

    // Tampilkan isi dan tombol musik setelah jeda sebentar
    setTimeout(() => {
        if (mainContent) mainContent.style.display = 'block';
        document.body.classList.remove('no-scroll');
        if (musicBtn) musicBtn.style.display = 'flex';
    }, 500);

    // Putar audio secara otomatis
    if (lagu) {
        let playPromise = lagu.play();
        if (playPromise !== undefined) {
            playPromise.then(_ => { isPlaying = true; }).catch(error => {
                // Jika autoplay dicegah browser
                musicBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
                isPlaying = false;
            });
        }
    }
}

// 3. Kontrol Play/Pause Audio
function toggleMusic() {
    if (isPlaying) {
        lagu.pause();
        musicBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        isPlaying = false;
    } else {
        lagu.play();
        musicBtn.innerHTML = '<i class="fa-solid fa-compact-disc fa-spin"></i>';
        isPlaying = true;
    }
}

// 4. Animasi Fade-in & Pop-up Berulang (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        // Jika elemen masuk ke dalam layar
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        } else {
            // Jika elemen keluar layar, hapus class agar siap untuk animasi selanjutnya
            entry.target.classList.remove('active');
        }
    });
}, {
    threshold: 0.15, // Pemicu aktif ketika 15% elemen terlihat
    rootMargin: "0px 0px -50px 0px" // Batas bawah
});

document.querySelectorAll('.reveal').forEach((el) => {
    observer.observe(el);
});

// 5. Pencegah refresh form (Karena HTML murni)
function kirimUcapan(event) {
    event.preventDefault();
    alert("Pesan berhasil dikirim! (Mode Tampilan HTML - Data tidak disimpan ke database).");
}