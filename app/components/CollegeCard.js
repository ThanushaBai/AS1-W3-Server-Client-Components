"use client";

import { useState } from "react";

export default function CollegeCard({ name, department, status, color }) {
  const [show, setShow] = useState(false);

  return (
    <div
      style={{
        backgroundColor: "#fff",
        padding: "25px",
        borderRadius: "10px",
        width: "300px",
        textAlign: "center",
        boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h3 style={{ color: "#1e40af" }}>{name}</h3>
      <p>{department}</p>

      <button
        onClick={() => setShow(!show)}
        style={{
          padding: "10px",
          backgroundColor: "#2563eb",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        {show ? "Hide Admission Status" : "Show Admission Status"}
      </button>

      {show && (
        <p style={{ marginTop: "15px", color, fontWeight: "bold" }}>
          {status}
        </p>
      )}
    </div>
  );
}
