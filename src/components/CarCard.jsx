function CarCard({ car }) {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-300 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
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
        <span className="text-2xl font-bold text-gray-900">{car.name}</span>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-xl text-gray-600">{car.year}</span>
          <span className="text-3xl font-semibold text-green-700">
            ${Number(car.price).toLocaleString()}
          </span>
        </div>
      </div>
      <div className="flex gap-3 justify-center pb-3">
        <button
          type="button"
          className="cursor-pointer rounded-lg border-2 border-[#12304a] bg-transparent px-6 py-3 text-base font-semibold text-[#12304a] hover:bg-[#12304a] hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:border-[#8cc4f0] dark:text-[#8cc4f0] dark:hover:bg-[#8cc4f0] dark:hover:text-[#0f171e]"
        >
          View Detail
        </button>
        <button
          type="button"
          className="cursor-pointer rounded-lg border-2 border-[#1b1b14] bg-transparent px-6 py-3 text-base font-semibold text-[#1b1b14] hover:brightness-95 hover:bg-[#149c43] hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-sky-600 dark:focus-visible:outline-sky-300"
        >
          Buy Now
        </button>
      </div>
    </div>
  );
}

export default CarCard;