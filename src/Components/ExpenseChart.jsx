import React from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export default function ExpenseChart({ expenses }) {
  const labels = expenses.map((e) => e.title);
  const amounts = expenses.map((e) => Number(e.amount));

  const data = {
    labels,
    datasets: [
      {
        label: "Expenses",
        data: amounts,
        backgroundColor: "rgba(75, 192, 192, 0.6)",
      },
    ],
  };

  return (
    <div className="card">
      <h3>Expense Chart</h3>
      <Bar data={data} />
    </div>
  );
}