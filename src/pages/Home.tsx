import { Link } from "react-router-dom";
import CategorySection from "../components/users/Home/CategorySection";
import ProductsLineup from "../components/users/Home/ProductsLineup";
import Hero from "../components/users/herosection/Hero";
import HeroSlider from "../components/users/herosection/Slider";
import { getAllHomeProductsThunk } from "../features/product/user/allProducts";
import useAppDispatch from "../hooks/useAppDispatch";
import useAppSelector from "../hooks/useAppSelector";
import { useEffect } from "react";

const Home = () => {
  const { products } = useAppSelector((state) => state.allProducts);
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(getAllHomeProductsThunk());
  }, []);

  return (
    <>
      <HeroSlider autoPlay={true} infinite={true}>
        <Hero
          fTitle="Moda"
          lTitle="Colecciones"
          link="/shop"
          mainImg="/images/womenfashion.jpg"
          oneImg="/images/glasses.avif"
          twoImg="/images/shoes.webp"
          bgColor="bg-slate-200"
        />
      </HeroSlider>
      <ProductsLineup
        title="Productos Recientes"
        mappedProducts={products?.map((product, index) => {
          if (index <= products.length - 1 && index >= products.length - 4) {
            return (
              <li>
                <Link
                  to={`/products/${product?.productId}`}
                  key={product?.productId}
                  className="block overflow-hidden group"
                >
                  <img
                    src={product?.thumbnail}
                    alt=""
                    className="h-[350px] w-full object-cover transition duration-500 group-hover:scale-105 sm:h-[450px]"
                  />

                  <div className="relative pt-3 bg-white">
                    <h3 className="text-xs text-gray-700 group-hover:underline group-hover:underline-offset-4">
                      {product?.name}
                    </h3>

                    <p className="mt-2">
                      <span className="sr-only"> Precio regular </span>

                      {product?.discount ? (
                        <>
                          <span className="tracking-wider text-xs line-through text-gray-900">
                            ₹{product?.images_info[0]?.price}
                          </span>
                          <span className="tracking-wider text-gray-900">
                            ₹
                            {Math.round(
                              product?.images_info[0]?.price -
                                (product?.images_info[0]?.price *
                                  product?.discount?.discount_percentage) /
                                  100
                            )}
                          </span>
                        </>
                      ) : (
                        <span className="tracking-wider text-gray-900">
                          ₹{product?.images_info[0]?.price}
                        </span>
                      )}
                    </p>
                  </div>
                </Link>
              </li>
            );
          }
        })}
      />
      <CategorySection />
    </>
  );
};

export default Home;