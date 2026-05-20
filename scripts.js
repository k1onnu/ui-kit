document.addEventListener('DOMContentLoaded', function() {
    const burgerBtn = document.getElementById('burgerBtn');
    const menuList = document.getElementById('menuList');
    const navbar = document.querySelector('.navbar');
    
    if (burgerBtn && menuList) {
        burgerBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            menuList.classList.toggle('navbar__menu--open');
        });
        
        const links = menuList.querySelectorAll('.navbar__link');
        links.forEach(link => {
            link.addEventListener('click', () => {
                menuList.classList.remove('navbar__menu--open');
            });
        });
        
        document.addEventListener('click', (e) => {
            if (navbar && !navbar.contains(e.target)) {
                menuList.classList.remove('navbar__menu--open');
            }
        });
    }
});