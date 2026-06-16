import React from "react"

function Card({ image, title, price }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "10px",
        width: "200px",
        borderRadius: "10px",
        textAlign: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}
    >
      <img
        src={image}
        alt={title}
        style={{ width: "100px", height: "100px", objectFit: "contain" }}
      />
      <h4>{title}</h4>
      <p>₹ {price}</p>
    </div>
  )
}

export default Card