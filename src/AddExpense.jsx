function AddExpense({ onAddExpense }) {
  function handleSubmit(e) {
    e.preventDefault();

    const formData = new FormData(e.target);

    const newExpense = {
      title: formData.get("title"),
      amount: Number(formData.get("amount")),
      category: formData.get("category"),
    };

    onAddExpense(newExpense);

    e.target.reset();
  }

  return (
    <div>
      <h1>Add Expense</h1>
      <p>Add a new expense to your list.</p>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Expense Name</label>
          <input
            type="text"
            name="title"
            placeholder="Enter expense name"
            required
          />
        </div>

        <div>
          <label>Amount (SAR)</label>
          <input
            type="number"
            name="amount"
            placeholder="Enter amount"
            min="0.01"
            step="0.01"
            required
          />
        </div>

        <div>
          <label>Category</label>
          <select name="category" required defaultValue="">
            <option value="" disabled>
              Select category
            </option>
            <option value="Food">Food</option>
            <option value="Shopping">Shopping</option>
            <option value="Transport">Transport</option>
            <option value="Bills">Bills</option>
            <option value="Other">Other</option>
          </select>
        </div>

        <button type="submit">Add Expense</button>
      </form>
    </div>
  );
}

export default AddExpense;
