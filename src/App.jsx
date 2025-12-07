import React from "react"
import { useState, useMemo } from "react"
import ExpenseForm from "./Components/ExpenseForm"
import ExpenseList from "./Components/ExpenseList"
import ExpenseChart from "./Components/ExpenseChart"

export default function App() {
  const [expenses, setExpenses] = useState([
    { id: 1, title: "Sample Groceries", amount: 250 },
    { id: 2, title: "Bus Ticket", amount: 30 }
  ])

  const addExpense = (expense) => {
    setExpenses(prev => [expense, ...prev])
  }

  const total = useMemo(
    () => expenses.reduce((sum, e) => sum + Number(e.amount), 0),
    [expenses]
  )

  return (
    <div className="app-root">
      <header className="topbar">
        <h1>Expense Tracker</h1>
        <div className="total-badge">Total ₹{total}</div>
      </header>

      <main className="container">
        <aside className="left">
          <ExpenseForm onAddExpense={addExpense} />
        </aside>

        <section className="right">
          <ExpenseChart expenses={expenses} />
          <ExpenseList expenses={expenses} />
        </section>
      </main>

      <footer className="footer">
        Made with ♥ Stylish Expense Tracker
      </footer>
    </div>
  )
}