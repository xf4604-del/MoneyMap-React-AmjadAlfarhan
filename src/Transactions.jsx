import { useState } from "react";

function Transactions({ expenses, onDeleteExpense }) {
  const [searchTerm, setSearchTerm] = useState("");

  // البحث عن المصروفات
  const filteredExpenses = expenses.filter((expense) => {
    return (
      expense.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      expense.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  });

  return (
    <div>
      <h1>Transactions</h1>
      <p>View and manage all your expenses.</p>

      <input
        type="text"
        placeholder="Search transactions..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {filteredExpenses.length === 0 ? (
        <p>No transactions found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Expense Name</th>
              <th>Category</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredExpenses.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.title}</td>
                <td>{expense.category}</td>
                <td>{expense.amount.toFixed(2)} SAR</td>
                <td>{new Date(expense.date).toLocaleDateString("en-GB")}</td>
                <td>
                  <button onClick={() => onDeleteExpense(expense.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Transactions;
