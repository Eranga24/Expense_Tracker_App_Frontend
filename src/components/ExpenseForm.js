import { useState } from "react";
import API from "../api";

function ExpenseForm({ loadExpenses }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();

  await API.post("/expenses", {
    title,
    amount,
    category   // 🔥 ADD THIS
  });

  setTitle("");
  setAmount("");
  setCategory(""); // optional but good

  loadExpenses();
};

  return (
    <form onSubmit={handleSubmit}>

  <input
    type="text"
    placeholder="Expense Name"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />

  <input
    type="number"
    placeholder="Amount"
    value={amount}
    onChange={(e) => setAmount(e.target.value)}
  />

  {/* ✅ ADD CATEGORY HERE */}
  <select
    value={category}
    onChange={(e) => setCategory(e.target.value)}
  >
    <option value="">Select Category</option>
    <option value="Food">Food</option>
    <option value="Transport">Transport</option>
    <option value="Shopping">Shopping</option>
    <option value="Bills">Bills</option>
    <option value="Other">Other</option>
  </select>

  <button type="submit">Add Expense</button>

</form>
  );
}

export default ExpenseForm;