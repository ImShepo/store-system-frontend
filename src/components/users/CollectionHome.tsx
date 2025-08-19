import FilterBoard from "./FilterBoard";
import ProductSection from "./ProductsCollection";
import { useEffect, useState } from "react";
import useAppSelector from "../../hooks/useAppSelector";
import useAppDispatch from "../../hooks/useAppDispatch";
import {
  clearFilteredProductState,
  getFilteredProductsThunk,
} from "../../features/product/filterproducts";

const CollectionHome = () => {
  const { products } = useAppSelector((state) => state.filteredProductsAction);

  // const [priceFrom, setPriceFrom] = useState("");
  // const [priceTo, setPriceTo] = useState("");

  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(clearFilteredProductState());
    dispatch(getFilteredProductsThunk());
  }, [dispatch]);

  return (
    <section>
      <div className="mx-auto max-w-screen-xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <header>
          <h2 className="text-xl font-bold text-gray-900 sm:text-3xl">
            Productos
          </h2>

          <p className="mt-4 max-w-md text-gray-500">
            Explora nuestra colección de productos disponibles en la tienda.
          </p>
        </header>

        <div className="mt-4 lg:mt-8 lg:grid lg:grid-cols-4 lg:items-start lg:gap-8">
          {/* <FilterBoard
            priceFrom={priceFrom}
            priceTo={priceTo}
            setPriceFrom={setPriceFrom}
            setPriceTo={setPriceTo}
          /> */}
          <ProductSection products={products} />
        </div>
      </div>
    </section>
  );
};

export default CollectionHome;