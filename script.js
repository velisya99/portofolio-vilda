// Toggle Dark Mode / Light Mode
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    // Sebagai contoh dasar, ini hanya mengganti warna background konten.
    // Pada project asli, kamu bisa menambahkan class .dark-mode ke body 
    // dan mengaturnya di CSS.
    
    if (icon.classList.contains('fa-moon')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
        body.style.setProperty('--bg-light', '#0a0a23');
        body.style.setProperty('--card-bg', '#1a1a3a');
        body.style.setProperty('--text-dark', '#e6d5ff');
        body.style.setProperty('--border-color', '#3a3a7a');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
        body.style.setProperty('--bg-light', '#f8f4ff');
        body.style.setProperty('--card-bg', '#ede7ff');
        body.style.setProperty('--text-dark', '#4a2e6b');
        body.style.setProperty('--border-color', '#d1c4e9');
    }
});