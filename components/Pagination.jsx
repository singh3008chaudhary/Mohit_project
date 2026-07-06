import { useDispatch, useSelector } from "react-redux";
import { setCurrentPage } from "../redux/searchSlice";

const Pagination = ({ totalPages }) => {
    const dispatch = useDispatch();
    const { currentPage } = useSelector((state) => state.search);

    return (
        <div className="flex justify-center mt-10 gap-2 flex-wrap">
            {Array.from({ length: totalPages }, (_, index) => (
                <button
                    key={index}
                    onClick={() => dispatch(setCurrentPage(index + 1))}
                    className={`px-4 py-2 rounded ${currentPage === index + 1
                            ? "bg-blue-600 text-white"
                            : "bg-gray-200"
                        }`}
                >
                    {index + 1}
                </button>
            ))}
        </div>
    );
};

export default Pagination;