console.log('Welcome to kjsnow.github.io');

// Add a subtle scroll effect for the navbar
window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) {
        nav.style.padding = '15px 0';
    } else {
        nav.style.padding = '20px 0';
    }
});
