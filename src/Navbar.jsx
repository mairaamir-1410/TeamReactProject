import React from "react";
import { FaBell, FaMoon } from "react-icons/fa";

export default function Navbar() {
  return (
    <nav className="bg-white shadow px-6 py-4 flex flex-row justify-between items-center gap-4">
      {/* Left */}
      <h1 className="text-xl font-bold text-gray-800">Listing Grid</h1>
      {/* Center - Search Bar */}
      <div className="flex items-center border rounded-full px-4 py-2 w-full max-w-md bg-gray-50">
        <input
          type="text"
          placeholder="Search properties..."
          className="w-full bg-transparent outline-none text-sm text-gray-700"
        />
        <button className="ml-2 text-blue-600 font-semibold hover:underline">
          Search
        </button>
      </div>
      {/* Right */}
      <div className="flex gap-4 items-center text-sm text-gray-600">
        <span>Real Estate</span>
        <span>Listing Grid</span>
        <FaBell />
        <FaMoon />
        <img src="https://randomuser.me/api/portraits/men/32.jpg" className="w-8 h-8 rounded-full" alt="User" />
      </div>
    </nav>
  );
}
