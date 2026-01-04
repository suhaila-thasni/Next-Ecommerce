"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    alert("Login Successful 💜");
  };

  return (
    <div
      style={{
        background: "#ffffff",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        paddingTop: "40px",
      }}
    >
      <div
        style={{
          background: "#f6f2ff",
          padding: "40px",
          borderRadius: "26px",
          width: "100%",
          maxWidth: "420px",
          border: "1px solid #d1c4e9",
          color: "#6b5fa7",
        }}
      >
        <h2 style={{ textAlign: "center", fontWeight: 700, marginBottom: "18px" }}>
          Welcome Back
        </h2>

        <p style={{ textAlign: "center", marginBottom: "30px", fontSize: "14px" }}>
          Login to continue shopping
        </p>

        <form onSubmit={handleSubmit}>
          {/* Email */}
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

          {/* Password */}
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

          {/* Login Button */}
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
            Login
          </button>
        </form>

        {/* Signup Link */}
        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "14px" }}>
          Don’t have an account?{" "}
          <Link href="/signup" style={{ fontWeight: 700, textDecoration: "none", color: "#6b5fa7" }}>
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}
