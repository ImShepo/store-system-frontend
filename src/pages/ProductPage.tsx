import { useNavigate, useParams } from "react-router";
import ProductCard from "../components/users/Product/ProductCard";
import useAppSelector from "../hooks/useAppSelector";
import useAppDispatch from "../hooks/useAppDispatch";
import { useEffect } from "react";
import {
  clearSingleProduct,
  getSingleProductThunk,
} from "../features/product/singleProduct";

const ProductPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { product, isLoading } = useAppSelector(
    (state) => state.singleProductAction
  );
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(clearSingleProduct());
    dispatch(getSingleProductThunk(id));
  }, []);

  if (isLoading) {
    return <p>Cargando producto...</p>;
  }

  if (!product) {
    return <p>No se encontró el producto.</p>;
  }

  console.log(product.thumbnail);

  return (
    <div className="p-4">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-gray-100 rounded hover:bg-gray-300"
      >
        ← Volver
      </button>

      <ProductCard
        productId={product?.productId}
        name={product?.name}
        description={product?.description}
        price={product?.price}
        thumbnail={product?.thumbnail}
      />
    </div>
  );
};

export default ProductPage;
