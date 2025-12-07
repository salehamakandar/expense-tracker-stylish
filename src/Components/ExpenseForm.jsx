import React from "react";
import { useState } from "react";

export default function ExpenseForm({ onAddExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const add = (e) => {
    e.preventDefault();

    if (!title || !amount) {
      return alert("Enter title & amount");
    }

    onAddExpense({
      id: Date.now(),
      title,
      amount: parseFloat(amount),
    });

    setTitle("");
    setAmount("");
  };

  return (
    <form onSubmit={add} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Expense Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{
          marginRight: "10px",
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        style={{
          marginRight: "10px",
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      <button
        type="submit"
        style={{
          padding: "8px 15px",
          borderRadius: "6px",
          background: "#4caf50",
          color: "white",
          border: "none",
          cursor: "pointer",
        }}
      >
        Add Expense
      </button>
    </form>
  );
}