document.addEventListener('DOMContentLoaded', function () {
    // Obtiene la ruta de la página actual, por ejemplo: "/index.html"
    const currentPage = window.location.pathname.split('/').pop();

    // Selecciona todos los enlaces dentro de la lista con id "main-nav"
    const navLinks = document.querySelectorAll('#main-nav li a');

    navLinks.forEach(link => {
        const linkPage = link.getAttribute('href').split('/').pop();

        // Si el href del enlace coincide con la página actual, añade la clase 'active'
        if (linkPage === currentPage || (currentPage === '' && linkPage === 'index.html')) {
            link.classList.add('active');
        }
    });
});
