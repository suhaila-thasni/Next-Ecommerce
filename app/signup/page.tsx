"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Account Created Successfully 💜");
  };

  return (
    <div
      style={{
        background: "#ffffff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center", // horizontal centering
        paddingTop: "40px",    // LESS padding → closer to top
      }}
    >
      <div
        style={{
          background: "#f6f2ff",
          padding: "40px",
          borderRadius: "26px",
          width: "100%",
          maxWidth: "450px",
          border: "1px solid #d1c4e9",
          color: "#6b5fa7",
        }}
      >
        <h2 style={{ textAlign: "center", fontWeight: 700, marginBottom: "18px" }}>
          💜 Create Account
        </h2>
        <p style={{ textAlign: "center", marginBottom: "30px", fontSize: "14px" }}>
          Join us & start shopping
        </p>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontWeight: 600, fontSize: "14px" }}>Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Name"
              style={{
                width: "100%",
                padding: "12px 14px",
                marginTop: "6px",
                borderRadius: "14px",
                border: "1px solid #d1c4e9",
                outline: "none",
                background: "#ffffff",
                color: "#6b5fa7",
              }}
            />
          </div>

          <div style={{ marginBottom: "18px" }}>
            <label style={{ fontWeight: 600, fontSize: "14px" }}>Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="example@email.com"
              style={{
                width: "100%",
                padding: "12px 14px",
                marginTop: "6px",
                borderRadius: "14px",
                border: "1px solid #d1c4e9",
                outline: "none",
                background: "#ffffff",
                color: "#6b5fa7",
              }}
            />
          </div>

          <div style={{ marginBottom: "22px" }}>
            <label style={{ fontWeight: 600, fontSize: "14px" }}>Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: "100%",
                padding: "12px 14px",
                marginTop: "6px",
                borderRadius: "14px",
                border: "1px solid #d1c4e9",
                outline: "none",
                background: "#ffffff",
                color: "#6b5fa7",
              }}
            />
          </div>

          <button
            type="submit"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "14px",
              border: "none",
              background: "#d1c4e9",
              color: "#6b5fa7",
              fontWeight: 700,
              fontSize: "15px",
              cursor: "pointer",
              transition: "0.3s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#b39ddb";
              e.currentTarget.style.color = "#ffffff";
              e.currentTarget.style.transform = "translateY(-2px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#d1c4e9";
              e.currentTarget.style.color = "#6b5fa7";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Sign Up
          </button>
        </form>

        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
          Already have an account?{" "}
          <Link href="/login" style={{ fontWeight: 700, textDecoration: "none", color: "#6b5fa7" }}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
