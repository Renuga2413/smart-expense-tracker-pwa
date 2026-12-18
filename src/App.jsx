import { useEffect, useMemo, useState } from "react";

const starterExpenses = [
  { id: 1, title: "Groceries", category: "Food", amount: 650, date: "2026-12-15" },
  { id: 2, title: "Bus pass", category: "Travel", amount: 300, date: "2026-12-16" }
];

function loadExpenses() {
  try {
    const saved = localStorage.getItem("smart-expenses");
    return saved ? JSON.parse(saved) : starterExpenses;
  } catch {
    return starterExpenses;
  }
}

export default function App() {
  const [expenses, setExpenses] = useState(loadExpenses);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("smart-expenses", JSON.stringify(expenses));
  }, [expenses]);

  const total = useMemo(
    () => expenses.reduce((sum, item) => sum + Number(item.amount), 0),
    [expenses]
  );

  const visibleExpenses = expenses.filter(
    (item) => filter === "All" || item.category === filter
  );

  function addExpense(event) {
    event.preventDefault();
    if (!title.trim() || !amount || Number(amount) <= 0 || !date) return;

    const newExpense = {
      id: Date.now(),
      title: title.trim(),
      amount: Number(amount),
      category,
      date
    };

    setExpenses((current) => [newExpense, ...current]);
    setTitle("");
    setAmount("");
    setCategory("Food");
  }

  function deleteExpense(id) {
    setExpenses((current) => current.filter((item) => item.id !== id));
  }

  return (
    <main className="page">
      <header className="topbar">
        <div className="brand-mark">₹</div>
        <div>
          <p className="eyebrow">PERSONAL FINANCE</p>
          <h1>Smart Expense Tracker</h1>
        </div>
        <span className="pwa-label">PWA</span>
      </header>

      <section className="welcome">
        <div>
          <p className="eyebrow light">YOUR MONEY, MADE SIMPLE</p>
          <h2>Track where your money goes.</h2>
          <p className="welcome-copy">Add your daily expenses and keep your spending organised.</p>
        </div>
        <div className="welcome-icon">↗</div>
      </section>

      <section className="summary-grid" aria-label="Expense summary">
        <article className="summary-card">
          <p>Total expenses</p>
          <strong>₹{total.toLocaleString("en-IN", { minimumFractionDigits: 2 })}</strong>
          <span>All recorded transactions</span>
        </article>
        <article className="summary-card">
          <p>Transactions</p>
          <strong>{expenses.length}</strong>
          <span>Expenses recorded</span>
        </article>
      </section>

      <section className="content-grid">
        <article className="panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">NEW TRANSACTION</p>
              <h2>Add an expense</h2>
            </div>
            <span className="heading-icon">＋</span>
          </div>
          <form onSubmit={addExpense}>
            <label htmlFor="expense-title">Expense name</label>
            <input id="expense-title" value={title} onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Lunch, Books, Transport" required />
            <div className="form-row">
              <div>
                <label htmlFor="expense-amount">Amount (₹)</label>
                <input id="expense-amount" type="number" min="0.01" step="0.01"
                  value={amount} onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00" required />
              </div>
              <div>
                <label htmlFor="expense-category">Category</label>
                <select id="expense-category" value={category}
                  onChange={(e) => setCategory(e.target.value)}>
                  <option>Food</option>
                  <option>Travel</option>
                  <option>Shopping</option>
                  <option>Education</option>
                  <option>Bills</option>
                  <option>Other</option>
                </select>
              </div>
            </div>
            <label htmlFor="expense-date">Date</label>
            <input id="expense-date" type="date" value={date}
              onChange={(e) => setDate(e.target.value)} required />
            <button className="primary-button" type="submit">Add expense <span>→</span></button>
          </form>
        </article>

        <article className="panel history-panel">
          <div className="section-heading">
            <div>
              <p className="eyebrow">ACTIVITY</p>
              <h2>Recent expenses</h2>
            </div>
            <span className="count-pill">{expenses.length} items</span>
          </div>
          <label className="filter-label" htmlFor="filter-category">Filter by category</label>
          <select id="filter-category" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option>All</option>
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Education</option>
            <option>Bills</option>
            <option>Other</option>
          </select>
          <div className="expense-list">
            {visibleExpenses.length === 0 ? (
              <div className="empty-state"><span>◷</span><p>No expenses found.</p>
                <small>Add an expense to see it here.</small></div>
            ) : visibleExpenses.map((item) => (
              <div className="expense-item" key={item.id}>
                <div className="category-icon">{item.category === "Food" ? "🍽" :
                  item.category === "Travel" ? "🚌" : item.category === "Shopping" ? "🛍" :
                  item.category === "Education" ? "📚" : item.category === "Bills" ? "🧾" : "•"}</div>
                <div className="expense-details">
                  <strong>{item.title}</strong>
                  <span>{item.category} · {item.date}</span>
                </div>
                <strong className="expense-amount">₹{Number(item.amount).toLocaleString("en-IN", { minimumFractionDigits: 2 })}</strong>
                <button className="delete-button" onClick={() => deleteExpense(item.id)}
                  aria-label={`Delete ${item.title}`} title="Delete expense">×</button>
              </div>
            ))}
          </div>
        </article>
      </section>

      <footer>Smart Expense Tracker · Your expenses are saved on this device.</footer>
    </main>
  );
}