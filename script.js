// Variabel untuk menyimpan angka rahasia
let secretNumber;
// Array untuk menyimpan riwayat tebakan
let guesses = [];
// Batas jumlah tebakan (opsional, bisa dihilangkan)
const MAX_GUESSES = 10; 

// Mendapatkan elemen-elemen dari HTML
const guessInput = document.getElementById('guessInput');
const guessButton = document.getElementById('guessButton');
const message = document.getElementById('message');
const guessesDisplay = document.getElementById('guesses');
const resetButton = document.getElementById('resetButton');

/**
 * Fungsi untuk memulai atau mengatur ulang game.
 */
function initializeGame() {
    // 1. Menghasilkan angka rahasia antara 1 dan 100
    // Math.random() menghasilkan [0, 1), dikalikan 100 menjadi [0, 100)
    // Ditambah 1 menjadi [1, 101), dan dibulatkan ke bawah menjadi [1, 100]
    secretNumber = Math.floor(Math.random() * 100) + 1;
    
    // 2. Mengatur ulang variabel dan tampilan
    guesses = [];
    guessesDisplay.textContent = 'Belum ada';
    message.textContent = '';
    guessInput.value = '';
    
    // 3. Mengaktifkan kembali input dan tombol tebak
    guessInput.disabled = false;
    guessButton.disabled = false;
    resetButton.style.display = 'none'; // Sembunyikan tombol reset
    
    console.log('Angka Rahasia (untuk debugging): ' + secretNumber);
}

/**
 * Fungsi utama untuk memproses tebakan pengguna.
 */
function checkGuess() {
    // Mengambil nilai input dan mengubahnya menjadi integer
    const userGuess = parseInt(guessInput.value);
    
    // Validasi input
    if (isNaN(userGuess) || userGuess < 1 || userGuess > 100) {
        message.textContent = '🛑 Mohon masukkan angka yang valid antara 1 dan 100.';
        return; // Hentikan fungsi jika input tidak valid
    }

    // Menambahkan tebakan ke riwayat
    guesses.push(userGuess);
    
    // Mengupdate tampilan riwayat tebakan
    guessesDisplay.textContent = guesses.join(', ');

    // Logika Perbandingan
    if (userGuess === secretNumber) {
        // KONDISI MENANG
        message.textContent = `🎉 SELAMAT! Anda benar! Angkanya adalah ${secretNumber}. Anda menebak dalam ${guesses.length} kali.`;
        message.style.color = '#28a745';
        endGame();
    } else if (guesses.length >= MAX_GUESSES) {
        // KONDISI KALAH (Mencapai batas tebakan)
        message.textContent = `❌ GAME OVER! Anda kehabisan tebakan. Angka rahasia adalah ${secretNumber}.`;
        message.style.color = '#dc3545';
        endGame();
    } else if (userGuess < secretNumber) {
        // KONDISI TERLALU RENDAH
        message.textContent = '⬆️ Terlalu rendah! Coba lagi.';
        message.style.color = '#ffc107';
    } else {
        // KONDISI TERLALU TINGGI
        message.textContent = '⬇️ Terlalu tinggi! Coba lagi.';
        message.style.color = '#ffc107';
    }

    // Membersihkan input untuk tebakan berikutnya
    guessInput.value = '';
    // Fokuskan kembali ke input agar pengguna bisa langsung mengetik
    guessInput.focus(); 
}

/**
 * Fungsi yang dipanggil ketika game berakhir (Menang atau Kalah).
 */
function endGame() {
    guessInput.disabled = true;
    guessButton.disabled = true;
    resetButton.style.display = 'block'; // Tampilkan tombol reset
}


// --- Event Listeners (Menghubungkan fungsi dengan aksi pengguna) ---

// 1. Tombol Tebak
guessButton.addEventListener('click', checkGuess);

// 2. Enter di Input
// Memungkinkan pengguna menekan 'Enter' di kolom input untuk menebak
guessInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        checkGuess();
    }
});

// 3. Tombol Reset
resetButton.addEventListener('click', initializeGame);

// Mulai game saat halaman dimuat
initializeGame();