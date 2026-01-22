document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.querySelector('.menu-btn');
    const navDrawer = document.querySelector('.nav-drawer');
    const closeBtn = document.querySelector('.close-btn');
    const navLinks = document.querySelectorAll('.nav-drawer a');

    // Drawer Toggle
    const toggleMenu = () => {
        navDrawer.classList.toggle('active');
        document.body.style.overflow = navDrawer.classList.contains('active') ? 'hidden' : 'auto';
    };

    menuBtn.addEventListener('click', toggleMenu);
    closeBtn.addEventListener('click', toggleMenu);

    // Close on link click
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navDrawer.classList.remove('active');
            document.body.style.overflow = 'auto';
        });
    });

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Video Behavior (Simplified if using native controls)
    const storeVideo = document.getElementById('storeVideo');
    if (storeVideo) {
        // Native controls handled by browser, we can add logic here if needed
    }
});
