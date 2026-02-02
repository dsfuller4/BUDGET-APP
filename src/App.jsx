// Main application entry component for the Budget App.
// Responsible for holding application-level state (transactions),
// persisting to localStorage, and wiring child components together.
import React, { useEffect, useState } from "react";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import SummaryCards from "./components/SummaryCards";
import ChartView from "./components/Chart";
import TipOfDay from "./components/TipOfDay";

// Key used to persist transactions in browser localStorage.
const STORAGE_KEY = "budget_transactions";

// Sample seed data used on first load (or when localStorage is empty/corrupt).
// This gives the app some initial content so users see example transactions.
const sample = [
  {
    id: 1,
    description: "Salary",
    amount: 3500,
    type: "income",
    date: "2026-01-05",
  },
  {
    id: 2,
    description: "Groceries",
    amount: 220,
    type: "expense",
    date: "2026-01-08",
  },
  {
    id: 3,
    description: "Rent",
    amount: 1200,
    type: "expense",
    date: "2026-01-01",
  },
  {
    id: 4,
    description: "Freelance",
    amount: 600,
    type: "income",
    date: "2026-02-10",
  },
];

export default function App() {
  // `transactions` stores the list of transactions shown in the UI.
  // `editing` holds the transaction currently being edited (or null).
  const [transactions, setTransactions] = useState([]);
  const [editing, setEditing] = useState(null);

  // On first mount, attempt to load persisted transactions from localStorage.
  // If parsing fails or nothing is present, seed with `sample` data.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        // If valid JSON is found, initialize state from it.
        setTransactions(JSON.parse(raw));
      } else {
        // Otherwise, seed and persist the sample data.
        setTransactions(sample);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(sample));
      }
    } catch {
      // If any error occurs (corrupt JSON, restricted storage, etc.),
      // fall back to `sample` so the app still functions.
      setTransactions(sample);
    }
  }, []);

  // Persist the transactions array to localStorage whenever it changes.
  // This keeps data across reloads in the same browser.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  // Add a new transaction. We assign a unique id (timestamp) and
  // add the new item to the start of the transactions list.
  const addTransaction = (t) => {
    const item = { ...t, id: Date.now() };
    setTransactions((s) => [item, ...s]);
  };

  // Update an existing transaction by id. After updating, clear the editing state.
  const updateTransaction = (updated) => {
    setTransactions((s) => s.map((t) => (t.id === updated.id ? updated : t)));
    setEditing(null);
  };

  // Delete by id and, if the deleted transaction was being edited, clear editing.
  const deleteTransaction = (id) => {
    setTransactions((s) => s.filter((t) => t.id !== id));
    if (editing && editing.id === id) setEditing(null);
  };

  // The component renders the top-level layout and passes callbacks/props
  // into child components (form, list, summary cards, and chart).
  return (
    <div className="app">
      {/* Top navigation / title bar */}
      <header className="topbar">
        <h1>Budget App</h1>
        <TipOfDay />
      </header>

      {/* Main two-column layout: left (summaries + chart), right (form + list) */}
      <main className="container">
        <section className="left">
          {/* SummaryCards computes and displays income/expense/balance */}
          <SummaryCards transactions={transactions} />
          {/* ChartView shows a monthly income vs expenses bar chart */}
          <ChartView transactions={transactions} />
        </section>

        <section className="right">
          {/* TransactionForm handles create + edit flows */}
          <TransactionForm
            onAdd={addTransaction}
            onUpdate={updateTransaction}
            editing={editing}
            onCancel={() => setEditing(null)}
          />

          {/* TransactionList shows items and exposes edit/delete callbacks */}
          <TransactionList
            transactions={transactions}
            onEdit={(t) => setEditing(t)}
            onDelete={deleteTransaction}
          />
        </section>
      </main>

      {/* Footer with a short note about persistence */}
      <footer className="footer">Data persists to localStorage.</footer>
    </div>
  );
}
