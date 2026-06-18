import { useState } from "react";
import { Logo } from "./Logo";
import { Form } from "./Form";
import { PackingList } from "./PackingList";
import { Stats } from "./Stats";

export default function App() {
  const [items, setItem] = useState([]);
  function handleItem(item) {
    setItem((items) => [...items, item]);
  }
  function handleDelete(id) {
    setItem((items) => items.filter((item) => item.id !== id));
  }
  function handleToggle(id) {
    setItem((items) =>
      items.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }
  function handleItemDelete() {
    const confirm = window.confirm("Are you sure you want to Delete?");
    if (confirm) setItem([]);
  }

  return (
    <div className="app">
      <Logo />
      <Form onAdditem={handleItem} />
      <PackingList
        items={items}
        onDelete={handleDelete}
        onToggle={handleToggle}
        onItemDelete={handleItemDelete}
      />
      <Stats items={items} />
    </div>
  );
}
