const form = document.getElementById('form-comparacao');

form.addEventListener('submit', function(e) {
    e.preventDefault();

    console.log('teste');
    let campoA = parseFloat(document.getElementById("campo-a").value);
    let campoB = parseFloat(document.getElementById("campo-b").value);
    let mensagem = document.getElementById ("mensagem");

    if (campoB > campoA) {
        mensagem.textContent = "Formulário válido! B maior que A.";
        mensagem.style.color = "green";
    } else {
        mensagem.textContent = "Formulário inválido! B deve ser maior que A.";
        mensagem.style.color = "#8b0000";
    }
})