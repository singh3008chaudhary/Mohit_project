import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import PopularHotels from "../components/PopularHotels";
import FeaturedHotels from "../components/FeaturedHotels";

const Home = () => {
    return (
        <>
            <Hero />
            <SearchBar />
            <PopularHotels />
            <FeaturedHotels />
        </>
    );
};

export default Home;