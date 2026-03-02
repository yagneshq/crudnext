import React from "react";

const SuccessMessage = ({ message }) => {
  return (
    <p
      style={{
        backgroundColor: "darkgreen",
        color: "white",
        width: "auto",
        height: "30px",
        display: message !== "" ? "block" : "none",
      }}
    >
      {message}
    </p>
  );
};

export default SuccessMessage;
