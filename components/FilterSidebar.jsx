import { useDispatch, useSelector } from "react-redux";
import {
    setCategory,
    setSort,
    setPrice,
    setRating,
} from "../redux/searchSlice";

const FilterSidebar = () => {
    const dispatch = useDispatch();
    const filters = useSelector((state) => state.search);

    return (
        <div className="bg-white shadow-lg rounded-lg p-5 space-y-6">

            <h2 className="text-2xl font-bold">Filters</h2>

            {/* Category */}
            <div>
                <label className="font-semibold">Category</label>

                <select
                    value={filters.category}
                    onChange={(e) => dispatch(setCategory(e.target.value))}
                    className="w-full border p-2 rounded mt-2"
                >
                    <option value="all">All Categories</option>
                    <option value="beauty">Beauty</option>
                    <option value="fragrances">Fragrances</option>
                    <option value="furniture">Furniture</option>
                    <option value="groceries">Groceries</option>
                </select>
            </div>

            {/* Sort */}
            <div>
                <label className="font-semibold">Sort By Price</label>

                <select
                    value={filters.sort}
                    onChange={(e) => dispatch(setSort(e.target.value))}
                    className="w-full border p-2 rounded mt-2"
                >
                    <option value="">Default</option>
                    <option value="low">Low to High</option>
                    <option value="high">High to Low</option>
                </select>
            </div>

            {/* Price */}
            <div>
                <label className="font-semibold">
                    Max Price : ${filters.price}
                </label>

                <input
                    type="range"
                    min="0"
                    max="5000"
                    value={filters.price}
                    onChange={(e) => dispatch(setPrice(Number(e.target.value)))}
                    className="w-full"
                />
            </div>

            {/* Rating */}
            <div>
                <label className="font-semibold">Minimum Rating</label>

                <select
                    value={filters.rating}
                    onChange={(e) => dispatch(setRating(Number(e.target.value)))}
                    className="w-full border p-2 rounded mt-2"
                >
                    <option value="0">All</option>
                    <option value="1">1 ⭐ & Above</option>
                    <option value="2">2 ⭐ & Above</option>
                    <option value="3">3 ⭐ & Above</option>
                    <option value="4">4 ⭐ & Above</option>
                    <option value="5">5 ⭐</option>
                </select>
            </div>

        </div>
    );
};

export default FilterSidebar;