import React, { useEffect, useState } from "react";

export default function TransactionForm({ onAdd, onUpdate, editing, onCancel }) {
  const empty = { description: "", amount: "", type: "expense", date: new Date().toISOString().slice(0, 10) };
  const [form, setForm] = useState(empty);

  useEffect(() => {
    if (editing) setForm({ ...editing, amount: String(Math.abs(editing.amount)) });
    else setForm(empty);
  }, [editing]);

  const handle = (e) => setForm((s) => ({ ...s, [e.target.name]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const amt = parseFloat(form.amount);
    if (!form.description || !amt || !form.date) return;
    const payload = { ...form, amount: form.type === "expense" ? -Math.abs(amt) : Math.abs(amt), amountRaw: amt };
    if (editing) onUpdate({ ...payload, id: editing.id });
    else onAdd(payload);
    setForm(empty);
  };

  return (
    <div className="card form-card">
      <h3>{editing ? "Edit Transaction" : "Add Transaction"}</h3>
      <form onSubmit={submit} className="form">
        <input name="description" placeholder="Description" value={form.description} onChange={handle} />
        <input name="amount" type="number" step="0.01" placeholder="Amount" value={form.amount} onChange={handle} />
        <select name="type" value={form.type} onChange={handle}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <input name="date" type="date" value={form.date} onChange={handle} />
        <div className="form-actions">
          <button type="submit" className="btn primary">{editing ? "Update" : "Add"}</button>
          {editing ? <button type="button" className="btn" onClick={onCancel}>Cancel</button> : null}
        </div>
      </form>
    </div>
  );
}
