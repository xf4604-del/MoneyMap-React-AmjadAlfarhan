function Dashboard({ expenses }) {
  // إجمالي المصروفات
  const totalExpenses = expenses.reduce(
    (total, expense) => total + expense.amount,
    0,
  );

  // مصروفات الشهر الحالي
  const currentDate = new Date();

  const monthlyExpenses = expenses
    .filter((expense) => {
      const expenseDate = new Date(expense.date);

      return (
        expenseDate.getMonth() === currentDate.getMonth() &&
        expenseDate.getFullYear() === currentDate.getFullYear()
      );
    })
    .reduce((total, expense) => total + expense.amount, 0);

  // آخر عملية مضافة
  const recentExpense = [...expenses].sort(
    (a, b) => new Date(b.date) - new Date(a.date),
  )[0];

  return (
    <div>
      <h1>Dashboard</h1>
      <p>Welcome to your financial overview!</p>

      <div>
        <h3>Total Expenses</h3>
        <p>{totalExpenses.toFixed(2)} SAR</p>
      </div>

      <div>
        <h3>Monthly Expenses</h3>
        <p>{monthlyExpenses.toFixed(2)} SAR</p>
      </div>

      <div>
        <h3>Total Transactions</h3>
        <p>{expenses.length}</p>
      </div>

      <div>
        <h3>Recent Transaction</h3>

        {!recentExpense ? (
          <p>No transactions yet.</p>
        ) : (
          <div>
            <span>{recentExpense.title} </span>
            <span>{recentExpense.amount.toFixed(2)} SAR</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
