// =========================================================
// Portfólio de Quetlelin Andrade · Interações em JavaScript
// =========================================================

// 1) Ano atual no rodapé (atualiza-se sozinho todos os anos)
const anoAtual = document.querySelector("#ano-atual");
anoAtual.textContent = new Date().getFullYear();

// 2) Botão "voltar ao topo": só aparece depois de descer 400 px
const botaoTopo = document.querySelector("#btn-topo");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        botaoTopo.classList.add("visivel");
    } else {
        botaoTopo.classList.remove("visivel");
    }
});

// 3) No telemóvel, fechar o menu depois de clicar num link
const linksMenu = document.querySelectorAll("#menu-principal .nav-link");
const menu = document.querySelector("#menu-principal");

linksMenu.forEach(function (link) {
    link.addEventListener("click", function () {
        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});

// 4) Validação do formulário de contacto
const formulario = document.querySelector("#form-contacto");
const resposta = document.querySelector("#resposta-form");

formulario.addEventListener("submit", function (evento) {
    // Impede o envio normal (a página não tem servidor para receber a mensagem)
    evento.preventDefault();

    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const mensagem = document.querySelector("#mensagem").value.trim();

    if (nome === "" || email === "" || mensagem === "") {
        resposta.textContent = "Por favor, preencha todos os campos.";
        resposta.className = "mt-3 erro";
    } else if (!email.includes("@")) {
        resposta.textContent = "Indique um e-mail válido.";
        resposta.className = "mt-3 erro";
    } else {
        resposta.textContent = "Obrigada, " + nome + "! A sua mensagem foi registada.";
        resposta.className = "mt-3 sucesso";
        formulario.reset();
    }
});
