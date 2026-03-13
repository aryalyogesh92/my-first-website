document.addEventListener('DOMContentLoaded', () => {
    // Smooth scrolling for navigation is handled by CSS scroll-behavior: smooth

    // Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const sections = document.querySelectorAll('.section-title, .about-content, .skill-card, .contact p, .btn');
    
    // Add initial style for animation
    const style = document.createElement('style');
    style.innerHTML = `
        .fade-in-hidden {
            opacity: 0;
            transform: translateY(20px);
            transition: opacity 0.6s ease-out, transform 0.6s ease-out;
        }
        .fade-in {
            opacity: 1;
            transform: translateY(0);
        }
    `;
    document.head.appendChild(style);

    sections.forEach(section => {
        section.classList.add('fade-in-hidden');
        observer.observe(section);
    });

    console.log('Portfolio script loaded successfully');
});
