const formulario = document.getElementById("formulario");
const campo = document.getElementById("numero");
const mensagem = document.getElementById("mensagem");
const titulo = document.getElementById("titulo");
const lista = document.getElementById("tabuada");

function gerarTabuada(valor) {
  const numero = Number(valor);

  // Limpa o resultado anterior
  mensagem.textContent = "";
  titulo.textContent = "";
  lista.innerHTML = "";

  // Aceita apenas números inteiros de 1 a 10
  if (!Number.isInteger(numero) || numero < 1 || numero > 10) {
    mensagem.textContent = "Número inválido. Digite um número inteiro de 1 a 10.";
    return;
  }

  titulo.textContent = "Tabuada do " + numero;

  // Estrutura de repetição For: multiplicadores de 1 a 10
  for (let i = 1; i <= 10; i++) {
    const linha = document.createElement("li");
    linha.innerHTML = `${numero} &times; ${i} = <strong>${numero * i}</strong>`;
    lista.appendChild(linha);
  }
}

// Gera uma nova tabuada pelo botão ou pela tecla Enter
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  gerarTabuada(campo.value);
});

// Caixa de mensagem exibida ao abrir a página
window.addEventListener("load", function () {
  setTimeout(function () {
    const resposta = prompt("Insira um número entre 1 e 10:");
    if (resposta !== null) {
      campo.value = resposta;
      gerarTabuada(resposta);
    }
  }, 100);
});