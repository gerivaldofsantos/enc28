// ==========================================
// ATIVIDADE 1 — EVENTOS BÁSICOS DE CLIQUE
// ==========================================

const botaoAdicionar = document.getElementById("btnAdicionar");
const mensagemDiv = document.getElementById("mensagemConfirmacao");
const detalhesDiv = document.getElementById("detalhesProduto");
const contadorDisplay = document.getElementById("quantidadeProduto");

const botaoAumentar = document.getElementById("btnAumentar");
const botaoDiminuir = document.getElementById("btnDiminuir");
const botaoLimpar = document.getElementById("btnLimparCarrinho");

let quantidade = 1;
let totalItens = 0;
const precoProduto = 49.90;

function atualizarCarrinho() {
    document.getElementById("totalItens").textContent = totalItens;
    document.getElementById("subtotal").textContent =
        (totalItens * precoProduto).toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL"
        });
}

botaoAdicionar.addEventListener("click", function() {
    console.log("Botão Adicionar clicado!");
    mensagemDiv.textContent = "Produto adicionado ao carrinho!";
    totalItens += quantidade;
    atualizarCarrinho();
});

document.getElementById("btnVerDetalhes").addEventListener("click", function() {
    const infoExtra = document.querySelector(".info-extra");

    if (infoExtra.style.display === "none") {
        infoExtra.style.display = "block";
    } else {
        infoExtra.style.display = "none";
    }
});

botaoAumentar.addEventListener("click", function() {
    quantidade++;
    contadorDisplay.textContent = quantidade;
});

botaoDiminuir.addEventListener("click", function() {
    if (quantidade > 1) {
        quantidade--;
        contadorDisplay.textContent = quantidade;
    }
});

botaoLimpar.addEventListener("click", function() {
    if (confirm("Deseja realmente limpar o carrinho?")) {
        totalItens = 0;
        atualizarCarrinho();
        mensagemDiv.textContent = "Carrinho limpo!";
    }
});


// ==========================================
// ATIVIDADE 2 — EVENTOS DE MOUSE
// ==========================================

const imgProduto = document.getElementById("imgProdutoPrincipal");
// Salva o caminho da imagem original
const srcOriginal = imgProduto.src;
// Pega o caminho da imagem alternativa do atributo data-alt-src
const srcAlternativo = imgProduto.dataset.altSrc;

imgProduto.addEventListener("mouseenter", function() {
    imgProduto.src = srcAlternativo;
});

imgProduto.addEventListener("mouseleave", function() {
    imgProduto.src = srcOriginal;
});

const areaProduto = document.getElementById("areaProdutoExemplo");
const infoExtra = areaProduto.querySelector(".info-extra");

areaProduto.addEventListener("mouseenter", function() {
    infoExtra.style.display = "block";
});

areaProduto.addEventListener("mouseleave", function() {
    infoExtra.style.display = "none";
});


// ==========================================
// ATIVIDADE 3 — FORMULÁRIO E VALIDAÇÃO
// ==========================================

const emailInput = document.getElementById("email");
const senhaInput = document.getElementById("senha");
const formCadastro = document.getElementById("formCadastro");
const erroEmail = document.getElementById("erroEmail");
const forcaSenha = document.getElementById("forcaSenha");

emailInput.addEventListener("input", function() {
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailInput.value === "" || formatoEmail.test(emailInput.value)) {
        erroEmail.textContent = "";
        erroEmail.classList.remove("visivel");
    } else {
        erroEmail.textContent = "Digite um email válido.";
        erroEmail.classList.add("visivel");
    }
});

senhaInput.addEventListener("input", function() {
    const senha = senhaInput.value;
    let pontos = 0;

    if (senha.length >= 8) pontos++;
    if (/[A-Z]/.test(senha)) pontos++;
    if (/[0-9]/.test(senha)) pontos++;
    if (/[^A-Za-z0-9]/.test(senha)) pontos++;

    if (senha.length === 0) {
        forcaSenha.textContent = "";
        forcaSenha.classList.remove("visivel");
    } else {
        const niveis = ["Fraca", "Fraca", "Média", "Forte", "Forte"];
        forcaSenha.textContent = "Força da senha: " + niveis[pontos];
        forcaSenha.classList.add("visivel");
    }
});

