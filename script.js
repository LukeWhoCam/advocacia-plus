const areas = document.querySelector(".areas");
const controle = areas?.querySelector("button");
const submenu = document.getElementById("especialidades");

if (controle && submenu) {
    function definirAberto(aberto) {
        controle.setAttribute("aria-expanded", String(aberto));
        submenu.hidden = !aberto;
    }

    controle.hidden = false;
    controle.addEventListener("click", () => definirAberto(submenu.hidden));

    document.addEventListener("click", (evento) => {
        if (!submenu.hidden && !controle.contains(evento.target)) definirAberto(false);
    });

    document.addEventListener("focusin", (evento) => {
        if (!submenu.hidden && !areas.contains(evento.target)) definirAberto(false);
    });

    document.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape" && !submenu.hidden) {
            definirAberto(false);
            controle.focus();
        }
    });
}

document.getElementById("whatsapp-demo")?.addEventListener("click", () => {
    const aviso = document.getElementById("aviso-whatsapp");
    if (aviso) aviso.textContent = "Este site é demonstrativo. Nenhuma conversa foi iniciada.";
});

const elementos = document.querySelectorAll(".animar");
if (elementos.length && "IntersectionObserver" in window &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observador = new IntersectionObserver((entradas) => {
        for (const entrada of entradas) {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("visivel");
                observador.unobserve(entrada.target);
            }
        }
    });

    elementos.forEach((elemento) => observador.observe(elemento));
    document.documentElement.classList.add("js-ativo");
}

// Sem suporte a dialog, os links continuam abrindo os arquivos locais.
const dialogo = document.getElementById("ampliacao");
const fotos = dialogo ? document.querySelectorAll(".fotos a") : [];

if (dialogo?.showModal && fotos.length) {
    const imagem = new Image();
    dialogo.querySelector(".foto-grande").append(imagem);
    let atual = 0;

    function mostrarFoto(indice) {
        atual = (indice + fotos.length) % fotos.length;
        const foto = fotos[atual];
        imagem.alt = foto.querySelector("img").alt;
        imagem.src = foto.href;
        const legenda = foto.querySelector("span").firstChild.textContent.trim();
        dialogo.querySelector("[role=status]").textContent = fotos.length === 1
            ? legenda : `${atual + 1} de ${fotos.length} · ${legenda}`;
    }

    fotos.forEach((foto, indice) => {
        foto.setAttribute("aria-haspopup", "dialog");
        foto.addEventListener("click", (evento) => {
            if (evento.ctrlKey || evento.metaKey || evento.shiftKey || evento.altKey) return;
            evento.preventDefault();
            mostrarFoto(indice);
            dialogo.showModal();
        });
    });

    dialogo.querySelectorAll("[data-passo]").forEach((botao) => {
        botao.hidden = fotos.length < 2;
        botao.addEventListener("click", () => mostrarFoto(atual + Number(botao.dataset.passo)));
    });

    dialogo.addEventListener("keydown", (evento) => {
        if (fotos.length < 2) return;
        if (evento.key === "ArrowRight") mostrarFoto(atual + 1);
        if (evento.key === "ArrowLeft") mostrarFoto(atual - 1);
    });
}
