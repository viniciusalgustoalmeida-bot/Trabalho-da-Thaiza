const campoSenha = document.getElementById("campo-senha");

const botaoDiminuir = document.getElementById("diminuir");
const botaoAumentar = document.getElementById("aumentar");

const textoQuantidade = document.getElementById("quantidade-caracteres");

const checkboxMaiusculas = document.getElementById("maiusculas");
const checkboxMinusculas = document.getElementById("minusculas");
const checkboxNumeros = document.getElementById("numeros");
const checkboxSimbolos = document.getElementById("simbolos");

const botaoGerar = document.querySelector(".botao-gerar");
const botaoCopiar = document.getElementById("copiar-senha");

const barraForca = document.querySelector(".barra-forca");
const textoForca = document.querySelector(".texto-forca");

let quantidadeCaracteres = 12;

const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const minusculas = "abcdefghijklmnopqrstuvwxyz";
const numeros = "0123456789";
const simbolos = "!@#$%&*()-_=+[]{}<>?/";

function atualizarQuantidade() {
    textoQuantidade.textContent = quantidadeCaracteres;
}

botaoDiminuir.addEventListener("click", () => {
    if (quantidadeCaracteres > 4) {
        quantidadeCaracteres--;
        atualizarQuantidade();
        gerarSenha();
    }
});

botaoAumentar.addEventListener("click", () => {
    if (quantidadeCaracteres < 50) {
        quantidadeCaracteres++;
        atualizarQuantidade();
        gerarSenha();
    }
});

function gerarSenha() {
    let caracteres = "";

    if (checkboxMaiusculas.checked) caracteres += maiusculas;
    if (checkboxMinusculas.checked) caracteres += minusculas;
    if (checkboxNumeros.checked) caracteres += numeros;
    if (checkboxSimbolos.checked) caracteres += simbolos;

    if (caracteres === "") {
        campoSenha.value = "Selecione uma opção";
        return;
    }

    let senha = "";

    for (let i = 0; i < quantidadeCaracteres; i++) {
        const indiceAleatorio = Math.floor(Math.random() * caracteres.length);
        senha += caracteres[indiceAleatorio];
    }

    campoSenha.value = senha;

    atualizarForca();
}

function atualizarForca() {
    let pontos = 0;

    if (quantidadeCaracteres >= 8) pontos++;
    if (quantidadeCaracteres >= 12) pontos++;

    if (checkboxMaiusculas.checked) pontos++;
    if (checkboxMinusculas.checked) pontos++;
    if (checkboxNumeros.checked) pontos++;
    if (checkboxSimbolos.checked) pontos++;

    if (pontos <= 3) {
        barraForca.style.width = "33%";
        barraForca.style.backgroundColor = "#ff4d4d";
        textoForca.textContent = "Fraca";
    }
    else if (pontos <= 5) {
        barraForca.style.width = "66%";
        barraForca.style.backgroundColor = "#ffb84d";
        textoForca.textContent = "Média";
    }
    else {
        barraForca.style.width = "100%";
        barraForca.style.backgroundColor = "#a855f7";
        textoForca.textContent = "Forte";
    }
}

botaoGerar.addEventListener("click", gerarSenha);

botaoCopiar.addEventListener("click", async () => {
    try {
        await navigator.clipboard.writeText(campoSenha.value);

        botaoCopiar.textContent = "✅ Copiado!";

        setTimeout(() => {
            botaoCopiar.textContent = "📋 Copiar";
        }, 2000);

    } catch {
        alert("Não foi possível copiar a senha.");
    }
});

checkboxMaiusculas.addEventListener("change", gerarSenha);
checkboxMinusculas.addEventListener("change", gerarSenha);
checkboxNumeros.addEventListener("change", gerarSenha);
checkboxSimbolos.addEventListener("change", gerarSenha);

atualizarQuantidade();
gerarSenha();