import { useState } from "react";
import Navbar from "../components/Navbar";

// slug = the brand's name on Simple Icons (cdn.simpleicons.org)
const BRANDS = [
  { name: "Toyota", slug: "toyota" },
  { name: "Lexus", slug: "lexus" },
  { name: "Ford", slug: "ford" },
  { name: "Honda", slug: "honda" },
  { name: "Hyundai", slug: "hyundai" },
];

function BrandCard({ name, slug }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex flex-col items-center rounded-xl bg-white p-6 shadow">
      {failed ? (
        // Shows the first letter if the logo can't load
        <div className="flex h-24 w-24 items-center justify-center rounded-lg bg-neutral-800 text-4xl font-bold text-[#f5b335]">
          {name[0]}
        </div>
      ) : (
        <img
          src={`https://cdn.simpleicons.org/${slug}`}
          alt={`${name} logo`}
          onError={() => setFailed(true)}
          className="h-24 w-24 object-contain"
        />
      )}

      <h2 className="mt-4 text-2xl font-bold text-gray-900">{name}</h2>

      <button
        type="button"
        className="mt-4 cursor-pointer rounded-lg border-2 border-[#12304a] bg-transparent px-6 py-2.5 text-base font-semibold text-[#12304a] hover:bg-[#12304a] hover:text-white focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-sky-600"
      >
        Read more
      </button>
    </div>
  );
}

export default function Brands() {
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gray-100 px-5 py-12">
        <div className="mx-auto max-w-5xl">
          <h1 className="text-4xl font-bold text-gray-900">Car Brands</h1>

          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((b) => (
              <BrandCard key={b.slug} name={b.name} slug={b.slug} />
            ))}
          </div>
        </div>
      </main>
    </>
  );
}