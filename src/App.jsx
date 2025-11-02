import React from "react";
import Navbar from "./Navbar";
import FilterSidebar from "./Components/FilterSidebar";
import PropertyGrid from "./Components/PropertyGrid";

function App() {
  return (
    <>
      <Navbar />
      <div className="flex gap-6 p-6 bg-gray-50 min-h-screen">
        {/* Sidebar on left */}
        <div className="w-full lg:w-1/4">
          <FilterSidebar />
        </div>
        {/* Property Grid on right */}
        <div className="flex-1">
          <PropertyGrid />
        </div>
      </div>
    </>
  );
}

export default App;
