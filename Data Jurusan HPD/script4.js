document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburger');
    const navbar = document.querySelector('.navbar');

    // Toggle class 'active' pada navbar saat hamburger diklik
    hamburger.addEventListener('click', () => {
        navbar.classList.toggle('active');
    });

    // Optional: Menutup menu saat link diklik (khusus untuk mobile)
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            // Cek apakah layar adalah mobile (lebar < 768px)
            if (window.innerWidth <= 768) {
                navbar.classList.remove('active');
            }
        });
    });
});

/* Animasi muncul saat scroll */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
});

document.querySelectorAll(".nav1, .header1, .card1, .card2, .card3, .card4, .card5").forEach(el => {
  el.style.opacity = 0;
  el.style.transform = "translateY(20px)";
  el.style.transition = "1s";
  observer.observe(el);
});



