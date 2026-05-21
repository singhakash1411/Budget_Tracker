import React from "react";
import "./ExpenseForm.css";

function ExpenseForm({ expense, setExpense, addExpense }) {
  return (
    <div className="expesne-form">
      <div className="add-expense">
        <h2>Add Expense</h2>
        <span>Create expense manually</span>

        <div className="expsens-group">
          <input
            className="ipt-expense"
            type="number"
            placeholder="$ Enter expense here"
            value={expense}
            onChange={(e) => setExpense(e.target.value)}
          />
        </div>

        <button className="add-btn" onClick={addExpense}>Add</button>
      </div>
    </div>
  );
}

export default ExpenseForm;