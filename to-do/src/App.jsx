import { useState } from "react";
import "./App.css";
import TodoItem from "./components/TodoItem";

export default function App() {
  // Estado da lista de tarefas
  const [todos, setTodos] = useState([]);

  // Estado do input controlado
  const [newTask, setNewTask] = useState("");

  // Função para adicionar uma nova tarefa
  function handleAddTask(e) {
    e.preventDefault();

    if (newTask.trim() === "") return;

    const novaTarefa = {
      id: Date.now(),
      text: newTask.trim(),
    };

    // Atualiza estado de forma imutável
    setTodos([...todos, novaTarefa]);
    setNewTask(""); // limpa o input
  }

  // Função para remover uma tarefa
  function handleRemoveTask(id) {
    setTodos(todos.filter((tarefa) => tarefa.id !== id));
  }

  return (
    <div className="container">
      <h1>📝 Minha To-Do List</h1>

      {/* Formulário */}
      <form onSubmit={handleAddTask} className="form">
        <input
          type="text"
          placeholder="Digite uma tarefa..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button type="submit">Adicionar</button>
      </form>

      {/* Lista de tarefas */}
      <ul className="todo-list">
        {todos.length === 0 && <p>Nenhuma tarefa adicionada ainda.</p>}
        {todos.map((tarefa) => (
          <TodoItem
            key={tarefa.id}
            id={tarefa.id}
            text={tarefa.text}
            onRemove={handleRemoveTask}
          />
        ))}
      </ul>
    </div>
  );
}
