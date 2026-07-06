import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Search from "../pages/Search";
import HotelDetails from "../pages/HotelDetails";
import Wishlist from "../pages/Wishlist";
import Contact from "../pages/Contact";

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/search" element={<Search />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/details/:id" element={<HotelDetails />} />
        </Routes>
    );
};

export default AppRoutes;