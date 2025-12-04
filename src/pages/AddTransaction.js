import React, { useState } from "react";
import "../Styles/AddTransaction.css";
import NavigateButton from "../Component.js/NavigateButton";

const AddTransaction = () => {
  const [select, setSelect] = useState("");
  const [formData, setFormData] = useState({
    date: "",
    amount: "",
    currency: "",
    categoryId: "",
    description: "",
    status: "",
  });
  const handleChange = (e) => {
    const name = e.target.name;
    const value = e.target.value;

    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("myFormData", JSON.stringify([formData]));
    alert("Form data saved in LocalStorage!");
  };
  const handleStatus = (val) => {
    setFormData((prev) => ({ ...prev, status: val }));
    setSelect(val);
  };

  return (
    <div>
      <div className="heading">
        <h4>ADD TRANSACTION</h4>
      </div>

      <NavigateButton />

      <div className="form-container">
        <h2>New Expense Entry</h2>
        <form onSubmit={handleSubmit} action="#" method="POST">
          <div className="form-group">
            <label htmlFor="date">date:</label>
            <input
              type="date"
              placeholder="select date"
              name="date"
              required
              value={formData.date}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="amount">amount:</label>
            <input
              type="number"
              name="amount"
              step="0.01"
              min="0"
              required
              placeholder="0.00"
              value={formData.amount}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="currency">currency :</label>
            <select
              id="currency"
              name="currency"
              value={formData.currency}
              onChange={handleChange}
            >
              <option>Select Currency Type</option>
              <option value="USD">USD ($)</option>
              <option value="INR">INR (₹)</option>
            </select>
          </div>

          <div className="form-group">
            <label for="category_id">categoryId:</label>
            <select
              id="categoryId"
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
            >
              <option>Select Category Type</option>
              <option value="c-02">c-02</option>
              <option value="c-03">c-03</option>
              <option value="c-04">c-04</option>
              <option value="c-05">c-05</option>
              <option value="c-06">c-06</option>
              <option value="c-07">c-07</option>
            </select>
          </div>

          <div className="form-group">
            <label for="description">description:</label>
            <textarea
              id="description"
              typeof="description"
              name="description"
              rows="3"
              placeholder="Enter a brief description..."
              value={formData.description}
              onChange={handleChange}
            ></textarea>
          </div>

          <div>
            <label>status:</label>
            <div className="btn1">
              <button
                onClick={(e) => handleStatus("Expense")}
                type="button"
                name="button"
                style={{
                  backgroundColor: select === "Expense" ? "red" : "#e0e0e0",
                  color: select === "Expense" ? "white" : "black",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "20px",
                  fontSize: "14px",
                  cursor: "pointer",
                  fontWeight: "500",
                  display: "inline-block",
                }}
              >
                Expense
              </button>
            </div>

            <div className="btn2">
              <button
                onClick={(e) => handleStatus("Income")}
                type="button"
                name="button"
                style={{
                  backgroundColor: select === "Income" ? "green" : "#e0e0e0", // light grey chip color
                  color: select === "Income" ? "white" : "black",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: "20px", // chip shape
                  fontSize: "14px",
                  cursor: "pointer",
                  fontWeight: "500",
                  display: "inline-block",
                }}
              >
                Income
              </button>
            </div>
          </div>
          <button type="submit" className="submit-btn">
            Submit Expense
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTransaction;
