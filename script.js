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
        // scrollHeight = scrollWrap.getBoundingClientRect().height;
        // body.style.height = Math.floor(scrollHeight) + "px";
        
        // targetY = window.scrollY;
        // // Lerp formula
        // currentY = lerp(currentY, targetY, ease);
        
        // // Apply transform to the wrapper
        // scrollWrap.style.transform = `translate3d(0, -${currentY}px, 0)`;
        
        // requestAnimationFrame(updateScroll);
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

    /* 4. Smart Sticky Header */
    const headerWrapper = document.getElementById('smart-header-wrapper');
    const mainHeader = document.getElementById('main-header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            headerWrapper.classList.remove('header-hidden');
            mainHeader.classList.remove('glass');
            return;
        }
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            // Scrolling down
            headerWrapper.classList.add('header-hidden');
        } else if (currentScroll < lastScroll) {
            // Scrolling up
            headerWrapper.classList.remove('header-hidden');
            mainHeader.classList.add('glass');
        }
        
        lastScroll = currentScroll;
    });

    /* 5. Cart Drawer Logic */
    const cartToggle = document.getElementById('cart-toggle');
    const closeCart = document.getElementById('closeCart');
    const cartDrawer = document.getElementById('cartDrawer');
    const cartOverlay = document.getElementById('cartOverlay');

    function openCart(e) {
        if(e) e.preventDefault();
        cartDrawer.classList.add('active');
        cartOverlay.classList.add('active');
        // We handle body scroll manually or let smooth wrapper handle it
    }

    function closeCartDrawer() {
        cartDrawer.classList.remove('active');
        cartOverlay.classList.remove('active');
    }

    if(cartToggle) cartToggle.addEventListener('click', openCart);
    if(closeCart) closeCart.addEventListener('click', closeCartDrawer);
    if(cartOverlay) cartOverlay.addEventListener('click', closeCartDrawer);

    /* 6. Luxury Custom Cursor */
    const cursor = document.getElementById('customCursor');
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    });

    const hoverElements = document.querySelectorAll('a, button, .mega-item, .grid-item');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
        });
    });

    /* 7. Perfect Fit Quiz */
    const quizFloatingBtn = document.getElementById('quizFloatingBtn');
    const quizOverlay = document.getElementById('quizOverlay');
    const closeQuizBtn = document.getElementById('closeQuiz');

    if(quizFloatingBtn) {
        quizFloatingBtn.addEventListener('click', () => {
            quizOverlay.classList.add('active');
            // Reset to step 1
            document.querySelectorAll('.quiz-step').forEach(el => el.classList.remove('active'));
            document.getElementById('step1').classList.add('active');
        });
    }
    if(closeQuizBtn) {
        closeQuizBtn.addEventListener('click', () => {
            quizOverlay.classList.remove('active');
        });
    }

    // Global function for inline onclick handler in HTML
    window.nextQuizStep = function(stepId) {
        document.querySelectorAll('.quiz-step').forEach(el => el.classList.remove('active'));
        document.getElementById(stepId).classList.add('active');
    };

    /* 8. GSAP ScrollTrigger & Parallax */
    /*
    if (typeof gsap !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        // Background transition when reaching Kid's Collection
        const collections = document.querySelectorAll('.collection-section');
        if (collections.length >= 3) {
            const kidsCollection = collections[2]; // Index 2 is Kid's
            gsap.to("body", {
                backgroundColor: "#eef2ec", // Very subtle pastel green
                scrollTrigger: {
                    trigger: kidsCollection,
                    start: "top center",
                    end: "bottom center",
                    scrub: true
                }
            });
        }

        // Parallax on all grid images
        gsap.utils.toArray('.grid-item img').forEach(img => {
            gsap.to(img, {
                yPercent: 15,
                ease: "none",
                scrollTrigger: {
                    trigger: img.parentElement,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        });
    }
    */

    /* 9. Hybrid 3D Hero Parallax (Mouse Move) */
    const hybridHero = document.getElementById('hybridHero');
    const heroBgText = document.getElementById('heroBgText');
    const heroSneaker = document.getElementById('heroFloatingSneaker');

    if (hybridHero && heroBgText && heroSneaker) {
        hybridHero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const xPos = (clientX / window.innerWidth) - 0.5;
            const yPos = (clientY / window.innerHeight) - 0.5;

            // Shift sneaker slightly in opposite direction for 3D depth
            gsap.to(heroSneaker, {
                x: -xPos * 80,
                y: -yPos * 50,
                ease: "power2.out",
                duration: 1
            });
        });

        hybridHero.addEventListener('mouseleave', () => {
            // Reset to center
            gsap.to(heroSneaker, {
                x: 0,
                y: 0,
                ease: "power3.out",
                duration: 1.5
            });
        });
    }
});
