"use client";

import { useState } from "react";
import toast from "react-hot-toast";
import { useCart } from "@/context/CartContext";

// Round button beside the price on a product card.
export default function QuickAddButton({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (product.stock <= 0) return null;

  const onClick = () => {
    addToCart(product, 1);
    setAdded(true);
    toast.success(`${product.title} added to cart`);
    setTimeout(() => setAdded(false), 1200);
  };

  return (
    <button
      onClick={onClick}
      aria-label={`Add ${product.title} to cart`}
      className={`min-h-11 rounded-full px-4 sm:px-5 text-base font-extrabold text-white transition-colors ${
        added ? "bg-danger" : "bg-brand hover:bg-[#081f6b]"
      }`}
    >
      {added ? "Added" : "Add"}
    </button>
  );
}
