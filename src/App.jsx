import React from 'react'
import { useState, useEffect } from "react";

const App = () => {
  const [expname, setExpname] = useState("");
  const [expamount, setExpamount] = useState("");
  const [incname, setIncname] = useState("");
  const [date, setDate] = useState("");

  //Seting values
  const [exp, setExp] = useState(()=>{
    return JSON.parse(localStorage.getItem("exp")) || [];
  });

  useEffect(() => {
    localStorage.setItem("exp", JSON.stringify(exp));
  }, [exp]);


  const totalIncome = exp.reduce((total, item) => {
    return total + item.income;
  }, 0);

  const totalExpense = exp.reduce((total, item) => {
    return total + item.amount;
  }, 0);

  let balance = 0;
  if (totalIncome - totalExpense < 0) {
    balance = 0;
  } else {
    balance = totalIncome - totalExpense;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if(!expname || !expamount || !incname || !date){
      alert("Please fill all the fields");
      return;
    }

    const newBalance = Math.max(0, balance + Number(incname) - Number(expamount));
    const newExpense = {
      id: Date.now(),
      name: expname,
      amount: Number(expamount),
      income: Number(incname),
      date: date,
      currBalance: newBalance,
    };

    setExp([newExpense, ...exp]);
    setExpname("");
    setExpamount("");
    setIncname("");
    setDate("");

  }
  return (
    <div>
      <div className="header">
        <h2>Budget Tracker</h2>
        <p>Add Transaction</p>
      </div>
      <div className="card-container">
        <div className="card balance">
          <span>balance</span>
          <span id="blue">Rs. {balance}</span>
        </div>
        <div className="card income">
          <span>income</span>
          <span id="green">Rs. {totalIncome}</span>
        </div>
        <div className="card expense">
          <span>expense</span>
          <span id="red">Rs. {totalExpense}</span>
        </div>
      </div>

      <div className="form-cont">
        <form onSubmit={(e) => {
          handleSubmit(e);
        }}>

          <div className="form-group">
            <label htmlFor="name">Expense Name</label>
            <input
              id="name"
              type="text"
              value={expname}
              onChange={(e) => {
                setExpname(e.target.value);
              }}
              placeholder="Ex - Personal"
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">Expense Amount</label>
            <input
              id="amount"
              type="number"
              value={expamount}
              onChange={(e) => {
                setExpamount(e.target.value);
              }}
              placeholder="Enter Amount"
            />
          </div>

          <div className="form-group">
            <label htmlFor="income">Enter Income</label>
            <input
              id="income"
              type="number"
              value={incname}
              onChange={(e) => {
                setIncname(e.target.value);
              }}
              placeholder="Enter Income"
            />
          </div>

          <div className="form-group">
            <label htmlFor="date">Date of Expense</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => {
                setDate(e.target.value);
              }}
            />
          </div>

          <button type="submit">Submit</button>
        </form>
      </div>

      <h2>Recent Expenses</h2>

      <div className="expense-list">
        {exp.map((item) => {
          return (
            <div className="expense-card" key={item.id}>
              <div className="left">
                <h3>{item.name}</h3>
                <p>{item.date}</p>
              </div>

              <div className="right">
                <h2>₹ {item.amount}</h2>
                <h2>Current Bal: <span>{item.currBalance}</span></h2>
              </div>
            </div>
          )
        })}

      </div>
    </div>
  )
}

export default App
