/* ==================================================
   VISÃO OCULTA
   JavaScript principal
================================================== */


/* ==================================================
   MENU MOBILE
================================================== */

const menuButton =
    document.getElementById("menuButton");

const nav =
    document.getElementById("nav");


if (menuButton && nav) {

    menuButton.addEventListener(
        "click",
        () => {

            nav.classList.toggle("active");

            const aberto =
                nav.classList.contains("active");

            menuButton.setAttribute(
                "aria-expanded",
                aberto
            );

            menuButton.setAttribute(
                "aria-label",
                aberto
                    ? "Fechar menu"
                    : "Abrir menu"
            );

        }
    );


    /* Fecha o menu ao clicar em um link */

    const navLinks =
        nav.querySelectorAll("a");


    navLinks.forEach(link => {

        link.addEventListener(
            "click",
            () => {

                nav.classList.remove(
                    "active"
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.setAttribute(
                    "aria-label",
                    "Abrir menu"
                );

            }
        );

    });

}


/* ==================================================
   ANIMAÇÃO DOS ELEMENTOS
================================================== */

const elementos =
    document.querySelectorAll(
        ".hero-content, " +
        ".course-banner, " +
        ".access-content, " +
        ".vision-header, " +
        ".vision-card, " +
        ".vision-warning, " +
        ".braille-content, " +
        ".card, " +
        ".news-card"
    );


elementos.forEach(elemento => {

    elemento.classList.add("reveal");

});


/* ==================================================
   INTERSECTION OBSERVER
================================================== */

const observer =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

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

            });

        },

        {
            threshold: 0.15
        }

    );


elementos.forEach(elemento => {

    observer.observe(elemento);

});


/* ==================================================
   ANO AUTOMÁTICO
================================================== */

const year =
    document.getElementById("year");


if (year) {

    year.textContent =
        new Date().getFullYear();

}


/* ==================================================
   EFEITO DO HEADER AO ROLAR
================================================== */

const header =
    document.querySelector(".header");


if (header) {

    window.addEventListener(
        "scroll",
        () => {

            if (
                window.scrollY > 50
            ) {

                header.classList.add(
                    "scrolled"
                );

            } else {

                header.classList.remove(
                    "scrolled"
                );

            }

        }
    );

}


/* ==================================================
   FECHAR MENU AO REDIMENSIONAR
================================================== */

window.addEventListener(
    "resize",
    () => {

        if (
            window.innerWidth > 800
        ) {

            if (nav) {

                nav.classList.remove(
                    "active"
                );

            }

            if (menuButton) {

                menuButton.setAttribute(
                    "aria-expanded",
                    "false"
                );

                menuButton.setAttribute(
                    "aria-label",
                    "Abrir menu"
                );

            }

        }

    }
);


/* ==================================================
   LINKS "LER MAIS"
================================================== */

const newsLinks =
    document.querySelectorAll(
        ".news-card a"
    );


newsLinks.forEach(link => {

    link.addEventListener(
        "click",
        event => {

            event.preventDefault();

            alert(
                "Em breve teremos mais conteúdos para você!"
            );

        }
    );

});


/* ==================================================
   ACESSIBILIDADE - FOCO AO NAVEGAR
================================================== */

const internalLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


internalLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            const destino =
                link.getAttribute("href");

            if (
                destino &&
                destino !== "#"
            ) {

                const elemento =
                    document.querySelector(
                        destino
                    );

                if (elemento) {

                    setTimeout(
                        () => {

                            elemento.setAttribute(
                                "tabindex",
                                "-1"
                            );

                            elemento.focus({
                                preventScroll: true
                            });

                        },
                        500
                    );

                }

            }

        }
    );

});