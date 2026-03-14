import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Trash2, ArrowLeft } from "lucide-react";
import type { Product } from "@/data/products";

interface CartItem extends Product {
  quantity: number;
}

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("sa9r-cart") || "[]");
    setCartItems(cart);
  }, []);

  const updateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeItem(productId);
      return;
    }

    const updatedCart = cartItems.map((item) =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    );
    setCartItems(updatedCart);
    localStorage.setItem("sa9r-cart", JSON.stringify(updatedCart));
  };

  const removeItem = (productId: string) => {
    const updatedCart = cartItems.filter((item) => item.id !== productId);
    setCartItems(updatedCart);
    localStorage.setItem("sa9r-cart", JSON.stringify(updatedCart));
  };

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleFormChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmitOrder = () => {
    if (!formData.name || !formData.phone || !formData.address) {
      alert("Please fill in all fields");
      return;
    }

    setIsSubmitting(true);

    // Prepare order message
    const orderItems = cartItems
      .map((item) => `${item.name} (Qty: ${item.quantity}) - ${item.price * item.quantity} MAD`)
      .join("\n");

    const message = `
*SA9R Order Request*

*Customer Details:*
Name: ${formData.name}
Phone: ${formData.phone}
Address: ${formData.address}

*Items:*
${orderItems}

*Total: ${total} MAD*

Kindly confirm this order.
    `.trim();

    // Open WhatsApp with pre-filled message using SA9R WhatsApp number
    const whatsappUrl = `https://wa.me/212624809088?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");

    // Clear cart and show success
    setTimeout(() => {
      localStorage.setItem("sa9r-cart", JSON.stringify([]));
      setCartItems([]);
      setShowCheckout(false);
      setFormData({ name: "", phone: "", address: "" });
      setIsSubmitting(false);
      alert("Order sent to WhatsApp! We'll contact you soon.");
      navigate("/");
    }, 500);
  };

  if (cartItems.length === 0 && !showCheckout) {
    return (
      <div className="min-h-screen bg-white pt-20 flex items-center justify-center">
        <div className="text-center space-y-6">
          <h1 className="text-4xl font-bold">Your cart is empty</h1>
          <p className="text-gray-600 text-lg">
            Start shopping to add items to your cart
          </p>
          <button
            onClick={() => navigate("/")}
            className="sa9r-button"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Back Button */}
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-black hover:text-sa9r-red transition-colors mb-8"
        >
          <ArrowLeft size={20} />
          <span className="font-semibold">Continue Shopping</span>
        </button>

        <h1 className="text-5xl font-bold mb-12">Your Cart</h1>

        {!showCheckout ? (
          <>
            {/* Cart Items */}
            <div className="space-y-6 mb-12">
              {cartItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center gap-6 border border-black p-6"
                >
                  <img
                    src={item.frontImage}
                    alt={item.name}
                    className="w-24 h-24 object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                    <p className="text-gray-600 mb-4">{item.price} MAD</p>

                    {/* Quantity Selector */}
                    <div className="flex items-center gap-4 border border-black w-fit">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        className="px-3 py-1 hover:bg-gray-100 transition-colors"
                      >
                        −
                      </button>
                      <span className="px-4 py-1 font-bold min-w-[40px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                        className="px-3 py-1 hover:bg-gray-100 transition-colors"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold mb-4">
                      {item.price * item.quantity} MAD
                    </p>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-sa9r-red hover:bg-sa9r-red hover:text-white p-2 border border-sa9r-red transition-all"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="border-t-2 border-black pt-8 space-y-4 mb-12">
              <div className="flex justify-between items-center text-xl">
                <span>Subtotal:</span>
                <span className="font-bold">{total} MAD</span>
              </div>
              <div className="flex justify-between items-center text-xl">
                <span>Shipping:</span>
                <span className="font-bold">TBD at checkout</span>
              </div>
              <div className="flex justify-between items-center text-3xl font-bold border-t border-black pt-4">
                <span>Total:</span>
                <span>{total} MAD</span>
              </div>
            </div>

            {/* Checkout Button */}
            <button
              onClick={() => setShowCheckout(true)}
              className="w-full sa9r-button py-4 text-lg"
            >
              Proceed to Checkout
            </button>
          </>
        ) : (
          <>
            {/* Checkout Form */}
            <div className="max-w-2xl mx-auto">
              <h2 className="text-3xl font-bold mb-8">Shipping & Delivery</h2>

              <div className="space-y-6 mb-12">
                <div>
                  <label className="block font-bold mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleFormChange}
                    className="w-full border border-black p-4 focus:outline-none focus:bg-gray-50"
                    placeholder="Your name"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleFormChange}
                    className="w-full border border-black p-4 focus:outline-none focus:bg-gray-50"
                    placeholder="+1 (555) 000-0000"
                  />
                </div>

                <div>
                  <label className="block font-bold mb-2">Address</label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleFormChange}
                    className="w-full border border-black p-4 focus:outline-none focus:bg-gray-50 min-h-[120px]"
                    placeholder="Street address, city, postal code"
                  />
                </div>
              </div>

              {/* Order Summary */}
              <div className="border border-black p-6 mb-8 bg-gray-50">
                <h3 className="font-bold text-lg mb-4">Order Summary</h3>
                {cartItems.map((item) => (
                  <div key={item.id} className="flex justify-between mb-2">
                    <span>{item.name} x {item.quantity}</span>
                    <span className="font-bold">{item.price * item.quantity} MAD</span>
                  </div>
                ))}
                <div className="border-t border-black mt-4 pt-4 flex justify-between text-lg font-bold">
                  <span>Total:</span>
                  <span>{total} MAD</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-4">
                <button
                  onClick={handleSubmitOrder}
                  disabled={isSubmitting}
                  className="w-full sa9r-button py-4 text-lg disabled:opacity-50"
                >
                  {isSubmitting ? "Processing..." : "Validate Order"}
                </button>
                <button
                  onClick={() => setShowCheckout(false)}
                  className="w-full border border-black text-black hover:bg-gray-100 py-4 text-lg font-bold transition-colors"
                >
                  Back to Cart
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
