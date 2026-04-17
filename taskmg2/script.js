let contador = 0;
let tarefaAtual = null;

function criarTarefa() {
    let titulo = document.getElementById("titulo").value;
    let descricao = document.getElementById("descricao").value;
    let dataHora = document.getElementById("dataHora").value;

    if (titulo === "" || descricao === "") {
        alert("Preencha título e descrição!");
        return;
    }

    let tarefa = document.createElement("div");
    tarefa.className = "tarefa";
    tarefa.draggable = true;

    let id = "tarefa" + contador;
    tarefa.id = id;

    tarefa.ondragstart = arrastar;

    tarefa.onclick = function () {
        abrirPopup(id, titulo, descricao, dataHora);
    };

    tarefa.innerHTML = `
        <strong>${titulo}</strong><br>
        <small>${dataHora}</small>
    `;

    document.querySelectorAll(".coluna")[0].appendChild(tarefa);

    contador++;

    limparCampos();
}

function limparCampos() {
    document.getElementById("titulo").value = "";
    document.getElementById("descricao").value = "";
    document.getElementById("dataHora").value = "";
}

/* DRAG AND DROP */
function permitirSoltar(event) {
    event.preventDefault();
}

function arrastar(event) {
    event.dataTransfer.setData("text", event.target.id);
}

function soltar(event) {
    event.preventDefault();
    let id = event.dataTransfer.getData("text");
    let tarefa = document.getElementById(id);

    event.target.appendChild(tarefa);
}

/* POPUP */
function abrirPopup(id, titulo, descricao, dataHora) {
    tarefaAtual = id;

    document.getElementById("popupTitulo").innerText = titulo;
    document.getElementById("popupDescricao").innerText = descricao;
    document.getElementById("popupData").innerText = dataHora;

    document.getElementById("popup").style.display = "block";
}

function fecharPopup() {
    document.getElementById("popup").style.display = "none";
    tarefaAtual = null;
}

function concluirTarefa() {
    if (tarefaAtual) {
        document.getElementById(tarefaAtual).remove();
    }

    fecharPopup();
    alert("Tarefa concluída!");
}