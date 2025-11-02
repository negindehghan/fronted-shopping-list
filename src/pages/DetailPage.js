import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { shoppingLists } from "../data";

function DetailPage() {
  const { id } = useParams();
  const list = shoppingLists.find((l) => l.id === Number(id));
  const [items, setItems] = useState(list.items);

  function toggleItem(itemId) {
    const updated = items.map((item) =>
      item.id === itemId ? { ...item, checked: !item.checked } : item
    );
    setItems(updated);
  }

  function deleteItem(itemId) {
    const updated = items.filter((item) => item.id !== itemId);
    setItems(updated);
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>{list.name}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <span style={{ textDecoration: item.checked ? "line-through" : "none" }}>
              {item.name}
            </span>{" "}
            <button onClick={() => toggleItem(item.id)}>
              {item.checked ? "Uncheck" : "Check"}
            </button>{" "}
            <button onClick={() => deleteItem(item.id)}>Delete</button>
          </li>
        ))}
      </ul>
      <Link to="/shopping-list">← Back to all lists</Link>
    </div>
  );
}

export default DetailPage;
