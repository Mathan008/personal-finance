import React, { useState } from "react";
import { transactionData } from "../Component.js/Data";
import NavigateButton from "../Component.js/NavigateButton";
import "../Styles/Transaction.css";
import filter from "../assets/images/filter.png";
import { data } from "react-router-dom";
const transaction = transactionData;
const categoryId = ["c-02", "c-03", "c-04", "c-05", "c-06", "c-07"];

const Transaction = () => {
  const [statusFilter, setStatusFilter] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState(false);
  const [searchFilter, setSearchFilter] = useState("");
  const [statusOption, setStatusOption] = useState("");
  const [categoryOption, setCategoryOption] = useState("");

  const Data = JSON.parse(localStorage.getItem("myFormData")) || [];

  const net = [...transaction, ...Data];

  // }

  const filteredData = net.filter((items) => {
    const search = items.description
      .toLowerCase()
      .includes(searchFilter.toLowerCase());
    const sfilter = statusOption === "" ? true : items.status === statusOption;
    const cfilter =
      categoryOption === "" ? true : items.categoryId === categoryOption;
    return search && sfilter && cfilter;
  });
  const handleSFilter = () => {
    setStatusFilter(true);
    if (statusFilter === true) {
      setStatusFilter(false);
      setStatusOption("");
    }
  };
  const handleCfilter = () => {
    setCategoryFilter(true);
    if (categoryFilter === true) {
      setCategoryFilter(false);
      setCategoryOption("");
    }
  };

  return (
    <div className="transaction-page">
      <div className="title">
        <h1>TRANSACTION HISTORY</h1>
      </div>
      <div style={{ display: "flex" }}>
        <NavigateButton />
        <div>
          <div className="transaction-top-bar">
            <div className="search">
              <input
                onChange={(e) => setSearchFilter(e.target.value)}
                type="search"
                placeholder="Search Transaction"
                autoFocus
              />
            </div>

            <div className="filter-section">
              <button onClick={handleSFilter}>
                <img
                  src={filter}
                  style={{
                    height: "20px",
                    width: "20px",
                    position: "relative",
                    top: "3px",
                    right: "3px",
                  }}
                ></img>
              </button>
              <p>status filter</p>

              {statusFilter && (
                <div className="status">
                  <button
                    className="btn"
                    onClick={() => setStatusOption("Income")}
                    style={{
                      backgroundColor:
                        statusOption === "Income" ? "skyblue" : "#f2f2f2",
                      color: statusOption === "Income" ? "white" : "gray",
                    }}
                  >
                    Income
                  </button>
                  <button
                    className="btn"
                    onClick={() => setStatusOption("Expense")}
                    style={{
                      backgroundColor:
                        statusOption === "Expense" ? "skyblue" : "#f2f2f2",
                      color: statusOption === "Expense" ? "white" : "gray",
                    }}
                  >
                    Expense
                  </button>
                </div>
              )}

              <button onClick={() => handleCfilter()}>
                <img
                  src={filter}
                  style={{
                    height: "20px",
                    width: "20px",
                    position: "relative",
                    top: "3px",
                    right: "3px",
                  }}
                ></img>
              </button>
              <p>category filter</p>

              {categoryFilter && (
                <div className="category">
                  {categoryId.map((val) => (
                    <button
                      className="btn"
                      onClick={() => setCategoryOption(val)}
                      style={{
                        backgroundColor:
                          categoryOption === val ? "skyblue" : "#f2f2f2",
                        color: statusOption === "Expense" ? "white" : "gray",
                      }}
                    >
                      {val}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          {filteredData.length > 0 ? (
            <table className="transaction-table">
              <thead>
                <tr>
                  <td>date</td>
                  <td>amount</td>
                  <td>currency</td>
                  <td>description</td>
                  <td>categoryId</td>
                  <td>status</td>
                </tr>
              </thead>

              <tbody>
                {filteredData.map((val) => (
                  <tr
                    style={{
                      backgroundColor:
                        val.status === "Expense" ? "red" : "green",
                      color: "white",
                      maxHeight: "20px",
                    }}
                  >
                    <td>{val.date}</td>
                    <td>{val.amount}</td>
                    <td>{val.currency}</td>
                    <td>{val.description}</td>
                    <td>{val.categoryId}</td>
                    <td>{val.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <h1
              style={{ textAlign: "center", position: "relative", top: "25%" }}
            >
              No Transaction found
            </h1>
          )}
        </div>
      </div>
    </div>
  );
};
export default Transaction;
