import { useState } from "react";
import { Link } from "react-router-dom";

// label = text shown, to = page it opens
const NAV = [
  { label: "HOME", to: "/" },
  { label: "CAR LISTING", to: "/" }, // listing is on the home page for now
  { label: "Brands", to: "/brand" }, // change when you add a Brands page
  { label: "CONTACT", to: "/contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  const linkClass = (label) =>
    `cursor-pointer text-[22px] font-bold tracking-[.3px] transition-colors duration-200 hover:text-[#f5b335] active:text-[#f5b335] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f5b335] motion-reduce:transition-none ${
      active === label ? "text-[#f5b335]" : "text-neutral-800"
    }`;

  return (
    <header className="relative bg-white shadow-[0_1px_0_#eee]">
      <div className="mx-auto flex h-[58px] max-w-[1140px] justify-center items-center gap-10 px-5">
        <Link to="/" className="text-[22px] font-bold text-neutral-900">
          <span className="text-[#f5b335] mr-1.5">Car</span>Show
        </Link>

        {/* Tablet and desktop menu */}
        <nav aria-label="Main" className="hidden flex-1 gap-[26px] md:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => setActive(item.label)}
              className={linkClass(item.label)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Phone menu toggle */}
        <button
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="ml-auto flex h-10 w-10 items-center justify-center rounded-full bg-neutral-200 text-2xl transition-colors active:bg-[#f5b335] active:text-white md:hidden"
        >
          {/* ternary operator */}
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Phone dropdown */}
      {open && (
        <nav
          aria-label="Mobile"
          className="flex flex-col gap-1 border-t border-neutral-100 bg-white px-5 py-3 md:hidden"
        >
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              onClick={() => {
                setActive(item.label);
                setOpen(false);
              }}
              className={`${linkClass(item.label)} rounded-md px-2 py-0.5 active:bg-neutral-100`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}