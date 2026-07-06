import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productSlice";
import HotelCard from "./HotelCard";

const PopularHotels = () => {
    const dispatch = useDispatch();

    const { products, loading } = useSelector(
        (state) => state.products
    );

    useEffect(() => {
        dispatch(fetchProducts());
    }, [dispatch]);

    if (loading)
        return (
            <h2 className="text-center text-2xl mt-10">
                Loading...
            </h2>
        );

    return (
        <section className="max-w-7xl mx-auto py-16">
            <h1 className="text-4xl font-bold text-center mb-10">
                Popular Hotels
            </h1>

            <div className="grid md:grid-cols-4 gap-6">
                {products.slice(0, 8).map((hotel) => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                ))}
            </div>
        </section>
    );
};

export default PopularHotels;