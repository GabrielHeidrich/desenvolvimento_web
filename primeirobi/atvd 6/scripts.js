// Seleciona os elementos
const input = document.getElementById('tarefaInput');
const botao = document.getElementById('adicionarBtn');
const lista = document.getElementById('listaTarefas');

// Função para adicionar tarefa
function adicionarTarefa() {
  const texto = input.value.trim(); // remove espaços extras

  if (texto === "") {
    alert("Digite uma tarefa!");
    return;
  }

  // Cria novo li
  const novaTarefa = document.createElement('li');
  novaTarefa.textContent = texto;

  // Adiciona à lista
  lista.appendChild(novaTarefa);

  // Limpa o campo
  input.value = "";
  input.focus();
}

// Evento no botão
botao.addEventListener('click', adicionarTarefa);

// Permite adicionar com Enter
input.addEventListener('keypress', function (e) {
  if (e.key === "Enter") adicionarTarefa();
});

// Delegação de eventos para remover tarefa
lista.addEventListener('click', function (event) {
  if (event.target.tagName === 'LI') {
    event.target.remove();
  }
});
