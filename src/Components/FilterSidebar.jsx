import React from 'react';

export default function FilterSidebar() {
  return (
    <div className="w-full lg:w-64 bg-white rounded-xl shadow p-5 h-fit">
      <div className="mb-5 font-bold text-sm text-gray-700">Show 15,780 Properties</div>
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Properties Location</label>
        <select className="w-full border rounded px-3 py-2 text-sm">
          <option>Choose a city</option>
          <option>Batu</option>
          <option>Colleyville</option>
          <option>McAllen</option>
        </select>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Type Of Place</label>
        <input type="text" className="w-full border rounded px-3 py-2 text-sm" placeholder="Type..." />
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Custom Price Range :</label>
        <input type="range" min="0" max="1000" className="w-full" />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>$0</span>
          <span>$1000</span>
        </div>
      </div>
      <div className="mb-4 flex gap-5">
        <fieldset>
          <legend className="block text-sm font-semibold mb-2">Accessibility Feature :</legend>
          <label className="block mb-1"><input type="checkbox" className="mr-2" /> For Rent</label>
          <label className="block"><input type="checkbox" className="mr-2" /> For Sale</label>
        </fieldset>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Properties Type :</label>
        <div className="flex flex-col gap-1">
          <label><input type="checkbox" className="mr-2" /> All Properties</label>
          <label><input type="checkbox" className="mr-2" /> Cottages</label>
          <label><input type="checkbox" className="mr-2" /> Villas</label>
          <label><input type="checkbox" className="mr-2" /> Apartment</label>
          <label><input type="checkbox" className="mr-2" /> Duplex Bungalow</label>
        </div>
      </div>
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">Bedrooms :</label>
        <div className="flex gap-2">
          <button className="border px-2 py-1 rounded bg-gray-100 text-xs">1</button>
          <button className="border px-2 py-1 rounded bg-gray-100 text-xs">2</button>
          <button className="border px-2 py-1 rounded bg-gray-100 text-xs">3</button>
          <button className="border px-2 py-1 rounded bg-gray-100 text-xs">4</button>
          <button className="border px-2 py-1 rounded bg-gray-100 text-xs">5</button>
        </div>
      </div>
      <div className="mt-6">
        <button className="w-full bg-blue-600 text-white rounded px-4 py-2 text-sm font-semibold hover:bg-blue-700 transition">
          Apply
        </button>
      </div>
    </div>
  );
}
