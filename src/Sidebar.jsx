function Sidebar({ currentPage, setCurrentPage }) {
  return (
    <aside className="sidebar">
      <h2 className="logo">MoneyMap</h2>

      <nav className="sidebar-nav">
        <button
          className={currentPage === "Dashboard" ? "active" : ""}
          onClick={() => setCurrentPage("Dashboard")}
        >
          Dashboard
        </button>

        <button
          className={currentPage === "Add Expense" ? "active" : ""}
          onClick={() => setCurrentPage("Add Expense")}
        >
          Add Expense
        </button>

        <button
          className={currentPage === "Transactions" ? "active" : ""}
          onClick={() => setCurrentPage("Transactions")}
        >
          Transactions
        </button>
      </nav>
    </aside>
  );
}

export default Sidebar;
