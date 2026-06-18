export function Item({ item, onDelete, onToggle }) {
  return (
    <li>
      <input type="checkbox" onClick={() => onToggle(item.id)} />
      <span style={item.packed ? { textDecoration: "line-through" } : {}}>
        {item.quantity} {item.description}
      </span>
      <button onClick={() => onDelete(item.id)}>❌</button>
    </li>
  );
}
