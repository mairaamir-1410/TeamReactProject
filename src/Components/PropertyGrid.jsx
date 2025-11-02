import React from "react";
import { FaBed, FaBath, FaRulerCombined, FaBuilding } from "react-icons/fa";
import Img1 from "../assets/p-1.jpg";
import Img2 from "../assets/p-2.jpg";
import Img3 from "../assets/p-3.jpg";
import Img4 from "../assets/p-4.jpg";
import Img5 from "../assets/p-5.jpg";
import Img6 from "../assets/p-6.jpg";
import Img7 from "../assets/p-7.jpg";
import Img8 from "../assets/p-8.jpg";
import Img9 from "../assets/p-9.jpg";
import Img10 from "../assets/p-10.jpg";

const properties = [
  { image: Img1, title: "Dvilla Residence Batu", location: "Jl. Lemu Lawu", price: 9830, status: "For Rent", beds: 5, baths: 4, area: 1400, floors: 3 },
  { image: Img2, title: "PK Villa House", location: "Jl. Boulevard Cicalengka", price: 6920, status: "Sold", beds: 6, baths: 5, area: 1700, floors: 3 },
  { image: Img3, title: "Tunggis Luxury", location: "Jl. Cirebon W1 58413", price: 70245, status: "For Sale", beds: 4, baths: 3, area: 1200, floors: 2 },
  { image: Img4, title: "Modern Villa", location: "Jl. Sunset Valley", price: 9830, status: "For Sale", beds: 4, baths: 3, area: 1500, floors: 2 },
  { image: Img5, title: "Oceanview Cottage", location: "Jl. Pantai Indah", price: 9830, status: "For Rent", beds: 3, baths: 2, area: 900, floors: 1 },
  { image: Img6, title: "Hilltop Haven", location: "Jl. Bukit Tinggi", price: 12000, status: "For Sale", beds: 5, baths: 4, area: 1600, floors: 2 },
  { image: Img7, title: "Greenwood Estate", location: "Jl. Hijau Raya", price: 8500, status: "For Rent", beds: 3, baths: 2, area: 1100, floors: 1 },
  { image: Img8, title: "Palm Villa", location: "Jl. Kelapa Muda", price: 15000, status: "For Sale", beds: 4, baths: 3, area: 1400, floors: 2 },
  { image: Img9, title: "Sunrise Bungalow", location: "Jl. Mentari Timur", price: 9800, status: "For Rent", beds: 2, baths: 2, area: 800, floors: 1 },
  { image: Img10, title: "City Loft", location: "Jl. Pusat Kota", price: 11000, status: "For Sale", beds: 2, baths: 1, area: 900, floors: 1 },
];

export default function PropertyGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {properties.map((property, index) => (
        <div key={index} className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition">
          <img src={property.image} alt={property.title} className="w-full h-48 object-cover" />
          <div className="p-4">
            <div className="flex justify-between items-center mb-2">
              <span
                className={`text-xs font-semibold px-2 py-1 rounded-full ${
                  property.status === "For Rent"
                    ? "bg-green-100 text-green-600"
                    : property.status === "For Sale"
                    ? "bg-orange-100 text-orange-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {property.status}
              </span>
              <span className="text-lg text-gray-700 font-bold">${property.price}</span>
            </div>
            <h2 className="text-lg font-bold text-gray-800">{property.title}</h2>
            <p className="text-sm text-gray-600 mb-2">{property.location}</p>
            <div className="flex flex-wrap gap-4 text-xs text-gray-600 mb-2">
              <span className="flex items-center gap-1"><FaBed />{property.beds} Beds</span>
              <span className="flex items-center gap-1"><FaBath />{property.baths} Bath</span>
              <span className="flex items-center gap-1"><FaRulerCombined />{property.area} sqft</span>
              <span className="flex items-center gap-1"><FaBuilding />{property.floors} Floor</span>
            </div>
            <div className="flex justify-end">
              <button className="text-sm text-blue-600 hover:underline">More Inquiry &rarr;</button>
           
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
