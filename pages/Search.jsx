import { useSelector } from "react-redux";
import SearchBar from "../components/SearchBar";
import FilterSidebar from "../components/FilterSidebar";
import HotelCard from "../components/HotelCard";
import Pagination from "../components/Pagination";

const Search = () => {
    const { products } = useSelector((state) => state.products);
    const filters = useSelector((state) => state.search);

    // Copy products
    let filtered = [...products];

    // Search
    if (filters.search) {
        filtered = filtered.filter((item) =>
            item.title.toLowerCase().includes(filters.search.toLowerCase())
        );
    }

    // Category
    if (filters.category !== "all") {
        filtered = filtered.filter(
            (item) => item.category === filters.category
        );
    }

    // Sorting
    if (filters.sort === "low") {
        filtered.sort((a, b) => a.price - b.price);
    }

    if (filters.sort === "high") {
        filtered.sort((a, b) => b.price - a.price);
    }

    // Pagination
    const indexOfLast = filters.currentPage * filters.itemsPerPage;
    const indexOfFirst = indexOfLast - filters.itemsPerPage;
    const currentHotels = filtered.slice(indexOfFirst, indexOfLast);
    const totalPages = Math.ceil(filtered.length / filters.itemsPerPage);

    return (
        <div className="max-w-7xl mx-auto py-10">
            <SearchBar />

            <div className="grid grid-cols-12 gap-6 mt-8">
                <div className="col-span-3">
                    <FilterSidebar />
                </div>

                <div className="col-span-9">
                    <div className="grid md:grid-cols-4 gap-6">
                        {currentHotels.map((hotel) => (
                            <HotelCard key={hotel.id} hotel={hotel} />
                        ))}
                    </div>

                    <Pagination totalPages={totalPages} />
                </div>
            </div>
        </div>
    );
};

export default Search;