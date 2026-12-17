import { useState } from "react";

function SearchNavbar({ value, onChange }) {
  return (
    <form
      onSubmit={(e) => e.preventDefault()}
      className="flex w-full sm:max-w-md"
    >
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search by brand or name..."
        className="w-full rounded-l-lg border border-gray-300 px-4 py-2 focus:outline-none focus:ring-1 focus:ring-blue-200"
      />
      <button
        type="submit"
        className="rounded-r-lg bg-blue-600 px-5 py-2 font-medium text-white transition hover:bg-blue-700"
      >
        Search
      </button>
    </form>
  );
}

export default SearchNavbar;