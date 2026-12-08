// ========================================
// BLOCO 03 — DIGITAL PRECISION
// ========================================

(() => {

    const section = document.querySelector(
        ".technology-section"
    );

    if (!section) return;

    const technologies = {

        scan: {
            index: "TECHNOLOGY / 01",
            mode: "DIGITAL SCANNING",
            image: "assets/scanner.webp",
            alt: "Escaneamento odontológico digital",
            title: "Cada detalhe, digitalizado.",
            description:
                "O escaneamento intraoral permite capturar digitalmente a anatomia dentária, auxiliando no planejamento do tratamento.",
            specs: [
                "Captura digital",
                "Modelagem tridimensional",
                "Planejamento personalizado"
            ]
        },

        ct: {
            index: "TECHNOLOGY / 02",
            mode: "3D TOMOGRAPHY",
            image: "assets/tomografia.webp",
            alt: "Tomografia odontológica tridimensional",
            title: "Além do que os olhos veem.",
            description:
                "A tomografia computadorizada permite visualizar estruturas ósseas em três dimensões, auxiliando na avaliação anatômica.",
            specs: [
                "Imagem volumétrica",
                "Avaliação óssea",
                "Análise anatômica"
            ]
        },

        plan: {
            index: "TECHNOLOGY / 03",
            mode: "DIGITAL PLANNING",
            image: "assets/planejamento.webp",
            alt: "Planejamento virtual de implantes dentários",
            title: "Precisão desde o planejamento.",
            description:
                "O planejamento virtual auxilia na definição do posicionamento dos implantes, considerando as características individuais do paciente.",
            specs: [
                "Simulação virtual",
                "Planejamento cirúrgico",
                "Personalização do tratamento"
            ]
        }

    };

    const order = ["scan", "ct", "plan"];

    const tabs = section.querySelectorAll(".tech-tab");

    const image = section.querySelector("#tech-image");

    const progress = section.querySelector(
        "#tech-progress-bar"
    );

    const next = section.querySelector("#tech-next");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let current = "scan";
    let transitionTimer;
    let progressAnimation;

    // Pré-carregamento das imagens

    Object.values(technologies).forEach(tech => {

        const preload = new Image();

        preload.src = tech.image;

    });

    // Atualizar tecnologia

    function changeTechnology(key) {

        const data = technologies[key];

        if (!data) return;

        current = key;

        clearTimeout(transitionTimer);

        if (progressAnimation) {
            progressAnimation.cancel();
        }

        tabs.forEach(tab => {

            const active = tab.dataset.tech === key;

            tab.classList.toggle("active", active);

            tab.setAttribute(
                "aria-pressed",
                String(active)
            );

        });

        section.querySelector("#tech-index")
            .textContent = data.index;

        section.querySelector("#tech-mode")
            .textContent = data.mode;

        section.querySelector("#tech-title")
            .textContent = data.title;

        section.querySelector("#tech-description")
            .textContent = data.description;

        section.querySelector("#tech-spec-one")
            .textContent = data.specs[0];

        section.querySelector("#tech-spec-two")
            .textContent = data.specs[1];

        section.querySelector("#tech-spec-three")
            .textContent = data.specs[2];

        // Transição visual

        image.classList.add("changing");

        transitionTimer = setTimeout(() => {

            image.src = data.image;
            image.alt = data.alt;

            image.classList.remove("changing");

        }, reducedMotion ? 0 : 250);

        // Animação decorativa do progresso

        if (!reducedMotion) {

            progressAnimation = progress.animate(
                [
                    { transform: "scaleX(0)" },
                    { transform: "scaleX(1)" }
                ],
                {
                    duration: 850,
                    easing: "ease-out"
                }
            );

        }

    }

    // Botões superiores

    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            changeTechnology(tab.dataset.tech);

        });

    });

    // Próxima tecnologia

    next.addEventListener("click", () => {

        const index = order.indexOf(current);

        const nextIndex = (index + 1) % order.length;

        changeTechnology(order[nextIndex]);

    });

    console.log(
        "THEO VALEN — Digital Precision carregado."
    );

})();
