import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAppSelector from "../../../hooks/useAppSelector";
import useAppDispatch from "../../../hooks/useAppDispatch";
import {
  cleargetAddressState,
  getAddressThunk,
} from "../../../features/address/address";
import {
  clearCrudAddressState,
  deleteAddressThunk,
} from "../../../features/address/crudaddress";
import { toast } from "react-toastify";
import {
  addOrderThunk,
  clearCrudOrderState,
} from "../../../features/order/crudOrder";

interface CheckoutFormProps {
  cartId: string;
  totalPrice: number;
}

const CheckoutForm = ({ cartId, totalPrice }: CheckoutFormProps) => {
  const [addressId, setAddressId] = useState("");
  const [paymentType, setPaymentType] = useState("");

  const { addresses } = useAppSelector((state) => state.getAddressAction);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    dispatch(cleargetAddressState());
    dispatch(getAddressThunk());
  }, []);

  function handleDeleteAddress(id: string) {
    dispatch(clearCrudAddressState());
    dispatch(deleteAddressThunk(id));
  }

  function handlePayment() {
    if (addressId === "") {
      toast.warn("Por favor selecciona o agrega una dirección de envío.");
      return;
    }

    if (paymentType === "") {
      toast.warn("Por favor selecciona un método de pago.");
      return;
    }

    let orderData = {
      cartproductId: cartId,
      addressproductId: addressId,
      payment_type: paymentType,
      payment_status: false,
      is_delivered: false,
      total: totalPrice,
    };

    dispatch(clearCrudOrderState());
    dispatch(addOrderThunk(orderData)).then((data: any) => {
      if (data?.error?.code === "ERR_BAD_REQUEST") {
        toast.warn("Ocurrió un error. Por favor intenta nuevamente.");
        return;
      }
      if (data?.error?.code === "ERR_NETWORK") {
        toast.error("Error interno del servidor.");
        return;
      }
      toast.success("¡Pedido realizado con éxito!");
      navigate("/");
    });
  }

  return (
    <div className="bg-white py-12 md:py-24">
      <div className="mx-auto max-w-lg px-4 lg:px-8">
        <div className="mb-4">
          <div className="flex justify-between items-center">
            <p className="text-sm font-medium text-gray-700">
              Dirección de entrega
            </p>
            <Link to="/add/address">
              <button className="px-4 py-2 text-sm font-medium tracking-wide text-white capitalize transition-colors duration-300 transform bg-black rounded-lg hover:bg-gray-800 focus:outline-none focus:ring focus:ring-blue-300 focus:ring-opacity-80">
                Agregar dirección
              </button>
            </Link>
          </div>
          {addresses !== undefined && addresses[0] !== undefined ? (
            addresses?.map((product) => {
              return (
                <div key={product?.productId} className="mt-4">
                  <div className="flex justify-end items-center">
                    <Link to={`/edit/address/${product?.productId}`}>
                      <button className="px-2 py-1 text-sm font-medium tracking-wide capitalize">
                        Editar
                      </button>
                    </Link>
                    <button
                      className="px-2 py-1 text-sm font-medium text-red-500 tracking-wide capitalize"
                      onClick={() => handleDeleteAddress(product?.productId)}
                    >
                      Eliminar
                    </button>
                  </div>
                  <input
                    className="peer sr-only"
                    id={product?.productId}
                    type="radio"
                    tabIndex={-1}
                    name="option"
                    value={product?.productId}
                    onChange={(e) => setAddressId(e.target.value)}
                  />
                  <label
                    htmlFor={product?.productId}
                    className="block w-full rounded-lg border border-gray-200 p-3 hover:border-black peer-checked:border-black peer-checked:bg-black peer-checked:text-white"
                    tabIndex={0}
                  >
                    <span className="text-sm font-medium">
                      {product?.address_type}
                    </span>
                    <p className="text-sm">
                      {product?.address_line_1 +
                        ", " +
                        product?.address_line_2 +
                        ", " +
                        product?.country}
                    </p>
                  </label>
                </div>
              );
            })
          ) : (
            <small className="text-gray-500">
              No hay direcciones guardadas. Por favor agrega una dirección de
              envío.
            </small>
          )}
        </div>

        <div className="inline-flex items-center">
          <label className="relative flex cursor-pointer items-center rounded-full p-3" htmlFor="cash" >
            <input id="cash" name="payment" type="radio" className="peer relative h-5 w-5 cursor-pointer appearance-none rounded-full border border-gray-200 checked:border-black checked:bg-black" value="cash" checked={paymentType === "cash"} onChange={(e) => setPaymentType(e.target.value)} />
            <span className="ml-2">Pago contra entrega</span>
          </label>
        </div>

        <div className="col-span-6">
          <button
            onClick={() => handlePayment()}
            className="block w-full rounded-md bg-black p-2.5 text-sm text-white transition hover:shadow-lg"
          >
            Realizar pedido
          </button>
        </div>
      </div>
    </div >
  );
};

export default CheckoutForm;