const mobileMenu = document.getElementById('mobileMenu');
const menuButton = document.getElementById('menuButton');
const closeBtn = document.getElementById('closeBtn');

menuButton.addEventListener('click', () => {
    mobileMenu.classList.add('active');
});

closeBtn.addEventListener('click', () => {
    mobileMenu.classList.remove('active');
});