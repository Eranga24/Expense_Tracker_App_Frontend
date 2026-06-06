function ExpenseList({ expenses, deleteExpense }) {
  return (
    <div>
      {expenses.map((expense) => (
        <div key={expense._id} className="expense-card">
          <h3>{expense.title}</h3>

          <p>Rs. {expense.amount}</p>

          {/* ✅ ADD CATEGORY HERE */}
          <p>Category: {expense.category}</p>

          <button
            onClick={() => deleteExpense(expense._id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default ExpenseList;