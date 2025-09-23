export default function TodoItem({ id, text, onRemove }) {
  return (
    <li className="todo-item">
      <span>{text}</span>
      <button onClick={() => onRemove(id)}>Remover</button>
    </li>
  );
}
