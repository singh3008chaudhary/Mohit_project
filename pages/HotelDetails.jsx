import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import { useDispatch } from "react-redux";
import { addToWishlist } from "../redux/wishlistSlice";
import { toast } from "react-toastify";

const HotelDetails = () => {
    const { id } = useParams();

    const dispatch = useDispatch();

    const [hotel, setHotel] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get(`/products/${id}`)
            .then((res) => {
                setHotel(res.data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [id]);

    if (loading)
        return (
            <h1 className="text-center text-3xl mt-20">
                Loading...
            </h1>
        );

    return (
        <div className="max-w-7xl mx-auto py-12 px-5">

            <div className="grid md:grid-cols-2 gap-10">

                <img
                    src={hotel.thumbnail}
                    alt={hotel.title}
                    className="w-full h-[500px] object-cover rounded-xl"
                />

                <div>

                    <h1 className="text-4xl font-bold">
                        {hotel.title}
                    </h1>

                    <p className="text-gray-600 mt-5">
                        {hotel.description}
                    </p>

                    <h2 className="text-3xl font-bold text-blue-600 mt-5">
                        ${hotel.price}
                    </h2>

                    <p className="mt-4">
                        ⭐ Rating: {hotel.rating}
                    </p>

                    <p className="mt-2">
                        Category: {hotel.category}
                    </p>

                    <p className="mt-2">
                        Brand: {hotel.brand}
                    </p>

                    <p className="mt-2 text-green-600 font-semibold">
                        Available
                    </p>

                    <div className="flex gap-5 mt-8">

                        <button
                            onClick={() => {
                                dispatch(addToWishlist(hotel));
                                toast.success("Added to Wishlist");
                            }}
                            className="bg-pink-500 text-white px-6 py-3 rounded-lg"
                        >
                            ❤️ Wishlist
                        </button>

                        <button
                            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
                        >
                            Book Now
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default HotelDetails;