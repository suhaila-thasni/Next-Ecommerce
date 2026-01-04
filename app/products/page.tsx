"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import "./products.css";

interface Product {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  image: string;
  rating?: {
    rate: number;
    count: number;
  };
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data: Product[]) => setProducts(data))
      .catch((err) => console.error("Failed to fetch products:", err));
  }, []);

  return (
    <div className="product-page">
      <h2 className="page-title">✨ Product List</h2>

      <div className="container">
        <div className="row">
          {products.map((p) => (
            <div key={p.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
              <div className="product-card">
                <img src={p.image} alt={p.title} />

                <div className="card-body">
                  <h6>{p.title}</h6>
                  <p className="price">₹ {Math.round(p.price * 80)}</p>
                  <p className="rating">⭐ {p.rating?.rate ?? 0}</p>

                  <Link href={`/products/${p.id}`} className="view-btn">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
