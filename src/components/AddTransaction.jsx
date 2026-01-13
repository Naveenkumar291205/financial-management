import React, { useState } from "react";

function AddTransaction({ addTransaction }) {
  const [formData, setFormData] = useState({
    type: "income",
    category: "Crop Sale",
    amount: "",
    date: new Date().toISOString().split("T")[0],
    description: "",
  });

  const incomeCategories = ["Crop Sale", "Government Subsidy", "Other Income"];
  const expenseCategories = ["Other Income", "Expenses", "Travel"];
  const categories =
    formData.type === "income" ? incomeCategories : expenseCategories;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.category || !formData.amount || !formData.date) {
      alert("Please fill in all required fields");
      return;
    }
    addTransaction(formData);
    setFormData({
      type: "income",
      category: "Crop Sale",
      amount: "",
      date: new Date().toISOString().split("T")[0],
      description: "",
    });
  };

  return (
    <div className="add-transaction">
      <h2>Add Transaction</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Type</label>
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div className="form-group">
          <label>Category</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label>Amount (₹)</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            step="0.01"
            placeholder="0"
            required
          />
        </div>
        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Optional description"
            rows="3"
          />
        </div>
        <button type="submit">Add Transaction</button>
      </form>
    </div>
  );
}

export default AddTransaction;
