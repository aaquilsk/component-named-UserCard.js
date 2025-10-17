  import React from "react";

function UserCard(props) {
  const { name, age, bio } = props;

  const cardStyle = {
    border: "1px solid #ccc",
    borderRadius: "12px",
    padding: "20px",
    width: "280px",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    margin: "20px auto",
    fontFamily: "Arial, sans-serif",
  };

  const nameStyle = {
    color: "#2c3e50",
    fontSize: "1.5rem",
    fontWeight: "bold",
    marginBottom: "8px",
  };

  const ageStyle = {
    color: "#34495e",
    fontSize: "1rem",
    marginBottom: "8px",
  };

  const bioStyle = {
    color: "#555",
    fontSize: "0.95rem",
  };

  return React.createElement(
    "div",
    { style: cardStyle },
    React.createElement("h2", { style: nameStyle }, name),
    React.createElement("p", { style: ageStyle }, `Age: ${age}`),
    React.createElement("p", { style: bioStyle }, bio)
  );
}

export default UserCard;