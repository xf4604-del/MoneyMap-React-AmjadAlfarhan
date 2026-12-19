import { useState } from "react";
import Sidebar from "./Sidebar";
import Dashboard from "./Dashboard";
import AddExpense from "./AddExpense";
import Transactions from "./Transactions";

function App() {
  const [currentPage, setCurrentPage] = useState("Dashboard");

  // جميع المصروفات
  const [expenses, setExpenses] = useState([]);

  // إضافة مصروف جديد
  function addExpense(newExpense) {
    setExpenses((currentExpenses) => [
      ...currentExpenses,
      {
        ...newExpense,
        id: Date.now(),
        date: new Date().toISOString(),
      },
    ]);

    setCurrentPage("Transactions");
  }

  // حذف مصروف
  function deleteExpense(id) {
    setExpenses((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== id),
    );
  }

  function renderPage() {
    if (currentPage === "Add Expense") {
      return <AddExpense onAddExpense={addExpense} />;
    }

    if (currentPage === "Transactions") {
      return (
        <Transactions expenses={expenses} onDeleteExpense={deleteExpense} />
      );
    }

    return <Dashboard expenses={expenses} />;
  }

  return (
    <div className="app-container">
      <Sidebar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <main className="main-content">
        <section className="page-content">{renderPage()}</section>
      </main>
    </div>
  );
}

export default App;
