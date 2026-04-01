
function calcularMedia() {
    // Referências aos elementos
    var InNome = document.getElementById("InNome");
    var InNota1 = document.getElementById("InNota1");
    var InNota2 = document.getElementById("InNota2");
    var outSituacao = document.getElementById("outSituacao");
    var outMedia = document.getElementById("outMedia");

    // Obter valores
    var Nome = InNome.value;
    var Nota1 = Number(InNota1.value);
    var Nota2 = Number(InNota2.value);

    // Calcular média
    var Media = (Nota1 + Nota2) / 2;

    // Mostrar média
    outMedia.textContent = "Media das Notas: " + Media.toFixed(1);

    // Condição
    if (Media >= 5) {
        outSituacao.textContent = "Parabéns " + Nome + "! Você foi aprovado(a)";
        outSituacao.style.color = "blue";
    } else {
        outSituacao.textContent = "Ops " + Nome + "... Que pena, você foi reprovado(a)";
        outSituacao.style.color = "red";
    }
}

// Evento do botão
var btResultado = document.getElementById("btResultado");
btResultado.addEventListener("click", calcularMedia);





