/* =====================================================
   ROJEEB — INTERACTIONS
===================================================== */


/* =====================================================
   HEADER SCROLL EFFECT
===================================================== */

const header =
    document.querySelector(".site-header");


function handleHeaderScroll() {

    if (!header) return;


    if (window.scrollY > 30) {

        header.style.background =
            "rgba(7,17,31,.94)";

        header.style.boxShadow =
            "0 15px 45px rgba(0,0,0,.18)";

    } else {

        header.style.background =
            "rgba(7,17,31,.76)";

        header.style.boxShadow =
            "none";

    }

}


window.addEventListener(
    "scroll",
    handleHeaderScroll
);


handleHeaderScroll();



/* =====================================================
   REVEAL ON SCROLL
===================================================== */

const revealElements =
    document.querySelectorAll(
        ".directory-block, .council-section, .about-section"
    );


const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach(
                (entry) => {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                        observer.unobserve(
                            entry.target
                        );

                    }

                }
            );

        },
        {
            threshold: 0.12
        }
    );


revealElements.forEach(
    (element) => {

        element.style.opacity = "0";

        element.style.transform =
            "translateY(30px)";

        element.style.transition =
            "opacity .8s cubic-bezier(.2,.8,.2,1), transform .8s cubic-bezier(.2,.8,.2,1)";

        observer.observe(
            element
        );

    }
);



/* =====================================================
   REVEAL VISIBLE STATE
===================================================== */

const revealStyle =
    document.createElement("style");


revealStyle.textContent = `

    .directory-block.visible,
    .council-section.visible,
    .about-section.visible {

        opacity: 1 !important;

        transform:
            translateY(0) !important;

    }

`;


document.head.appendChild(
    revealStyle
);



/* =====================================================
   SMOOTH NAVIGATION
===================================================== */

document.querySelectorAll(
    'a[href^="#"]'
).forEach(
    (link) => {

        link.addEventListener(
            "click",
            function(event) {

                const targetId =
                    this.getAttribute("href");

                if (
                    !targetId ||
                    targetId === "#"
                ) {
                    return;
                }


                const target =
                    document.querySelector(
                        targetId
                    );


                if (!target) {
                    return;
                }


                event.preventDefault();


                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }
        );

    }
);



/* =====================================================
   CARD TILT — DESKTOP ONLY
===================================================== */

const tiltCards =
    document.querySelectorAll(
        ".mosque-card, .education-card, .restaurant-card"
    );


const isTouchDevice =
    window.matchMedia(
        "(hover: none)"
    ).matches;


if (!isTouchDevice) {

    tiltCards.forEach(
        (card) => {

            card.addEventListener(
                "mousemove",
                (event) => {

                    const rect =
                        card.getBoundingClientRect();


                    const x =
                        event.clientX -
                        rect.left;


                    const y =
                        event.clientY -
                        rect.top;


                    const centerX =
                        rect.width / 2;


                    const centerY =
                        rect.height / 2;


                    const rotateX =
                        ((y - centerY) /
                            centerY) *
                        -2;


                    const rotateY =
                        ((x - centerX) /
                            centerX) *
                        2;


                    card.style.transform =
                        `
                        perspective(800px)
                        rotateX(${rotateX}deg)
                        rotateY(${rotateY}deg)
                        translateY(-5px)
                        `;

                }
            );


            card.addEventListener(
                "mouseleave",
                () => {

                    card.style.transform =
                        "";

                }
            );

        }
    );

}



/* =====================================================
   PHONE LINKS
===================================================== */

document.querySelectorAll(
    'a[href^="tel:"]'
).forEach(
    (phoneLink) => {

        phoneLink.addEventListener(
            "click",
            () => {

                phoneLink.style.transform =
                    "scale(.97)";

                setTimeout(
                    () => {

                        phoneLink.style.transform =
                            "";

                    },
                    150
                );

            }
        );

    }
);



/* =====================================================
   EXTERNAL LINKS
===================================================== */

document.querySelectorAll(
    'a[target="_blank"]'
).forEach(
    (link) => {

        link.addEventListener(
            "click",
            () => {

                link.style.opacity =
                    ".7";

                setTimeout(
                    () => {

                        link.style.opacity =
                            "";

                    },
                    180
                );

            }
        );

    }
);



/* =====================================================
   HERO PARALLAX
===================================================== */

const heroVisual =
    document.querySelector(
        ".hero-visual"
    );


if (
    heroVisual &&
    !isTouchDevice
) {

    window.addEventListener(
        "mousemove",
        (event) => {

            const x =
                (event.clientX /
                    window.innerWidth -
                    .5) *
                10;


            const y =
                (event.clientY /
                    window.innerHeight -
                    .5) *
                10;


            heroVisual.style.transform =
                `
                translate3d(
                    ${x}px,
                    ${y}px,
                    0
                )
                `;

        }
    );

}



/* =====================================================
   CURRENT YEAR
===================================================== */

const year =
    new Date().getFullYear();


const footerCopy =
    document.querySelector(
        ".footer-copy"
    );


if (footerCopy) {

    footerCopy.textContent =
        `© ${year} دليل قرية روجيب`;

}