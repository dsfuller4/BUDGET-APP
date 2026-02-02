import React, { useEffect, useRef } from "react";
import {
  Chart,
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";

Chart.register(
  BarController,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
);

function monthKey(date) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`;
}

export default function ChartView({ transactions }) {
  const canvasRef = useRef();
  const chartRef = useRef();

  useEffect(() => {
    const monthsSet = new Set();
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
      monthsSet.add(
        `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}`,
      );
    }
    const months = Array.from(monthsSet);
    const incomeData = months.map((m) => 0);
    const expenseData = months.map((m) => 0);

    transactions.forEach((t) => {
      const k = monthKey(t.date);
      const idx = months.indexOf(k);
      if (idx >= 0) {
        if (t.amount >= 0) incomeData[idx] += t.amount;
        else expenseData[idx] += Math.abs(t.amount);
      }
    });

    const labels = months.map((m) => {
      const [y, mm] = m.split("-");
      return new Date(y, Number(mm) - 1).toLocaleString(undefined, {
        month: "short",
      });
    });

    if (chartRef.current) chartRef.current.destroy();
    chartRef.current = new Chart(canvasRef.current, {
      type: "bar",
      data: {
        labels,
        datasets: [
          {
            label: "Income",
            data: incomeData,
            backgroundColor: "rgba(39, 174, 96, 0.7)",
          },
          {
            label: "Expenses",
            data: expenseData,
            backgroundColor: "rgba(231, 76, 60, 0.7)",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: "top" } },
      },
    });

    return () => chartRef.current && chartRef.current.destroy();
  }, [transactions]);

  return (
    <div className="card chart-card">
      <h3>Monthly: Income vs Expenses</h3>
      <div className="chart-wrap">
        <canvas ref={canvasRef}></canvas>
      </div>
    </div>
  );
}
