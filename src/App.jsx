import React, { useEffect, useState } from "react";
import {
  FaShoppingCart,
  FaStar,
  FaTrash,
  FaArrowLeft,
  FaPlus,
  FaMinus,
} from "react-icons/fa";
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

function Logo() {
  return (
    <div className="w-10 h-10 flex items-center justify-center rounded-full bg-[#7C3AED] text-white font-bold text-lg select-none">
      UM
    </div>
  );
}

function HomePage({ products, cart, setCart }) {
  const formatPrice = (raw) => {
    const num = Number(raw);
    if (isNaN(num)) return raw ?? "";
    if (num === 0) return "Bepul";
    return num.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  const updateCart = (id, delta) => {
    setCart((prev) => {
      const current = prev[id]?.quantity || 0;
      const next = Math.max(current + delta, 0);
      const updated = { ...prev };
      if (next === 0) {
        delete updated[id];
      } else {
        updated[id] = {
          ...products.find((p) => p.id === id),
          quantity: next,
        };
      }
      return updated;
    });
  };

  const cartCount = Object.keys(cart).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow">
        <div className="flex items-center gap-3">
          <Logo />
          <h1 className="text-2xl font-bold text-purple-700 select-none">
            Uzbek Market
          </h1>
        </div>

        <Link
          to="/cart"
          className="flex items-center gap-2 text-lg font-semibold text-purple-700 hover:text-purple-800 transition"
        >
          <FaShoppingCart />
          <span>{cartCount}</span>
        </Link>
      </header>

      <div className="p-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((item) => {
          const quantity = cart[item.id]?.quantity || 0;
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

function CartPage({ cart, setCart }) {
  const navigate = useNavigate();

  const formatPrice = (raw) => {
    const num = Number(raw);
    if (isNaN(num)) return raw ?? "";
    if (num === 0) return "Bepul";
    return num.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  };

  const removeItem = (id) => {
    setCart((prev) => {
      const updated = { ...prev };
      delete updated[id];
      return updated;
    });
  };

  const updateQuantity = (id, delta) => {
    setCart((prev) => {
      const current = prev[id]?.quantity || 0;
      const next = Math.max(current + delta, 0);
      const updated = { ...prev };
      if (next === 0) delete updated[id];
      else updated[id].quantity = next;
      return updated;
    });
  };

  const totalPrice = Object.values(cart).reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="flex items-center justify-between px-8 py-4 bg-white shadow">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 text-purple-700 hover:text-purple-800 transition"
        >
          <FaArrowLeft /> Orqaga
        </button>
        <h1 className="text-2xl font-bold text-purple-700">Savatcha</h1>
      </header>

      <div className="p-8">
        {Object.keys(cart).length === 0 ? (
          <p className="text-center text-gray-500 text-lg">
            Savatchangiz bo'sh orqaga qaytib uni to'ldirishingiz mumkin😊
          </p>
        ) : (
          <div className="space-y-4">
            {Object.values(cart).map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-2xl shadow flex items-center justify-between"
              >
                <div className="flex items-start gap-4 w-full">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-28 h-28 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <p className="text-gray-800 font-semibold line-clamp-2 mb-1">
                      {item.description || "Ta’rif mavjud emas"}
                    </p>
                    <p className="text-gray-500 text-sm mb-1">
                      Kelib chiqishi:{" "}
                      {item.origin || item.country || "Noma’lum"}
                    </p>

                    <div className="flex items-center gap-4">
                      <p className="text-purple-700 font-bold text-lg">
                        {formatPrice(item.price)} so‘m
                      </p>
                      <div className="flex items-center bg-gray-100 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-2 text-gray-700 hover:text-purple-700"
                        >
                          <FaMinus />
                        </button>
                        <span className="px-3 font-semibold">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-2 text-gray-700 hover:text-purple-700"
                        >
                          <FaPlus />
                        </button>
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 hover:text-red-800 flex items-center gap-1 text-sm mt-1"
                  >
                    <FaTrash /> O‘chirish
                  </button>
                </div>
              </div>
            ))}

            <div className="text-right mt-6">
              <p className="text-xl font-bold text-purple-700">
                Umumiy narx: {formatPrice(totalPrice)} so‘m
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});

  useEffect(() => {
    const savedCart = localStorage.getItem("uzbekMarketCart");
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("uzbekMarketCart", JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    fetch("https://jsonbek.uz/api/products?style=comedy")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error("API xatosi:", err));
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <HomePage products={products} cart={cart} setCart={setCart} />
          }
        />
        <Route
          path="/cart"
          element={<CartPage cart={cart} setCart={setCart} />}
        />
      </Routes>
    </BrowserRouter>
  );
}
