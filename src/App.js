import { useEffect, useState } from "react";
import API from "./api";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import ExpenseChart from "./components/ExpenseChart";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  const loadExpenses = async () => {
    const res = await API.get("/expenses");
    setExpenses(res.data);
  };

  const deleteExpense = async (id) => {
    await API.delete(`/expenses/${id}`);
    loadExpenses();
  };

  useEffect(() => {
    loadExpenses();
  }, []);

  // Total Expense
  const total = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  // Monthly Expense
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyTotal = expenses
    .filter((exp) => {
      const date = new Date(exp.date);
      return (
        date.getMonth() === currentMonth &&
        date.getFullYear() === currentYear
      );
    })
    .reduce((sum, item) => sum + Number(item.amount), 0);

  return (
    <div className="container">
      <h1>Expense Tracker</h1>

      <h2>Total: Rs. {total}</h2>

      <h2>Monthly Total: Rs. {monthlyTotal}</h2>

      <ExpenseForm loadExpenses={loadExpenses} />

      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
      />

      {/* Chart (only show if expenses exist) */}
      {expenses.length > 0 && (
        <>
          <h2>Expense Breakdown</h2>
          <ExpenseChart expenses={expenses} />
        </>
      )}
    </div>
  );
}

export default App;