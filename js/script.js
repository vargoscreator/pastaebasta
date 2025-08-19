resizeHeight()
function resizeHeight(){
  let vh = window.innerHeight * 0.01;
  document.documentElement.style.setProperty('--vh', `${vh}px`);
}
window.addEventListener('resize', () => {
  resizeHeight()
});

document.addEventListener('DOMContentLoaded', function () {

    gsap.registerPlugin(ScrollTrigger);
    const mainTl = gsap.timeline();
    mainTl.to(".hero__title span span", { 
        opacity: 1,
        y: 0,
        rotateX: 0,
        transformPerspective: 1000,
        stagger: 0.075,
        duration: 0.6
    });

    mainTl.fromTo(".hero__descr", 
        { opacity: 0, y: 20 }, 
        { opacity: 1, y: 0, duration: 1, ease: "power2.out" }
    );

    mainTl.from(".footer p, .footer a", {
        y: 50, 
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.2
    });

    ScrollTrigger.batch(".header__menu ul li a", {
        onEnter: (elements, triggers) => {
            const tl = gsap.timeline({ ease: "power1.out" });
            tl.to(".header__menu ul li a span", {
                opacity: 1,
                y: 0,
                rotateX: 0,
                transformPerspective: 1000,
                duration: 0.3,
                stagger: 0.03
            });
        },
        once: true
    });

    gsap.from(".hero__logo", {
        x: -400,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });

    gsap.from(".hero__btn", {
        x: 400,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out"
    });

    const heroImages = document.querySelectorAll(".hero__image img");
    const heroImage = document.querySelector(".hero__image");
    let current = 0;
    gsap.set(heroImages, { opacity: 0 });
    gsap.set(heroImages[0], { opacity: 1 });
    function showNextImage() {
        const prev = heroImages[current];
        current = (current + 1) % heroImages.length;
        const next = heroImages[current];
        const tl = gsap.timeline();
        tl.to(heroImage, {
            scale: 0.9,
            opacity: 0,
            duration: 1.5,
            ease: "power2.inOut",
            onComplete: () => {
                gsap.set(prev, { opacity: 0 });
                gsap.set(next, { opacity: 1 });
            }
        });
        tl.to(heroImage, {
            scale: 1,
            opacity: 1,
            duration: 1.5,
            ease: "power2.inOut"
        });
    }
    let sliderInterval;
    function startSlider() {
        setTimeout(() => {
            showNextImage();
            sliderInterval = setInterval(showNextImage, 5000);
        }, 2000);
    }
    gsap.fromTo(heroImage,
        { scale: 0.5, opacity: 0 },
        { scale: 1, opacity: 1, duration: 1.8, ease: "power2.out", onComplete: startSlider }
    );
});