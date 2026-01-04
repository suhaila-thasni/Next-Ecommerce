"use client";

import { useEffect, useState, useContext } from "react";
import { useParams, useRouter } from "next/navigation";
import { CartContext } from "../../context/cartContext";
import "./productdetails.css"; // 

interface ProductType {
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

export default function ProductDetails() {
  const params = useParams();
  const id = params?.id as string;

  const [product, setProduct] = useState<ProductType | null>(null);
  const { addToCart } = useContext(CartContext)!;
  const router = useRouter();

  useEffect(() => {
    if (!id) return;

    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data: ProductType) => setProduct(data));
  }, [id]);

  if (!product) {
    return <h3 className="loading-text">Loading product...</h3>;
  }

  return (
    <div className="details-page">
      <div className="container">
        <div className="details-card">
          <div className="row align-items-center">

            {/* IMAGE */}
            <div className="col-md-5 text-center">
              <img src={product.image} alt={product.title} />
            </div>

            {/* INFO */}
            <div className="col-md-7">
              <h2 className="title">{product.title}</h2>

              <h4 className="price">
                ₹ {Math.round(product.price * 80)}
              </h4>

              {product.rating && (
                <p className="rating">
                  ⭐ {product.rating.rate} ({product.rating.count} reviews)
                </p>
              )}

              <p className="category">
                Category: <span>{product.category}</span>
              </p>

              <p className="description">{product.description}</p>

              <button
                className="cart-btn"
                onClick={() => {
                  addToCart(product);
                  router.push("/cart");
                }}
              >
                Add to Cart 🛒
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
