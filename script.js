document.getElementById("formAgendamento").addEventListener("submit", function(event) {
    event.preventDefault();

    let nome = document.getElementById("nome").value;
    let especialidade = document.getElementById("especialidade").value;
    let data = document.getElementById("data").value;
    let horario = document.querySelector('input[name="horario"]:checked');

    let mensagem = document.getElementById("mensagem");

    if (nome === "" || especialidade === "" || data === "" || !horario) {
        mensagem.innerText = "Preencha todos os campos!";
        mensagem.style.color = "red";
    } else {
        mensagem.innerText = "Consulta agendada com sucesso!";
        mensagem.style.color = "green";
    }
});