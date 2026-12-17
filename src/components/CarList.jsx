import CarCard from "./CarCard";

function CarList({ cars, searchCar }) {
  if (cars.length === 0) {
    return (
      <p className="p-10 text-center text-gray-500">
        No cars found{searchCar && ` for "${searchCar}"`}. Try a brand like
        Toyota or a model like Ranger.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 p-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {cars.map((car) => (
        <CarCard key={car.id} car={car} />
      ))}
    </div>
    // <CarCard key={cars.id} car={cars}/>
  );
}

export default CarList;