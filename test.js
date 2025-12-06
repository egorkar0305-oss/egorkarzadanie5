document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            console.log('Иконка нажата'); // Проверка работы события
            navLinks.classList.toggle('active');
        });
    } else {
        console.error('Элементы не найдены');
    }
});