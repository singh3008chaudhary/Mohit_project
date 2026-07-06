import { useSelector, useDispatch } from "react-redux";
import { removeFromWishlist } from "../redux/wishlistSlice";

const Wishlist = () => {
    const dispatch = useDispatch();

    const { wishlist } = useSelector(
        (state) => state.wishlist
    );

    return (
        <div className="max-w-7xl mx-auto py-10">

            <h1 className="text-4xl font-bold mb-10">
                My Wishlist
            </h1>

            {wishlist.length === 0 ? (
                <h2>No Hotels Added</h2>
            ) : (
                <div className="grid md:grid-cols-4 gap-6">

                    {wishlist.map((hotel) => (
                        <div
                            key={hotel.id}
                            className="shadow rounded-lg p-3"
                        >

                            <img
                                src={hotel.thumbnail}
                                alt={hotel.title}
                                className="h-52 w-full object-cover rounded"
                            />

                            <h2 className="font-bold mt-3">
                                {hotel.title}
                            </h2>

                            <button
                                onClick={() =>
                                    dispatch(removeFromWishlist(hotel.id))
                                }
                                className="mt-4 bg-red-500 text-white px-4 py-2 rounded"
                            >
                                Remove
                            </button>

                        </div>
                    ))}

                </div>
            )}
        </div>
    );
};

export default Wishlist;