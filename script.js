let senhaSecreta = Math.floor(Math.random() * 50) + 1;
let tentativas = 0;
let limiteTentativas = 7;

function tentarAbrir() {
  let campo = document.getElementById("campo-numero");
  let mensagem = document.getElementById("mensagem");
  let infoTentativas = document.getElementById("info-tentativas");
  let chute = Number(campo.value);

  // Não deixa digitar menor que 1 ou maior que 50
  if (campo.value === "" || chute < 1 || chute > 50) {
    mensagem.innerText = "Digite um número entre 1 e 50!";
    mensagem.style.color = "#ffc107";
    campo.value = "";
    return;
  }

  tentativas++;
  let restantes = limiteTentativas - tentativas;
  infoTentativas.innerText = "Tentativas restantes: " + restantes;

  // Alerta quando faltam 2 tentativas
  if (restantes <= 2 && restantes > 0) {
    infoTentativas.classList.add("alerta");
  }

  // Acertou a senha
  if (chute === senhaSecreta) {
    mensagem.innerText = "Senha correta!";
    mensagem.style.color = "#28a745";

    // Troca imagem, cor e anima o cofre
    let img = document.getElementById("imagem-cofre");
    img.src = "imagens/cofre-aberto.png";
    img.classList.add("girar");
    document.getElementById("caixa").classList.add("aberto");

    // Mostra a caixa suspensa (overview)
    document.getElementById("titulo-overview").innerText = "Cofre desbloqueado!";
    document.getElementById("texto-overview").innerText = "Você acertou em " + tentativas + " tentativa(s).";
    document.getElementById("overview").style.display = "flex";

    travarJogo();
    return;
  }

  // Acabaram as 7 tentativas
  if (restantes === 0) {
    mensagem.innerText = "Suas tentativas acabaram! A senha era " + senhaSecreta + ".";
    mensagem.style.color = "#dc3545";
    travarJogo();
    return;
  }

  // Dicas de maior ou menor
  if (senhaSecreta > chute) {
    mensagem.innerText = "A senha é maior!";
    mensagem.style.color = "#ffffff";
  } else {
    mensagem.innerText = "A senha é menor!";
    mensagem.style.color = "#ffffff";
  }

  campo.value = "";
  campo.focus();
}

function travarJogo() {
  document.getElementById("campo-numero").disabled = true;
  document.getElementById("btn-abrir").disabled = true;
}

function reiniciarJogo() {
  senhaSecreta = Math.floor(Math.random() * 50) + 1;
  tentativas = 0;

  let campo = document.getElementById("campo-numero");
  campo.value = "";
  campo.disabled = false;

  document.getElementById("btn-abrir").disabled = false;
  document.getElementById("mensagem").innerText = "Digite um número para começar.";
  document.getElementById("mensagem").style.color = "#ffffff";

  let infoTentativas = document.getElementById("info-tentativas");
  infoTentativas.innerText = "Tentativas restantes: 7";
  infoTentativas.classList.remove("alerta");

  let img = document.getElementById("imagem-cofre");
  img.src = "imagens/cofre-fechado.png";
  img.classList.remove("girar");

  document.getElementById("caixa").classList.remove("aberto");
  document.getElementById("overview").style.display = "none";
}