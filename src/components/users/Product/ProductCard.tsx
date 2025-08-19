import { useState } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

type ProductCardProps = {
  productId: number;
  name: string;
  price: string;
  thumbnail: string;
  description: string;
};

const ProductCard = ({
  productId,
  name,
  price,
  thumbnail,
  description,
}: ProductCardProps): JSX.Element => {
  const [quantity, setQuantity] = useState(1);
  const [readmore, setReadMore] = useState(false);
  const navigate = useNavigate();

  function handleAddToCart() {
    toast.success(`${name} agregado al carrito (x${quantity})`);
  }

  function handleBuyNow() {
    handleAddToCart();
    navigate("/checkout");
  }
  
  return (
    <section className="text-gray-600 body-font overflow-hidden">
      <div className="container px-5 py-10 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap">
          {/* Imagen */}
          <div className="lg:w-1/2 w-full mb-6 lg:mb-0">
            <img
              alt={name}
              className="w-full h-96 object-cover rounded-lg shadow-md"
              src={thumbnail}
            />
          </div>

          {/* Info */}
          <div className="lg:w-1/2 w-full lg:pl-10">
            <h2 className="text-sm title-font text-gray-500 tracking-widest">
              Producto #{productId}
            </h2>
            <h1 className="text-gray-900 text-3xl title-font font-bold mb-4">
              {name}
            </h1>

            {/* Descripción */}
            {description &&
              (!readmore ? (
                <>
                  <p className="leading-relaxed mb-2">
                    {description.substring(0, 80)}...
                  </p>
                  <button
                    className="mb-4 text-indigo-600 font-medium"
                    onClick={() => setReadMore(true)}
                  >
                    Leer más
                  </button>
                </>
              ) : (
                <>
                  <p className="leading-relaxed mb-2">{description}</p>
                  <button
                    className="mb-4 text-indigo-600 font-medium"
                    onClick={() => setReadMore(false)}
                  >
                    Leer menos
                  </button>
                </>
              ))}

            {/* Cantidad */}
            <div className="flex items-center border-t border-b mb-6 border-gray-200 py-2">
              <span className="text-gray-500">Cantidad</span>
              <span className="ml-auto text-gray-900 flex items-center">
                <button
                  className="px-2 bg-gray-300 hover:bg-gray-400 text-lg rounded-l-md"
                  onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                >
                  -
                </button>
                <span className="px-4 py-1 border-t border-b">{quantity}</span>
                <button
                  className="px-2 bg-gray-300 hover:bg-gray-400 text-lg rounded-r-md"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  +
                </button>
              </span>
            </div>

            {/* Precio y botones */}
            <div className="flex items-center">
              <span className="title-font font-medium text-2xl text-gray-900">
                ${price}
              </span>
              <button
                className="flex ml-auto text-white bg-orange-500 border-0 py-2 px-6 focus:outline-none hover:bg-orange-600 rounded"
                onClick={handleAddToCart}
              >
                Agregar al carrito
              </button>
              <button
                onClick={handleBuyNow}
                className="flex ml-4 text-white bg-indigo-500 border-0 py-2 px-6 focus:outline-none hover:bg-indigo-600 rounded"
              >
                Comprar ahora
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductCard;