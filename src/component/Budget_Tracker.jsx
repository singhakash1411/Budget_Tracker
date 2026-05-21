import React, { useState } from "react";
import "./Budget_Tracker.css";
import IncomeForm from "./IncomeForm";
import ExpenseForm from "./ExpenseForm";
import Summary from "./Summary";

function Budget_Tracker() {
  const [income, setIncome] = useState("");
  const [expense, setExpense] = useState("");
  const [totalIncome, setTotalIncome] = useState(0);
  const [totalExpense, setTotalExpense] = useState(0);

  const balance = totalIncome - totalExpense;

  const addIncome = () => {
    const value = Number(income);
    if (!income || isNaN(value) || value <= 0) return;
    setTotalIncome((prev) => prev + value);
    setIncome("");
  };

  const addExpense = () => {
    const value = Number(expense);
    if (!expense || isNaN(value) || value <= 0) return;
    setTotalExpense((prev) => prev + value);
    setExpense("");
  };

  const resetValues = () => {
    setTotalIncome(0);
    setTotalExpense(0);
    setIncome("");
    setExpense("");
  };

  return (
    <div className="budget-tracker">
      <h1 className="main-title">Track your income & expenses</h1>
      <div className="forms-row">
        <IncomeForm income={income} setIncome={setIncome} addIncome={addIncome} />
        <ExpenseForm expense={expense} setExpense={setExpense} addExpense={addExpense} />
      </div>
      <Summary totalIncome={totalIncome} totalExpense={totalExpense} balance={balance} resetValues={resetValues} />
    </div>
  );
}

export default Budget_Tracker;
