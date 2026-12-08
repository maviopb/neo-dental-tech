
// =========================================
// BLOCO 06 — BEHIND THE SCIENCE
// =========================================

(() => {

    const section = document.querySelector(
        ".specialist-section"
    );

    if (!section) return;

    const portrait = section.querySelector(
        "#specialist-portrait"
    );

    const buttons = section.querySelectorAll(
        ".specialist-value"
    );

    const detail = section.querySelector(
        ".specialist-detail"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    // =====================================
    // CONTEÚDO DOS CARDS
    // =====================================

    const values = {

        science: {

            label: "01 / SCIENCE",

            title:
                "Conhecimento que orienta decisões.",

            text:
                "Planejamento individualizado, fundamentado no conhecimento científico e na avaliação clínica."

        },

        technology: {

            label: "02 / TECHNOLOGY",

            title:
                "Inovação com propósito.",

            text:
                "Recursos digitais que auxiliam na compreensão da anatomia e no planejamento das etapas do tratamento."

        },

        human: {

            label: "03 / HUMAN EXPERIENCE",

            title:
                "Cada sorriso tem uma história.",

            text:
                "Escuta, atenção e respeito às necessidades individuais, colocando o paciente no centro do cuidado."

        }

    };

    let detailAnimation;

    buttons.forEach(button => {

        button.addEventListener("click", () => {

            const data = values[button.dataset.value];

            if (!data) return;

            buttons.forEach(item => {

                const active = item === button;

                item.classList.toggle("active", active);

                item.setAttribute(
                    "aria-pressed",
                    String(active)
                );

            });

            section.querySelector(
                "#specialist-detail-label"
            ).textContent = data.label;

            section.querySelector(
                "#specialist-detail-title"
            ).textContent = data.title;

            section.querySelector(
                "#specialist-detail-text"
            ).textContent = data.text;

            if (!reducedMotion && detail.animate) {

                if (detailAnimation) {
                    detailAnimation.cancel();
                }

                detailAnimation = detail.animate(

                    [
                        {
                            opacity: 0,
                            transform: "translateX(10px)"
                        },
                        {
                            opacity: 1,
                            transform: "translateX(0)"
                        }
                    ],

                    {
                        duration: 350,
                        easing: "ease-out"
                    }

                );

            }

        });

    });

    // =====================================
    // EFEITO DE PROFUNDIDADE E ILUMINAÇÃO
    // =====================================

    const hasMouse = window.matchMedia(
        "(hover: hover) and (pointer: fine)"
    ).matches;

    if (portrait && hasMouse && !reducedMotion) {

        portrait.addEventListener("pointermove", event => {

            const rect = portrait.getBoundingClientRect();

            const x =
                (event.clientX - rect.left) / rect.width;

            const y =
                (event.clientY - rect.top) / rect.height;

            portrait.style.setProperty(
                "--mouse-x",
                `${x * 100}%`
            );

            portrait.style.setProperty(
                "--mouse-y",
                `${y * 100}%`
            );

            portrait.style.setProperty(
                "--move-x",
                `${(x - 0.5) * 18}px`
            );

            portrait.style.setProperty(
                "--move-y",
                `${(y - 0.5) * 12}px`
            );

        });

        portrait.addEventListener("pointerleave", () => {

            portrait.style.setProperty("--mouse-x", "50%");
            portrait.style.setProperty("--mouse-y", "50%");
            portrait.style.setProperty("--move-x", "0px");
            portrait.style.setProperty("--move-y", "0px");

        });

    }

    // =====================================
    // ANIMAÇÃO DURANTE A ROLAGEM
    // =====================================

    if ("IntersectionObserver" in window && !reducedMotion) {

        section.classList.add("specialist-ready");

        const observer = new IntersectionObserver(

            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        section.classList.add(
                            "specialist-visible"
                        );

                        observer.disconnect();

                    }

                });

            },

            {
                threshold: 0.1
            }

        );

        observer.observe(
            section.querySelector(".specialist-layout")
        );

    }

    console.log(
        "THEO VALEN — Behind the Science carregado."
    );

})();
