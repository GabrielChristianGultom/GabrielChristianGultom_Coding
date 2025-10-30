document.addEventListener('DOMContentLoaded', function() {
    // 1. Dapatkan semua elemen yang dibutuhkan
    const tombolDukung = document.getElementById('tombol-dukung');
    const tombolCekJadwal = document.getElementById('cek-jadwal');
    const tombolGantiMoto = document.getElementById('ganti-moto');
    const heroTitle = document.getElementById('hero-title');
    const pesanDukungan = document.getElementById('pesan-dukungan');

    // Array moto yang akan diganti secara bergantian
    const motos = [
        "JAYALAH TERUS GARUDA!",
        "INDONESIA BISA!",
        "BERSATU KITA KUAT",
        "MERAH PUTIH DI DADAKU!"
    ];
    let motoIndex = motos.findIndex(m => m === heroTitle.textContent); // Dapatkan indeks awal

    // --- Logika Interaksi ---

    // A. Tombol Utama: Kirimkan Dukungan
    tombolDukung.addEventListener('click', function(event) {
        event.preventDefault(); 
        const nama = prompt("Masukkan nama Anda untuk mengirimkan dukungan:");
        if (nama && nama.trim() !== "") {
            pesanDukungan.textContent = `Terima kasih, ${nama.trim()}! Dukunganmu membakar semangat Garuda! 🦅`;
        } else {
            pesanDukungan.textContent = "Dukunganmu penting bagi Timnas!";
        }
    });

    // B. Tombol Aksi: Cek Jadwal Berikutnya
    tombolCekJadwal.addEventListener('click', function() {
        // Tampilkan notifikasi jadwal
        alert("Pertandingan berikutnya: Indonesia vs Thailand, 15 November 2025, Pukul 19.30 WIB!");
    });

    // C. Tombol Aksi: Ganti Moto Header
    tombolGantiMoto.addEventListener('click', function() {
        // Ganti moto secara berurutan
        motoIndex = (motoIndex + 1) % motos.length;
        heroTitle.textContent = motos[motoIndex];
        
        // Opsional: berikan sedikit efek visual
        heroTitle.style.opacity = 0;
        setTimeout(() => {
            heroTitle.style.opacity = 1;
            heroTitle.style.transition = 'opacity 0.5s';
        }, 50);
    });

});