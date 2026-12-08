
// ========================================
// BLOCO 07 — APPOINTMENT SYSTEM
// ========================================

(() => {

    const form = document.getElementById("contact-form");

    if (!form) return;

    // CONFIGURE O WHATSAPP REAL DO PROFISSIONAL
    const WHATSAPP = "";

    const steps = form.querySelectorAll(".contact-step");

    const progress = document.getElementById(
        "contact-progress-bar"
    );

    const stepText = document.getElementById("contact-step");
    const percent = document.getElementById("contact-percent");
    const error = document.getElementById("contact-error");

    const name = document.getElementById("contact-name");
    const phone = document.getElementById("contact-phone");
    const consent = document.getElementById("contact-consent");

    let currentStep = 1;

    // EXIBIR ETAPA

    function showStep(number) {

        currentStep = number;

        steps.forEach(step => {

            const active =
                Number(step.dataset.step) === number;

            step.hidden = !active;

            step.classList.toggle("active", active);

        });

        const percentage = [0, 50, 100][number - 1];

        progress.style.width = `${percentage}%`;

        percent.textContent = `${percentage}%`;

        stepText.textContent =
            `ETAPA 0${number} / 03`;

        error.textContent = "";

        if (number === 3) {

            document.getElementById(
                "summary-name"
            ).textContent = name.value.trim();

            document.getElementById(
                "summary-phone"
            ).textContent = phone.value;

            document.getElementById(
                "summary-treatment"
            ).textContent = getTreatment();

        }

    }

    // TRATAMENTO SELECIONADO

    function getTreatment() {

        return form.querySelector(
            'input[name="treatment"]:checked'
        )?.value || "";

    }

    // VALIDAÇÃO

    function validateStep() {

        error.textContent = "";

        if (currentStep === 1 && !getTreatment()) {

            error.textContent =
                "Selecione uma opção para continuar.";

            return false;

        }

        if (currentStep === 2) {

            if (name.value.trim().length < 3) {

                error.textContent =
                    "Informe seu nome.";

                name.focus();

                return false;

            }

            const digits = phone.value.replace(/\D/g, "");

            if (!/^\d{10,11}$/.test(digits)) {

                error.textContent =
                    "Informe um telefone válido com DDD.";

                phone.focus();

                return false;

            }

        }

        return true;

    }

    // AVANÇAR

    form.querySelectorAll(".contact-next").forEach(button => {

        button.addEventListener("click", () => {

            if (validateStep() && currentStep < 3) {

                showStep(currentStep + 1);

            }

        });

    });

    // VOLTAR

    form.querySelectorAll(".contact-back").forEach(button => {

        button.addEventListener("click", () => {

            if (currentStep > 1) {

                showStep(currentStep - 1);

            }

        });

    });

    // MÁSCARA DO TELEFONE

    phone.addEventListener("input", () => {

        let value = phone.value
            .replace(/\D/g, "")
            .slice(0, 11);

        if (value.length > 10) {

            value = value.replace(
                /^(\d{2})(\d{5})(\d{4})$/,
                "($1) $2-$3"
            );

        } else if (value.length > 6) {

            value = value.replace(
                /^(\d{2})(\d{4})(\d{1,4})$/,
                "($1) $2-$3"
            );

        } else if (value.length > 2) {

            value = value.replace(
                /^(\d{2})(\d+)$/,
                "($1) $2"
            );

        }

        phone.value = value;

    });

    // ENVIAR PARA WHATSAPP

    form.addEventListener("submit", event => {

        event.preventDefault();

        if (currentStep < 3) {

            if (validateStep()) {

                showStep(currentStep + 1);

            }

            return;

        }

        if (!consent.checked) {

            error.textContent =
                "Confirme o compartilhamento dos dados.";

            return;

        }

        if (!/^\d{12,13}$/.test(WHATSAPP)) {

            error.textContent =
                "WhatsApp ainda não configurado. Projeto demonstrativo.";

            return;

        }

        const message = [
            "Olá! Gostaria de solicitar uma avaliação.",
            "",
            `Nome: ${name.value.trim()}`,
            `Telefone: ${phone.value}`,
            `Interesse: ${getTreatment()}`,
            "",
            "Contato realizado pelo site."
        ].join("\n");

        const url =
            `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`;

        window.location.href = url;

    });

    // FAQ — APENAS UMA PERGUNTA ABERTA

    const questions = document.querySelectorAll(
        ".contact-faq details"
    );

    questions.forEach(question => {

        question.addEventListener("toggle", () => {

            if (!question.open) return;

            questions.forEach(other => {

                if (other !== question) {

                    other.open = false;

                }

            });

        });

    });

    // ANO AUTOMÁTICO

    const year = document.getElementById("dental-year");

    if (year) {

        year.textContent = new Date().getFullYear();

    }

    showStep(1);

    console.log("THEO VALEN — Appointment System carregado.");

})();
