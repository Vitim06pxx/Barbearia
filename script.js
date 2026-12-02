
// MENU MOBILE

const menuToggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    const menuAberto = nav.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", menuAberto);
    menuToggle.setAttribute(
    "aria-label",
    menuAberto ? "Fechar menu" : "Abrir menu"
);
});


// FECHAR MENU AO CLICAR EM UM LINK

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach((link) => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Abrir menu");
    });
});


// ATUALIZAR ANO AUTOMATICAMENTE NO RODAPÉ

const currentYear = document.getElementById("current-year");

currentYear.textContent = new Date().getFullYear();


// ANIMAÇÕES AO ROLAR A PÁGINA

const elementosReveal = document.querySelectorAll(".reveal");

const prefereMovimentoReduzido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (prefereMovimentoReduzido) {
    elementosReveal.forEach((elemento) => {
        elemento.classList.add("active");
    });
} else {
    const observer = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("active");
                observer.unobserve(entrada.target);
            }
        });
    }, {
        threshold: 0.15
    });

    elementosReveal.forEach((elemento) => {
        observer.observe(elemento);
    });
}

// PERSONALIZAR MENSAGEM DO WHATSAPP POR SERVIÇO

const cardsServicos = document.querySelectorAll(".service-card");
const botaoWhatsApp = document.querySelector(".whatsapp-button");
const secaoAgendamento = document.querySelector("#agendamento");

const numeroWhatsApp = "551199999999";

cardsServicos.forEach((card) => {
    card.addEventListener("click", (event) => {
        event.preventDefault();

        const linkServico = card.querySelector(".service-price");
        const servico = linkServico.dataset.servico;

        const mensagem = `Olá! Gostaria de agendar ${servico}.`;
        botaoWhatsApp.href =
            `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensagem)}`;

        secaoAgendamento.scrollIntoView({
            behavior: prefereMovimentoReduzido ? "auto" : "smooth"
        });
    });
});