
// ========================================
// BLOCO 04 — THE PATIENT JOURNEY
// ========================================

(() => {

    const section = document.querySelector(
        ".journey-section"
    );

    if (!section) return;

    const timeline = section.querySelector(
        ".journey-timeline"
    );

    const progress = section.querySelector(
        "#journey-progress"
    );

    const steps = section.querySelectorAll(
        ".journey-step"
    );

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!timeline || !progress) return;

    if ("IntersectionObserver" in window && !reducedMotion) {

        section.classList.add("journey-ready");

        const observer = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add(
                            "active"
                        );

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.15
            }
        );

        steps.forEach(step => observer.observe(step));

    } else {

        steps.forEach(step => {
            step.classList.add("active");
        });

    }

    // PROGRESSO DA LINHA LUMINOSA

    let ticking = false;

    function updateJourney() {

        const rect = timeline.getBoundingClientRect();

        const viewport = window.innerHeight;

        const trigger = viewport * 0.65;

        const distance = trigger - rect.top;

        const percentage = Math.max(
            0,
            Math.min(
                100,
                distance / Math.max(rect.height, 1) * 100
            )
        );

        progress.style.height = `${percentage}%`;

        ticking = false;

    }

    function requestUpdate() {

        if (!ticking) {

            ticking = true;

            requestAnimationFrame(updateJourney);

        }

    }

    window.addEventListener(
        "scroll",
        requestUpdate,
        { passive: true }
    );

    window.addEventListener(
        "resize",
        requestUpdate
    );

    updateJourney();

    console.log(
        "THEO VALEN — Patient Journey carregado."
    );

})();
