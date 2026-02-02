import React from "react";

export default function TransactionList({ transactions, onEdit, onDelete }) {
  return (
    <div className="card">
      <h3>Transactions</h3>
      <ul className="tx-list">
        {transactions.length === 0 && <li className="muted">No transactions</li>}
        {transactions.map((t) => (
          <li key={t.id} className={`tx-item ${t.amount < 0 ? "expense" : "income"}`}>
            <div>
              <div className="tx-desc">{t.description}</div>
              <div className="tx-date">{t.date}</div>
            </div>
            <div className="tx-actions">
              <div className="tx-amt">{(t.amount < 0 ? "-" : "+")}${Math.abs(t.amount).toFixed(2)}</div>
              <button className="btn small" onClick={() => onEdit(t)}>Edit</button>
              <button className="btn small danger" onClick={() => onDelete(t.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
