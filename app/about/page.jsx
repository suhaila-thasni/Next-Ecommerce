"use client";

import React from "react";

export default function Aboutus() {
  return (
    <div
      style={{
        background: "#ffffff",
        minHeight: "100vh",
        paddingTop: "120px",
        paddingBottom: "40px",
      }}
    >
      <div className="container">
        <div className="content-box">
          <h2> About Us</h2>

          <p className="small-text">
            Lavora was founded with a simple idea — to make online shopping
            elegant, easy, and accessible for everyone. From day one, our goal
            has been to blend quality, affordability, and trust into a seamless
            digital shopping experience.
          </p>

          <p className="small-text">
            What started as a small initiative has now grown into a modern
            e-commerce platform offering a wide range of products including
            fashion, beauty, home essentials, lifestyle items, and more — all
            carefully curated to meet everyday needs.
          </p>

          <p className="small-text">
            At Lavora, we believe shopping should feel effortless and enjoyable.
            Our platform is designed with a soft, user-friendly experience,
            ensuring smooth navigation, secure payments, and fast deliveries
            right to your doorstep.
          </p>

          <p className="small-text">
            Customer satisfaction is at the heart of everything we do. We are
            committed to transparent pricing, reliable service, and responsive
            support to build long-term trust with our customers.
          </p>

          <p className="small-text">
            As Lavora continues to grow, our mission remains the same — to bring
            style, comfort, and value together while creating a shopping
            experience that truly feels personal.
          </p>

          <button className="btnLavender">Explore Lavora</button>
        </div>
      </div>

      <style jsx>{`
        /* ================= CONTENT BOX ================= */
        .content-box {
          background: #f6f2ff;
          padding: 40px;
          border-radius: 26px;
          box-shadow: 0 18px 45px rgba(160, 120, 220, 0.3);
        }

        /* ================= HEADINGS ================= */
        h2 {
          color: #6f63a6;
          font-weight: 700;
          margin-bottom: 20px;
        }

        /* ================= TEXT ================= */
        .small-text {
          color: #6f63a6;
          font-size: 15px;
          line-height: 1.7;
          margin-bottom: 16px;
          font-weight: 600;
          opacity: 0.9;
        }

        /* ================= BUTTON ================= */
        .btnLavender {
          margin-top: 20px;
          padding: 10px 22px;
          background: #d1c4e9;
          border-radius: 14px;
          color: #6f63a6;
          font-weight: 700;
          border: none;
          cursor: pointer;
          transition: all 0.35s ease;
          box-shadow: 0 6px 18px rgba(160, 120, 220, 0.25);
        }

        .btnLavender:hover {
          background: #b39ddb;
          color: #ffffff;
          transform: translateY(-4px) scale(1.03);
          box-shadow: 0 14px 30px rgba(160, 120, 220, 0.45);
        }

        /* ================= RESPONSIVE ================= */
        @media (max-width: 768px) {
          .content-box {
            padding: 30px;
          }
        }

        @media (max-width: 480px) {
          .content-box {
            padding: 20px;
          }

          .small-text {
            font-size: 14px;
          }
        }
      `}</style>
    </div>
  );
}
