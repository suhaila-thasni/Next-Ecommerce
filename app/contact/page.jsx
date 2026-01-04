"use client";

import React from "react";

export default function Contactus() {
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
          <h2>📞 Contact Us</h2>

          <p className="small-text">
            We’re here to help! If you have any questions, feel free to reach out
            to us.
          </p>

          <h5>Customer Support</h5>
          <p className="small-text">📞 1800 202 9898 (Toll Free)</p>
          <p className="small-text">📧 support@lavora.com</p>

          <h5>Registered Office Address</h5>
          <p className="small-text">
            Lavora Internet Private Limited <br />
            Buildings Alyssa, Begonia & Clove Embassy Tech Village <br />
            Outer Ring Road, Devarabeesanahalli Village <br />
            Bengaluru, 560103, Karnataka, India
          </p>

          <button className="btnLavender">Contact Now</button>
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

        h5 {
          color: #6f63a6;
          margin-top: 24px;
          margin-bottom: 8px;
          font-weight: 600;
        }

        /* ================= TEXT ================= */
        .small-text {
          color: #6f63a6;
          font-size: 15px;
          line-height: 1.7;
          font-weight: 800;
          margin-bottom: 10px;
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
