document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar background and active link logic
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('#navbar a[href^="#"]');

    window.addEventListener('scroll', () => {
        // Change navbar appearance on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-md');
        } else {
            navbar.classList.remove('shadow-md');
        }

        // Highlight active link based on scroll position
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('nav-link-active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('nav-link-active');
            }
        });
    });

    // Intersection Observer for Reveal Animations
    const revealOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Animate once
            }
        });
    }, revealOptions);

    const revealElements = document.querySelectorAll('.reveal-up, .reveal-left');
    revealElements.forEach(el => revealObserver.observe(el));

    // Intersection Observer for Language Progress Bars
    const progressOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.5 
    };

    const progressObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const bar = entry.target;
                const width = bar.getAttribute('data-width');
                bar.style.width = width;
                observer.unobserve(bar);
            }
        });
    }, progressOptions);

    const progressBars = document.querySelectorAll('.lang-progress');
    progressBars.forEach(bar => progressObserver.observe(bar));
});
