
// ========================================
// BLOCO 05 — SMILE TRANSFORMATION
// ========================================

(() => {

    const comparator = document.getElementById(
        "smile-comparator"
    );

    const range = document.getElementById(
        "smile-range"
    );

    const reset = document.getElementById(
        "smile-reset"
    );

    if (!comparator || !range || !reset) return;

    let animationFrame;

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function updatePosition(value) {

        const position = Math.max(
            0,
            Math.min(100, Number(value))
        );

        comparator.style.setProperty(
            "--position",
            `${position}%`
        );

        range.value = position;

    }

    // INTERAÇÃO COM O COMPARADOR

    range.addEventListener("input", () => {

        cancelAnimationFrame(animationFrame);

        updatePosition(range.value);

    });

    // RESTAURAR POSIÇÃO CENTRAL

    reset.addEventListener("click", () => {

        cancelAnimationFrame(animationFrame);

        if (reducedMotion) {

            updatePosition(50);

            return;

        }

        const initial = Number(range.value);

        const target = 50;

        const duration = 450;

        const start = performance.now();

        function animate(time) {

            const progress = Math.min(
                (time - start) / duration,
                1
            );

            const easing =
                1 - Math.pow(1 - progress, 3);

            const value =
                initial + (target - initial) * easing;

            updatePosition(value);

            if (progress < 1) {

                animationFrame =
                    requestAnimationFrame(animate);

            }

        }

        animationFrame =
            requestAnimationFrame(animate);

    });

    // POSIÇÃO INICIAL

    updatePosition(50);

    console.log(
        "THEO VALEN — Smile Transformation carregado."
    );

})();
