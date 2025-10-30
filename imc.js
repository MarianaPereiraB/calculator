function calcular() {
    let altura = Number(document.getElementById('altura').value);
    let peso = Number(document.getElementById('peso').value);
    let resultText = document.getElementById('resultadoTexto');

    if (!altura || !peso || altura <= 0 || peso <= 0) {
        resultText.innerText = "Por favor, insira valores válidos de peso e altura.";
        return;
    }

    let imc = peso / (altura * altura);
    let classificacao = "";

    if (imc < 18.5) classificacao = "Abaixo do peso";
    else if (imc < 25) classificacao = "Peso normal";
    else if (imc < 30) classificacao = "Sobrepeso";
    else if (imc < 35) classificacao = "Obesidade grau I";
    else if (imc < 40) classificacao = "Obesidade grau II";
    else classificacao = "Obesidade grau III (mórbida)";

    resultText.innerText = `O resultado do IMC é: ${imc.toFixed(2)} (${classificacao})`;
}

function limpar() {
    document.getElementById('altura').value = "";
    document.getElementById('peso').value = "";
    document.getElementById('resultadoTexto').innerText = "";
}