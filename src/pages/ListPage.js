import React from "react";
import { Link } from "react-router-dom";
import { shoppingLists } from "../data";

function ListPage() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>My Shopping Lists</h1>
      {shoppingLists.map((list) => (
        <div key={list.id} style={{ marginBottom: "10px" }}>
          <p><b>{list.name}</b></p>
          <Link to={`/shopping-list/${list.id}`}>See Details</Link>
        </div>
      ))}
    </div>
  );
}

export default ListPage;
