import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productSlice";
import HotelCard from "./HotelCard";
const FeaturedHotels = () => {
    const dispatch = useDispatch();
    const { products, loading, error } = useSelector(
        (state) => state.products
    );
    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);
    if (loading) return <h2>Loading Featured Hotels...</h2>;
    if (error) return <h2>{error}</h2>;
    const featuredHotels = products.slice(0, 8);
    return (
        <section className="featured-hotels">
            <h2>Featured Hotels</h2>
            <div className="hotel-grid">
                {featuredHotels.map((hotel) => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                ))}
            </div>
        </section>
    );
};

export default FeaturedHotels;