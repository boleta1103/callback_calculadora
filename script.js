function calcular(operacao, callback) {
  let n1 = parseFloat(document.getElementById("n1").value);
  let n2 = parseFloat(document.getElementById("n2").value);
  let resultado;

  switch (operacao) {
    case '+':
      resultado = n1 + n2;
      break;
    case '-':
      resultado = n1 - n2;
      break;
    case '*':
      resultado = n1 * n2;
      break;
    case '/':
      resultado = n2 !== 0 ? n1 / n2 : "Erro: divisão por zero";
      break;
  }

  if (typeof callback === "function"){
    callback(resultado)
  }
}
function mostrarResultado(valor) {
  document.getElementById("resultado").innerText = "Resultado: " + valor;
}
