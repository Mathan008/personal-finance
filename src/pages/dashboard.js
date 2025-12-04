import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

import "../Styles/Dashboard.css";
import { PieChart } from "react-minimal-pie-chart";
import { transactionData } from "../Component.js/Data";
import NavigateButton from "../Component.js/NavigateButton";

const transactionDetails = transactionData;
const Dashboard = () => {
  const Data = JSON.parse(localStorage.getItem("myFormData")) || [];

  const details = [...transactionDetails, ...Data];

  const lineChartData = details.map((val) => ({
    date: val.date,
    value:
      val.status === "Expense"
        ? val.amount * -1
        : val.amount && val.currency === "USD"
        ? val.amount * 80
        : val.amount,
  }));
  const totalIncome = details.reduce((sum, val) => {
    if (val.status === "Income") {
      let incomeAmount = Number(val.amount);

      if (val.currency === "USD") incomeAmount *= 80;

      return sum + incomeAmount;
    }
    return sum;
  }, 0);
  const totalExpense = details.reduce((sum, val) => {
    if (val.status === "Expense") {
      let expenseAmount = Number(val.amount);

      if (val.currency === "USD") expenseAmount *= 80;

      return sum + expenseAmount;
    }
    return sum;
  }, 0);

  const amountPieChart = [
    {
      title: "Income",
      value: totalIncome,
      color: "#33567F",
    },
    {
      title: "Expense",
      value: totalExpense,
      color: "#CCD5E6",
    },
  ];
  console.log(amountPieChart);

  console.log(lineChartData);
  return (
    <div>
      <h1 className="title">DASHBOARD</h1>

      <div style={{ display: "flex" }}>
        <div>
          <NavigateButton />
        </div>
        <div className="right">
          <h3 style={{ margin: "40px", position: "relative", right: "240px" }}>
            TRANSACTION SUMMARY:
          </h3>

          <LineChart
            width={700}
            height={300}
            style={{ marginTop: "50px", right: "150px" }}
            data={lineChartData}
          >
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#4F46E5" />
          </LineChart>

          <h3
            style={{
              position: "relative",
              top: "50px",
              right: "190px",
            }}
          >
            PIECHART:
          </h3>

          <div style={{ width: 250, marginLeft: "80px", marginTop: "70px" }}>
            <PieChart
              data={amountPieChart}
              animate
              label={({ dataEntry }) => Math.round(dataEntry.percentage) + "%"}
              labelStyle={{
                fontSize: "6px",
                fontFamily: "sans-serif",
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              marginLeft: "17%",
              gap: "50px",
              marginTop: "20px",
            }}
          >
            <div style={{ display: "flex" }}>
              <div
                style={{
                  backgroundColor: "#33567F",
                  height: "10px",
                  width: "10px",
                }}
              ></div>
              <p style={{ marginTop: "-8px", marginLeft: "10px" }}>Income</p>
            </div>
            <div style={{ display: "flex" }}>
              <div
                style={{
                  backgroundColor: "#CCD5E6",
                  height: "10px",
                  width: "10px",
                }}
              ></div>
              <p style={{ marginTop: "-8px", marginLeft: "10px" }}>Expense</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Dashboard;
