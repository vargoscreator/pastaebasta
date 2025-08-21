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

    const images = document.querySelectorAll(".hero__image img");
    let current = 0;
    function showImage(index) {
        images[index].style.opacity = 1;
        images[index].style.transform = "translate(-50%, -50%) scale(1)";
    }
    function hideImage(index) {
        images[index].style.opacity = 0;
        images[index].style.transform = "translate(-50%, -50%) scale(0.8)";
    }
    function nextImage() {
        hideImage(current);
        current = (current + 1) % images.length;
        setTimeout(() => {
            showImage(current);
        }, 1800);
    }
    setTimeout(() => {
        showImage(current);
        setInterval(() => {
            nextImage();
        }, 6000);

    }, 100);

});