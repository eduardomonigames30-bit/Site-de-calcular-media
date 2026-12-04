function botaoclicado() {
  const valores = {
    MB: 4,
    B: 3,
    R: 2,
    I: 1
  };

  const mencao1 = document.getElementById("mencao1").value;
  const mencao2 = document.getElementById("mencao2").value;
  const mencao3 = document.getElementById("mencao3").value;
  const mencao4 = document.getElementById("mencao4").value;
  const mencao5 = document.getElementById("mencao5").value;
  const mencao6 = document.getElementById("mencao6").value;

  const mencoes = [mencao1, mencao2, mencao3, mencao4, mencao5, mencao6];

  let soma = 0;
  let quantidadeValida = 0;

  for (const mencao of mencoes) {
    if (mencao === "") {
      alert("Selecione todas as menções antes de calcular.");
      return;
    }

    if (mencao === "NF") {
      continue;
    }

    soma += valores[mencao];
    quantidadeValida++;
  }

  if (quantidadeValida === 0) {
    alert("Nenhuma menção válida foi selecionada.");
    return;
  }

  const media = soma / quantidadeValida;

  let conceito;

  if (media >= 3.5) {
    conceito = "MB";
  } else if (media >= 2.5) {
    conceito = "B";
  } else if (media >= 1.5) {
    conceito = "R";
  } else {
    conceito = "I";
  }

sessionStorage.setItem("media", media.toFixed(2));
sessionStorage.setItem("conceito", conceito);

window.open("index2.html");
}