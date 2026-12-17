import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "../App";
import Contact from "../pages/Contact";
import CarListing from "../pages/CarListing";
import BrandCard from "../pages/BrandCard";

export default function RouteP() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/cars" element={<CarListing />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/brand" element={<BrandCard />} />
      </Routes>
    </BrowserRouter>
  );
}