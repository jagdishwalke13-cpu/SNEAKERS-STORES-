document.addEventListener('DOMContentLoaded', () => {
    /* 1. Preloader Animation */
    const preloader = document.getElementById('preloader');
    
    // Hold for 0.8s then slide up
    setTimeout(() => {
        preloader.classList.add('hide-preloader');
        
        // Remove from DOM after animation completes
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 1200);
    }, 1500); // 1.5s initial hold/fade in

    /* 2. Vanilla Intersection Observer (Reveal on Scroll) */
    const revealElements = document.querySelectorAll('.grid-item, .collection-section .section-header');
    
    const revealOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const revealOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return;
            } else {
                entry.target.classList.add('reveal');
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);
    
    revealElements.forEach(el => {
        revealOnScroll.observe(el);
    });

    /* 3. Lightweight Vanilla Momentum Scroll (Lerp) */
    const body = document.body;
    const scrollWrap = document.getElementById('smooth-content');
    
    // Set the body height to the scroll wrapper height to enable native scrollbar
    let scrollHeight = scrollWrap.getBoundingClientRect().height;
    body.style.height = Math.floor(scrollHeight) + "px";
    
    let currentY = 0;
    let targetY = 0;
    const ease = 0.08; // Inertia factor
    
    function updateScroll() {
        // Calculate new height on resize or dynamic content load
        scrollHeight = scrollWrap.getBoundingClientRect().height;
        body.style.height = Math.floor(scrollHeight) + "px";
        
        targetY = window.scrollY;
        // Lerp formula
        currentY = lerp(currentY, targetY, ease);
        
        // Apply transform to the wrapper
        scrollWrap.style.transform = `translate3d(0, -${currentY}px, 0)`;
        
        requestAnimationFrame(updateScroll);
    }
    
    function lerp(start, end, factor) {
        return start + (end - start) * factor;
    }
    
    // Start loop
    requestAnimationFrame(updateScroll);
    
    // Handle window resize to recalculate height
    window.addEventListener('resize', () => {
        scrollHeight = scrollWrap.getBoundingClientRect().height;
        body.style.height = Math.floor(scrollHeight) + "px";
    });
});
