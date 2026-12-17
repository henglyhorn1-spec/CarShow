import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Filter from "./components/Filter";
import CarList from "./components/CarList";
import SearchNavbar from "./components/SearchNavbar";

function CarListing() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchCar, setSearchCar] = useState("");
  const [brand, setBrand] = useState("");

  useEffect(() => {
    fetch("/src/data/Data.json")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load data");
        return res.json();
      })
      .then((data) => {
        setCars(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const brands = [...new Set(cars.map((car) => car.brand))];

  const q = searchCar.trim().toLowerCase();
  const filteredCars = cars.filter((car) => {
    const matchesSearch =
      !q ||
      car.brand.toLowerCase().includes(q) ||
      car.name.toLowerCase().includes(q);
    const matchesBrand = !brand || car.brand === brand;
    return matchesSearch && matchesBrand;
  });

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div className="min-h-screen w-full">
      <div className="flex w-full items-center gap-3 p-6">
        <Navbar value={searchCar} onChange={setSearchCar}/>
        <div className="gap-{100px} flex gap-3 ml-90 ">
        <SearchNavbar value={searchCar} onChange={setSearchCar} />
        <Filter brands={brands} brand={brand} onBrandChange={setBrand} />
        </div>
      </div>
      <CarList cars={filteredCars} searchCar={searchCar} />
    </div>
  );
}

export default CarListing;