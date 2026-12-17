import React from 'react'

function Filters({ brands, brand, onBrandChange }) {
  return (
    <select
      value={brand}
      onChange={(e) => onBrandChange(e.target.value)}
      className="rounded-lg border border-gray-300 px-4 py-2"
    >
      <option value="">All brands</option>
      {brands.map((b) => (
        <option key={b} value={b}>
          {b}
        </option>
      ))}
    </select>
  );
}

export default Filters;
