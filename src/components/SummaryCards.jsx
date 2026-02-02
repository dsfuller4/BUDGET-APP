import React from "react";

export default function SummaryCards({ transactions }) {
  const income = transactions.filter(t => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  const expense = transactions.filter(t => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0);
  const balance = income - expense;

  return (
    <div className="cards">
      <div className="card summary">
        <div className="label">Income</div>
        <div className="value income">${income.toFixed(2)}</div>
      </div>
      <div className="card summary">
        <div className="label">Expenses</div>
        <div className="value expense">${expense.toFixed(2)}</div>
      </div>
      <div className="card summary">
        <div className="label">Balance</div>
        <div className="value">${balance.toFixed(2)}</div>
      </div>
    </div>
  );
}
