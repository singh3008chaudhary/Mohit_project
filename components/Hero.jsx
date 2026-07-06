const Hero = () => {
    return (
        <div
            className="h-[90vh] bg-cover bg-center flex items-center justify-center"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1566073771259-6a8506099945')",
            }}
        >
            <div className="bg-black/60 p-10 rounded-xl text-center">
                <h1 className="text-5xl font-bold text-white">
                    Find Your Dream Hotel
                </h1>

                <p className="text-white mt-4 text-lg">
                    Book luxury hotels at the best price.
                </p>


            </div>
        </div>
    );
};

export default Hero;