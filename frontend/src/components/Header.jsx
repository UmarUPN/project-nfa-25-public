import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { ShoppingCart, Menu } from "lucide-react";

export default function Header() {
  const navigate = useNavigate();
  const { cart, toggleCart } = useCart();
  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);

  const token = localStorage.getItem("accessToken");
  const userInfo = JSON.parse(localStorage.getItem("userInfo") || "null");

  const [menuOpen, setMenuOpen] = useState(false); 

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userInfo");
    navigate("/login");
  };

   const handleClick = () => {
  const userInfo = JSON.parse(localStorage.getItem("userInfo"));

  if (userInfo && userInfo.role === "admin") {
    navigate("/admin");
  } else {
    navigate("/");
  }
};


  return (
    <header className="relative z-50 flex items-center justify-between px-6 py-4 bg-white shadow">
      <div className="flex items-center space-x-2">
        <img src="/image/Logo.png" alt="OutRent Logo" className="w-10 h-10 cursor-pointer" onClick={handleClick} />
        <h1 className="text-lg font-bold text-green-700">OutRent</h1>
      </div>
      <nav className="hidden space-x-6 font-sans font-semibold text-gray-700 md:flex">
        <NavLink 
          to="/" 
          end
          className={({ isActive }) => 
            `hover:text-green-700 ${isActive ? 'text-green-700' : ''}`
          }
        >
          Home
        </NavLink>
        <NavLink 
          to="/product" 
          className={({ isActive }) => 
            `hover:text-green-700 ${isActive ? 'text-green-700' : ''}`
          }
        >
          Produk
        </NavLink>
        <NavLink 
          to="/about" 
          className={({ isActive }) => 
            `hover:text-green-700 ${isActive ? 'text-green-700' : ''}`
          }
        >
          About Us
        </NavLink>
        <NavLink 
          to="/riwayat" 
          className={({ isActive }) => 
            `hover:text-green-700 ${isActive ? 'text-green-700' : ''}`
          }
        >
          Riwayat Penyewaan
        </NavLink>
      </nav>
      <div className="flex items-center space-x-4">
        <div className="items-center hidden space-x-2 md:flex">
          {token && userInfo ? (
            <>
              <span className="mr-2 font-semibold text-green-800">{userInfo.name}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="px-4 py-2 text-green-600 border border-green-600 rounded-md hover:bg-green-50">
                  Login
                </button>
              </Link>

              <Link to="/register">
                <button className="px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700">
                  Register
                </button>
              </Link>
            </>
          )}
        </div>

        {/* CART */}
        <button
          onClick={toggleCart}
          className="relative p-2 transition rounded-full hover:bg-green-50"
        >
          <ShoppingCart size={24} className="text-green-700" />
          {totalItems > 0 && (
            <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {totalItems}
            </span>
          )}
        </button>
        <button
          className="p-2 rounded md:hidden hover:bg-gray-100"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Menu size={26} />
        </button>
      </div>
      {menuOpen && (
        <div className="absolute left-0 w-full px-6 py-4 space-y-4 font-semibold text-gray-700 bg-white shadow-md top-full md:hidden">

          <Link to="/" className="block hover:text-green-600">Home</Link>
          <Link to="/product" className="block hover:text-green-600">Produk</Link>
          <Link to="/about" className="block hover:text-green-600">About Us</Link>
          <Link to="/riwayat" className="block hover:text-green-600">Riwayat Penyewaan</Link>

          <hr />

          {token && userInfo ? (
            <>
              <p className="font-bold text-green-700">{userInfo.name}</p>
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2 text-white bg-red-600 rounded-md hover:bg-red-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="w-full px-4 py-2 text-green-600 border border-green-600 rounded-md hover:bg-green-50">
                  Login
                </button>
              </Link>

              <Link to="/register">
                <button className="w-full px-4 py-2 text-white bg-green-600 rounded-md hover:bg-green-700">
                  Register
                </button>
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}