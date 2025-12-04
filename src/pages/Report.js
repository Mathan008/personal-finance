import React from "react";
import NavigateButton from "../Component.js/NavigateButton";
import { transactionData } from "../Component.js/Data";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";
import "../Styles/Report.css";

const reportData = transactionData;

const downloadExcel = () => {
  const workSheet = XLSX.utils.json_to_sheet(reportData);

  const newExcelSheet = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(newExcelSheet, workSheet, "Report");

  const excelFile = XLSX.write(newExcelSheet, {
    bookType: "xlsx",
    type: "array",
  });
  const file = new Blob([excelFile], {
    type: "application/octet-stream",
  });
  saveAs(file, "Report.xlsx");
};

const Report = () => {
  const newFormData = JSON.parse(localStorage.getItem("myFormData")) || [];
  const allData = [...reportData, ...newFormData];
  const totalAmount = allData.reduce((sum, item) => {
    let amount = Number(item.amount);

    if (item.currency === "USD") {
      amount = amount * 80;
    }
    return sum + amount;
  }, 0);

  const totalAmountUsd = (totalAmount / 80).toFixed(2);

  const totalIncome = allData.reduce((sum, val) => {
    if (val.status === "Income") {
      let incomeAmount = Number(val.amount);

      if (val.currency === "USD") incomeAmount *= 80;

      return sum + incomeAmount;
    }
    return sum;
  }, 0);

  const totalIncomeUsd = (totalIncome / 80).toFixed(2);

  const totalExpense = allData.reduce((sum, val) => {
    if (val.status === "Expense") {
      let expenseAmount = Number(val.amount);

      if (val.currency === "USD") expenseAmount *= 80;

      return sum + expenseAmount;
    }
    return sum;
  }, 0);
  const totalExpenseUsd = (totalExpense / 80).toFixed(2);

  return (
    <div style={{ overflowY: "hidden" }}>
      <div>
        <h1
          style={{
            backgroundColor: "grey",
            height: "40px",
            padding: "20px",
            backgroundColor: "#ccc",
            color: "white",
          }}
        >
          REPORT
        </h1>
      </div>
      <div className="summary-boxes">
        <div>
          <NavigateButton />
        </div>
        <div className="right-panel">
          <div>
            <h3 style={{ position: "relative", right: "50px", top: "20px" }}>
              OVERVIEW:
            </h3>
            <div className="cards">
              <div className="summary-box1">
                <h5>TOTAL AMOUNT</h5>
                <>₹ {totalAmount}</>
                <p>USD VALUE</p>
                <>$ {totalAmountUsd}</>
              </div>

              <div className="summary-box2">
                <h5>TOTAL INCOME</h5>
                <>₹ {totalIncome}</>
                <p>USD VALUE</p>
                <>$ {totalIncomeUsd}</>
              </div>

              <div className="summary-box3">
                <h5>TOTAL EXPENSE</h5>
                <>₹ {totalExpense}</>
                <p>USD VALUE</p>
                <>$ {totalExpenseUsd}</>
              </div>
            </div>
          </div>
          <div className="right-bottom">
            <h3
              style={{ position: "relative", bottom: "330px", left: "220px" }}
            >
              TRANSACTION HISTORY :
            </h3>
            <div style={{ position: "relative", bottom: "20px" }}>
              <button className="download-btn" onClick={downloadExcel}>
                Download Report
              </button>

              <table className="report-table">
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
                  {allData.map((val, index) => (
                    <tr
                      key={index}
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
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Report;
