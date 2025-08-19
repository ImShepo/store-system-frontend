import { Link } from "react-router-dom";

const CategorySection = () => {
  return (
    <section className="text-gray-600 body-font">
      <div className="container px-5 py-16 mx-auto flex flex-wrap">
        <div className="text-center w-full mb-8 flex-wrap">
          <h1 className="lg:text-4xl min-[380px]:text-3xl font-bold text-gray-800 title-font lg:mb-0 mb-4">
            Nuestras Categorías
          </h1>
        </div>
        <section className="w-full h-screen relative overflow-hidden">
          <div className="w-full h-full relative group">
            <img
              alt="gallery"
              className="w-full h-full object-cover object-center"
              src="/images/glasses.avif"
            />
            <div className="absolute inset-0 bg-black transition-all duration-300 opacity-0 group-hover:opacity-50" />
            <Link
              to="/shop/64291ad52ff8d574a51feb97"
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white text-black p-5 w-52 text-center rounded-sm transition-all duration-300 opacity-0 group-hover:opacity-100"
            >
              Fashion
            </Link>
          </div>
        </section>
      </div>
    </section>
  );
};

export default CategorySection;
