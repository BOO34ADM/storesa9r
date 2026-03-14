import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ShoppingCart, ArrowLeft } from "lucide-react";
import { products } from "@/data/products";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [showBack, setShowBack] = useState(false);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Product not found</h1>
          <button
            onClick={() => navigate("/")}
            className="sa9r-button"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    const cart = JSON.parse(localStorage.getItem("sa9r-cart") || "[]");
    const existingItem = cart.find(
      (item: any) => item.id === product.id
    );

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    localStorage.setItem("sa9r-cart", JSON.stringify(cart));
    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-black hover:text-sa9r-red transition-colors"
        >
          <ArrowLeft size={20} />
          <span className="font-semibold">Back</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Images */}
          <div className="space-y-4">
            {/* Main Image */}
            <div className="bg-gray-50 border border-black aspect-square overflow-hidden">
              <img
                src={showBack ? product.backImage : product.frontImage}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Toggle Button */}
            <button
              onClick={() => setShowBack(!showBack)}
              className="w-full sa9r-button text-center"
            >
              {showBack ? "View Front" : "View Back"}
            </button>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div>
              <h1 className="text-5xl font-black mb-4">{product.name}</h1>
              <p className="text-3xl font-bold text-sa9r-red">{product.price} MAD</p>
            </div>

            {/* Description */}
            <div className="space-y-4 border-y border-black py-8">
              <h3 className="font-bold text-lg">Product Details</h3>
              <div className="space-y-2 text-gray-700">
                {product.description.split("\n").map((line, idx) => (
                  <p key={idx}>{line}</p>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-4">
              <label className="block font-bold">Quantity</label>
              <div className="flex items-center gap-4 border border-black w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-100 transition-colors"
                >
                  −
                </button>
                <span className="px-6 py-2 font-bold min-w-[60px] text-center">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-100 transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              className="w-full sa9r-button flex items-center justify-center gap-2 py-4 text-lg"
            >
              <ShoppingCart size={24} />
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
