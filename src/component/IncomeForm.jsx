import React from "react";
import "./IncomeForm.css";

function IncomeForm({ income, setIncome, addIncome }) {
  return (
    <div className="income-form">
      <div className="add-income">
        <h2>Add Income</h2>
        <span>Create income manually</span>

        <div className="input-group">
          <input
            className="ipt-income"
            type="number"
            placeholder="$ Enter income here"
            value={income}
            onChange={(e) => setIncome(e.target.value)}
          />
        </div>

        <button className="add-btn" onClick={addIncome}>Add</button>
      </div>
    </div>
  );
}

export default IncomeForm;