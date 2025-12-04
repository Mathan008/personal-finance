import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const Routes = {
  Dashbord: "/",
  Transaction: "/transaction",
  AddTransaction: "/addtransaction",
  Report: "/report",
};

const data = ["Dashbord", "Transaction", "AddTransaction", "Report"];

const NavigateButton = () => {
  const [handleOnClick, setHandleOnClick] = useState("Dashbord");
  const navigate = useNavigate();
  const location = useLocation();
  const handleNavigation = (e) => {
    const path = Routes[e];
    navigate(path);
    setHandleOnClick(e);
  };
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        width: "fit-content",
        padding: "10px",
        gap: "12px",
        backgroundColor: "beige",
        boxShadow: " box-shadow: 0 4px 8px rgba(0, 0, 0, 5)",
        height: "150vh",
      }}
    >
      {data.map((val) => (
        <button
          onClick={() => handleNavigation(val)}
          style={{
            width: "100%",
            padding: "12px 16px",
            textAlign: "left",
            border: "none",
            outline: "none",
            backgroundColor:
              location.pathname === Routes[val] ? "white" : "beige",
            color: location.pathname === Routes[val] ? "black" : "black",
            fontSize: "16px",
            cursor: "pointer",
            borderRadius: "10px",
          }}
        >
          {" "}
          {val}
        </button>
      ))}
    </div>
  );
};
export default NavigateButton;
