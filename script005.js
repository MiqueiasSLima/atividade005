let tentativas = 10;
let acabou = 0;
let vitorias = 0;
let derrotas = 0;
let numeroRandom = Math.floor((Math.random() * 100) + 1);
    
function reset(){
    tentativas = 10;
    acabou = 0;
    numeroRandom = Math.floor((Math.random() * 100) + 1);
    document.getElementById("tentativas").textContent = "Tentativas restantes: " + tentativas;
    document.getElementById("vitorias").textContent = "Vitórias: " + vitorias;
    document.getElementById("derrotas").textContent = "Derrotas: " + derrotas;
    document.getElementById("resultadoAnterior").textContent = null;
    document.getElementById("resultadoFinal").textContent = null;
}

window.onload = function() {
    alert("Jogo da adivinhação! Tente adivinhar um número de 1 a 100 que foi gerado pelo computador!");
    tentativas = 10;
    acabou = 0;
    numeroRandom = Math.floor((Math.random() * 100) + 1);
    document.getElementById("tentativas").textContent = "Tentativas restantes: " + tentativas;
    document.getElementById("vitorias").textContent = "Vitórias: " + vitorias;
    document.getElementById("derrotas").textContent = "Derrotas: " + derrotas;
    document.getElementById("resultadoAnterior").textContent = null;
    document.getElementById("resultadoFinal").textContent = null;
};

function chutar(){
    if(acabou == 1){
        alert("Um novo número foi gerado! Jogue novamente!");
        reset();
    }
    else{
        let numeroChute = document.getElementById("chute").value;
    
        if(numeroRandom == numeroChute){
            document.getElementById("resultadoAnterior").textContent = "Parabéns! Você acertou!"
            document.getElementById("resultadoFinal").textContent = "Número correto: " + numeroRandom; 
            vitorias = vitorias + 1;
            acabou = 1;
        }
        else{
            tentativas = tentativas - 1;
            if(numeroChute < numeroRandom){
                document.getElementById("resultadoAnterior").textContent = numeroChute + " está errado! Tente um número maior..."
            }
            else{
                document.getElementById("resultadoAnterior").textContent = numeroChute + " está errado! Tente um número menor..."

            }
        }

        document.getElementById("tentativas").textContent = "Tentativas restantes: " + tentativas;

        if(tentativas < 1){
            document.getElementById("resultadoAnterior").textContent = "Game Over! Você perdeu! O número correto era o " + numeroRandom;
            derrotas = derrotas + 1;
            acabou = 1;
        }

    } 
}