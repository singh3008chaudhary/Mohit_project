import { useDispatch } from "react-redux";
import { setSearch } from "../redux/searchSlice";

const SearchBar = () => {
    const dispatch = useDispatch();
    return (

        <div className="max-w-6xl mx-auto -mt-12 bg-white shadow-xl rounded-xl p-6">
            <div className="grid md:grid-cols-5 gap-4">
                <input
                    type="text"
                    placeholder="Location"
                    className="border p-3 rounded"
                />

                <input type="date" className="border p-3 rounded" />

                <input type="date" className="border p-3 rounded" />

                <input
                    type="number"
                    placeholder="Guests"
                    className="border p-3 rounded"
                />

                <button className="bg-blue-600 text-white rounded hover:bg-blue-700">
                    Search
                </button>
            </div>
            <input
                type="text"
                placeholder="Search Hotels..."
                className="w-full border rounded-lg p-3"

                onChange={(e) => dispatch(setSearch(e.target.value))}
            />
        </div>
    );
};

export default SearchBar;