document.addEventListener('DOMContentLoaded', () => {
    
    const scrollContainer = document.querySelector('.scroll-container');
    const parallaxElements = document.querySelectorAll('.parallax-element');
    const tiltElements = document.querySelectorAll('.tilt-element');

    // ----------------------------------------------------
    // 1. 3D Parallax Scroll Effect
    // ----------------------------------------------------
    let scrollPos = 0;

    function onScroll() {
        scrollPos = scrollContainer.scrollTop;
        
        parallaxElements.forEach(el => {
            const speed = parseFloat(el.getAttribute('data-speed')) || 0;
            const baseZ = parseFloat(el.getAttribute('data-z')) || 0;
            const baseRotate = parseFloat(el.getAttribute('data-rotate')) || 0;
            
            // Calculate movement
            // Moving in Y (up/down) and Z (depth) based on scroll
            const yMove = scrollPos * speed * -0.5;
            const zMove = baseZ + (scrollPos * speed * 0.2);
            
            // Subtle rotation change as you scroll
            const rotateX = scrollPos * 0.02 * speed;
            const rotateY = baseRotate + (scrollPos * 0.01);
            
            el.style.transform = `translate3d(0, ${yMove}px, ${zMove}px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        requestAnimationFrame(() => {}); // Keeps it smooth if needed later
    }

    // Initialize positions
    onScroll();
    scrollContainer.addEventListener('scroll', () => requestAnimationFrame(onScroll));


    // ----------------------------------------------------
    // 2. 3D Hover Tilt Effect (Glassmorphism Cards)
    // ----------------------------------------------------
    tiltElements.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            
            // Calculate mouse position relative to the center of the card
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            // Sensitivity multiplier (higher = more rotation)
            const multiplier = 20; 
            
            const xRotate = (-y / rect.height) * multiplier;
            const yRotate = (x / rect.width) * multiplier;
            
            card.style.transform = `perspective(1000px) rotateX(${xRotate}deg) rotateY(${yRotate}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            // Reset to default smooth
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

});