formCadastro.addEventListener("submit", function(event) {
    event.preventDefault();

    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const emailValido = formatoEmail.test(emailInput.value);
    const senhaValida = senhaInput.value.length >= 8;

    if (!emailValido || !senhaValida) {
        document.getElementById("resultadoCadastro").textContent =
            "Verifique o email e informe uma senha com pelo menos 8 caracteres.";
        return;
    }

    document.getElementById("resultadoCadastro").textContent =
        "Cadastro validado com sucesso!";
});


// ==========================================
// ATIVIDADE 4 — EVENTOS DE TECLADO
// ==========================================

// Campo de busca e filtro de produtos
const campoBusca = document.getElementById("campoBusca");
const produtosBusca = document.querySelectorAll(".produto-item");

campoBusca.addEventListener("input", function() {
    const pesquisa = campoBusca.value.toLowerCase();

    produtosBusca.forEach(function(produto) {
        const nomeProduto = produto.textContent.toLowerCase();
        produto.style.display = nomeProduto.includes(pesquisa) ? "block" : "none";
    });
});

// Contador de caracteres
const campoMensagem = document.getElementById("campoMensagem");
const contadorCaracteres = document.getElementById("contadorCaracteres");
const limiteCaracteres = 200;

campoMensagem.addEventListener("input", function() {
    contadorCaracteres.textContent = limiteCaracteres - campoMensagem.value.length;
});

// Evento keyup: informa a tecla pressionada/solta
campoBusca.addEventListener("keyup", function(event) {
    console.log("Tecla solta:", event.key);
    console.log("Código da tecla:", event.code);
});

// Atalho global Ctrl + Enter
document.addEventListener("keydown", function(event) {
    if (event.ctrlKey && event.key === "Enter") {
        console.log("Ctrl + Enter pressionado!");
        botaoAdicionar.click();
    }
});

// Navegação da galeria por setas do teclado
const galeriaProdutos = document.getElementById("galeriaProdutos");
const imagensGaleria = document.querySelectorAll(".produto-galeria");
let indiceGaleria = 0;

function mostrarImagem(indice) {
    imagensGaleria.forEach(function(imagem) {
        imagem.style.display = "none";
    });

    imagensGaleria[indice].style.display = "block";
    indiceGaleria = indice;
}

document.getElementById("btnAnterior").addEventListener("click", function() {
    const novoIndice = (indiceGaleria - 1 + imagensGaleria.length) % imagensGaleria.length;
    mostrarImagem(novoIndice);
});

document.getElementById("btnProximo").addEventListener("click", function() {
    const novoIndice = (indiceGaleria + 1) % imagensGaleria.length;
    mostrarImagem(novoIndice);
});

galeriaProdutos.addEventListener("keydown", function(event) {
    if (event.key === "ArrowRight") {
        mostrarImagem((indiceGaleria + 1) % imagensGaleria.length);
    } else if (event.key === "ArrowLeft") {
        mostrarImagem((indiceGaleria - 1 + imagensGaleria.length) % imagensGaleria.length);
    }
});


// ==========================================
// ATIVIDADE 5 — PROJETO INTEGRADO / CHECKOUT
// ==========================================

const formCheckout = document.getElementById("formCheckout");

formCheckout.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nomeCliente").value.trim();
    const email = document.getElementById("emailCheckout").value.trim();
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nome === "" || !formatoEmail.test(email)) {
        document.getElementById("resultadoCheckout").textContent =
            "Preencha o nome e informe um email válido.";
        return;
    }

    document.getElementById("resultadoCheckout").textContent =
        "Pedido registrado para " + nome + "!";
});
