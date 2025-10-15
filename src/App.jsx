import React, { useEffect, useState } from "react";
import { FaShoppingCart, FaStar } from "react-icons/fa";

function Logo() {
  return (
    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#7C3AED] text-white font-bold text-lg select-none">
      UM
    </div>
  );
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    fetch("https://jsonbek.uz/api/products?style=comedy")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("API xatosi:", err));
  }, []);

  const formatPrice = (raw) => {
    const num = Number(raw);
    if (isNaN(num)) return raw ?? "";
    if (num === 0) return "Bepul";
    return num.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  const updateCart = (id, delta) => {
    setCart((prev) => {
      const current = prev[id] || 0;
      const next = Math.max(current + delta, 0);
      const updated = { ...prev };

      if (current === 0 && delta > 0) setCartCount((c) => c + 1);
      if (next === 0 && current > 0) {
        delete updated[id];
        setCartCount((c) => Math.max(c - 1, 0));
      } else {
        updated[id] = next;
      }
      return updated;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow">
        <div className="flex items-center gap-3">
          <Logo />
          <h1 className="text-2xl font-bold text-purple-700 select-none">
            Uzbek Market
          </h1>
        </div>

        <div className="flex items-center gap-2 text-lg font-semibold text-purple-700">
          <FaShoppingCart />
          <span>{cartCount}</span>
        </div>
      </header>

      <div className="p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => {
          const quantity = cart[item.id] || 0;

          const rating =
            item?.rating?.rate ??
            item?.rating ??
            item?.rate ??
            item?.stars ??
            (item?.rating === 0 ? 0 : undefined);

          return (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-[0_0_25px_rgba(167,139,250,0.6)]
                         hover:shadow-[0_0_35px_rgba(192,132,252,0.8)]
                         transition-all duration-300 overflow-hidden"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-72 w-full object-cover"
              />

              <div className="p-4 flex flex-col justify-between">
                <div>
                  <p className="text-purple-700 font-bold text-lg mb-1">
                    {formatPrice(item.price)}
                    {Number(item.price) !== 0 ? " so‘m" : ""}
                  </p>

                  <h2 className="font-semibold text-gray-800 line-clamp-2 mb-1">
                    {item.title}
                  </h2>

                  <div className="flex items-center text-yellow-500">
                    <FaStar className="mr-1" />
                    <span className="text-gray-600 text-sm">
                      {rating ?? "—"}
                    </span>
                  </div>
                </div>

                {quantity === 0 ? (
                  <button
                    onClick={() => updateCart(item.id, 1)}
                    className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-xl transition"
                  >
                    <FaShoppingCart className="inline mr-2" />
                    Savatchaga qo‘shish
                  </button>
                ) : (
                  <div className="flex items-center justify-between mt-3 bg-gray-100 rounded-xl py-2 px-3">
                    <button
                      onClick={() => updateCart(item.id, -1)}
                      className="text-xl font-bold text-gray-700 hover:text-purple-700"
                    >
                      −
                    </button>
                    <span className="text-lg font-semibold text-gray-800">
                      {quantity}
                    </span>
                    <button
                      onClick={() => updateCart(item.id, 1)}
                      className="text-xl font-bold text-gray-700 hover:text-purple-700"
                    >
                      +
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
