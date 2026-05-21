import React from "react";
import "./Summary.css";

function Summary({ totalIncome, totalExpense, balance, resetValues }) {
  return (
    <div className="summary-section">

      <div className="summary-header">
        <h1 className="summary-title">Summary</h1>
        <button className="reset-btn" onClick={resetValues}>Reset</button>
      </div>

      <div className="summary-grp">

        <div className="total-income">
          <h3>Total Income</h3>
          <span>${totalIncome}</span>
        </div>

        <div className="total-expense">
          <h3>Total Expense</h3>
          <span>${totalExpense}</span>
        </div>

        <div className="balance">
          <h3>Balance</h3>
          <span>${balance}</span>
        </div>

      </div>
    </div>
  );
}

export default Summary;