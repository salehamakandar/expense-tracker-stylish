import React from "react"

export default function ExpenseList({ expenses }) {
  if (!expenses.length) {
    return (
      <div className="card">
        <p>No expenses yet.</p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Recent Expenses</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {expenses.map((e) => (
          <li
            key={e.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "10px 0",
              borderBottom: "1px solid rgba(255,255,255,0.1)"
            }}
          >
            <span>{e.title}</span>
            <strong>{e.amount}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}