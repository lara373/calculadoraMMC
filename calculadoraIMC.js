document.addEventListener("DOMContentLoaded", () => {
    const btnCalcular = document.getElementById("calcular");
    const resultado = document.querySelector(".result");
    const mensagem = document.getElementById("mensagem");
  
    btnCalcular.addEventListener("click", (e) => {
      e.preventDefault();
      console.clear();
  
      const nome = (document.getElementById("nome")?.value || "").trim();
      const rawAlt = document.getElementById("altura")?.value || "";
      const rawPeso = document.getElementById("peso")?.value || "";
  
      const altura = parseFloat(rawAlt.replace(",", "."));
      const peso = parseFloat(rawPeso.replace(",", "."));
  
      console.log({ nome, rawAlt, rawPeso, altura, peso });
  
      if (!nome || isNaN(altura) || isNaN(peso)) {
        mensagem.textContent = "Preencha todos os campos corretamente. Use números (ex: 1.70).";
        resultado.classList.remove("none");
        return;
      }
      if (altura <= 0 || peso <= 0) {
        mensagem.textContent = "Altura e peso devem ser maiores que zero.";
        resultado.classList.remove("none");
        return;
      }
  
      const imcNum = peso / (altura * altura);
      const imc = imcNum.toFixed(2);
      let classificacao = "";
  
      if (imcNum < 18.5) classificacao = "Abaixo do peso";
      else if (imcNum >= 18.5 && imcNum < 24.9) classificacao = "Peso normal-saudável";
      else if (imcNum >= 25 && imcNum < 29.9) classificacao = "Sobrepeso";
      else if (imcNum >= 30) classificacao = "Obesidade";      
  
      mensagem.textContent = `${nome}, seu IMC é ${imc} (${classificacao}).`;
      resultado.classList.remove("none");
    });
  });
  