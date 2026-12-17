import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
// import App from "../App";

function CarListing() {
  const [cars, setCars] = useState([]);
  const [searchCar, setSearchCar] = useState("");

  // NEW: filter by brand OR name (case-insensitive)
  const q = searchCar.trim().toLowerCase();
  const filteredCars = q
    ? cars.filter(
        (car) =>
          car.brand.toLowerCase().includes(q) ||
          car.name.toLowerCase().includes(q),
      )
    : cars;
  return (
    <div>
      {/* <App/> */}
      <Navbar onSearch={e.target.value} />

      {filteredCars.length === 0 ? (
        <p className="p-10 text-center text-gray-500">
          {q
            ? `No cars found for "${searchCar}". Try a brand like Toyota or a model like Ranger.`
            : "No cars available right now."}
        </p>
      ) : (
        <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredCars.map((car) => (
            <div
              key={car.id}
              className="overflow-hidden rounded-xl border border-gray-200 bg-gray-300 shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <p className="px-4 pt-3 pb-3 text-xl font-semibold text-blue-500">
                ID: {car.id}
              </p>
              <img
                src={car.imageUrl}
                alt={car.name}
                className="h-60 w-full object-cover"
              />
              <div className="p-4">
                <p className="text-2xl font-medium uppercase tracking-wide text-gray-500">
                  {car.brand}
                </p>
                <span className="text-2xl font-bold text-gray-900">
                  {car.name}
                </span>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xl text-gray-600">{car.year}</span>
                  <span className="text-3xl font-semibold text-green-700">
                    ${car.price.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default CarListing;
