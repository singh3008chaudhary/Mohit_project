import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToWishlist } from "../redux/wishlistSlice";
import { FaHeart } from "react-icons/fa";
import { toast } from "react-toastify";

const HotelCard = ({ hotel }) => {
    const dispatch = useDispatch();
    const handleWishlist = () => {
        dispatch(addToWishlist(hotel));
        toast.success("Added to Wishlist ❤️");
    };
    return (
        <div className="shadow-lg rounded-xl overflow-hidden hover:shadow-2xl transition duration-300">
            <img
                src={hotel.thumbnail}
                alt={hotel.title}
                className="w-full h-56 object-cover"
            />
            <div className="p-4">
                <h2 className="font-bold text-xl">
                    {hotel.title}
                </h2>
                <p className="text-gray-500 mt-2">
                    ⭐ {hotel.rating}
                </p>
                <p className="font-bold text-blue-600 text-lg">
                    ${hotel.price}
                </p>
                <div className="flex gap-3 mt-4">
                    <button
                        onClick={handleWishlist}
                        className="flex-1 bg-pink-500 text-white py-2 rounded-lg"
                    >
                        <FaHeart className="inline mr-2" />
                        Wishlist
                    </button>
                    <Link
                        to={`/details/${hotel.id}`}
                        className="flex-1"
                    >
                        <button className="w-full bg-blue-600 text-white py-2 rounded-lg">
                            Details
                        </button>
                    </Link>

                </div>

            </div>
        </div>
    );
};

export default HotelCard;