"use client";

import React, { useContext } from "react";
import { CartContext } from "../context/cartContext";
import Link from "next/link";

export default function Cart() {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <div
      style={{
        background: "#ffffff",
        minHeight: "100vh",
        paddingTop: "120px",   // content slightly up
        paddingBottom: "40px",
      }}
    >
      <div className="container">
        <h2 className="cart-title">🛒 Your Cart</h2>

        {cart.length === 0 ? (
          <div className="empty-cart">
            <h4>Your cart is empty </h4>
            <p>Add some beautiful products to your cart.</p>
          </div>
        ) : (
          cart.map((product) => (
            <div key={product.id} className="cart-card">
              <div className="row align-items-center">
                <div className="col-md-2 text-center">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="cart-img"
                  />
                </div>

                <div className="col-md-6">
                  <h5>{product.title}</h5>
                  <p className="price">
                    ₹ {Math.round(product.price * 80)}
                  </p>
                  <p className="quantity">
                    Quantity: {product.quantity ?? 1}
                  </p>
                </div>

                <div className="col-md-4 text-end">
                  <button
                    onClick={() => removeFromCart(product.id)}
                    className="btnLavender"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <style jsx>{`
        /* ================= TITLE ================= */
        .cart-title {
          text-align: center;
          color: #6f63a6;
          font-weight: 700;
          margin-bottom: 40px;
          font-size: 28px;
        }

        /* ================= EMPTY CART ================= */
        .empty-cart {
          text-align: center;
          padding: 60px;
          background: #f6f2ff;
          border-radius: 24px;
          box-shadow: 0 14px 40px rgba(160, 120, 220, 0.15);
        }

        .empty-cart h4 {
          color: #6f63a6;
          margin-bottom: 10px;
        }

        .empty-cart p {
          color: #6f63a6;
          opacity: 0.85;
        }

        /* ================= CART CARD ================= */
        .cart-card {
          background: #f6f2ff;
          border-radius: 22px;
          padding: 18px;
          margin-bottom: 20px;
          box-shadow: 0 12px 30px rgba(160, 120, 220, 0.25);
          transition: all 0.3s ease;
        }

        .cart-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 20px 45px rgba(160, 120, 220, 0.35);
        }

        .cart-img {
          max-height: 120px;
          object-fit: contain;
          margin: 0 auto;
        }

        .cart-card h5 {
          color: #6f63a6;
          font-weight: 600;
          margin-bottom: 8px;
          font-size: 16px;
        }

        .price {
          color: #6f63a6;
          font-weight: 600;
          margin-bottom: 6px;
        }

        .quantity {
          color: #6f63a6;
          opacity: 0.85;
        }

        /* ================= BUTTON ================= */
        .btnLavender {
          padding: 10px 20px;
          background: #d1c4e9;
          border-radius: 14px;
          color: #6f63a6;
          font-weight: 700;
          width: 200px;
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
          .cart-img {
            max-height: 100px;
          }

          .cart-card h5 {
            font-size: 14px;
          }

          .price,
          .quantity {
            font-size: 13px;
          }

          .btnLavender {
            padding: 8px 16px;
            font-size: 14px;
          }
        }

        @media (max-width: 480px) {
          .cart-img {
            max-height: 80px;
          }

          .cart-card h5 {
            font-size: 13px;
          }

          .price,
          .quantity {
            font-size: 12px;
          }

          .btnLavender {
            padding: 6px 12px;
            font-size: 13px;
          }
        }
      `}</style>
    </div>
  );
}
