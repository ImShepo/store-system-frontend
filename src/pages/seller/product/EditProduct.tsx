import { useEffect, useState } from "react";
import InfoDisplay from "../../../components/seller/dashboard/product/InfoDisplay";
import InfoInput from "../../../components/seller/dashboard/product/InfoInput";
import {
  addProductThunk,
  clearProductState,
  editProductThunk,
} from "../../../features/product/seller/crudProduct";
import { toast } from "react-toastify";
import {
  addImageInfo,
  clearImagesInfo,
  deleteImageInfo,
} from "../../../features/product/seller/productImagesInfo";
import RichEditor from "../../../components/seller/dashboard/RichEditor";
import { getSellerInfoThunk } from "../../../features/seller/sellerInfo";
import { useParams } from "react-router";
import { getSingleProductThunk } from "../../../features/product/singleProduct";
import { clearImageInfoState } from "../../../features/product/imagesInfo";
import useAppDispatch from "../../../hooks/useAppDispatch";
import useAppSelector from "../../../hooks/useAppSelector";

const EditProduct = () => {
  const { id } = useParams();

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState("");

  // Error Msg
  const [errorMsg, setErrorMsg] = useState("");

  const disptach = useAppDispatch();

  const { images_info, count } = useAppSelector((state) => state.imagesInfo);
  const { sellerInfo } = useAppSelector((state) => state.getSellerinfoAction);
  const { product } = useAppSelector((state) => state.singleProductAction);

  // Add Product
  const { isSuccess } = useAppSelector((state) => state.crudProductAction);

  useEffect(() => {
    disptach(getSellerInfoThunk());
  }, []);

  useEffect(() => {
    disptach(clearProductState());
    disptach(getSingleProductThunk(id));
  }, []);

  const handleImagesInfo = () => {
    for (const el of product?.images_info) {
      disptach(addImageInfo(el));
    }
  };

  const handleImagesInfoDelete = (val: any) => {
    disptach(deleteImageInfo(val));
  };

  // Handling Images Info
  useEffect(() => {
    if (
      product &&
      product?.images_info?.length > 0 &&
      images_info?.length !== product?.images_info?.length
    ) {
      disptach(clearImagesInfo());
      handleImagesInfo();
    }
  }, [product]);

  useEffect(() => {
    if (product) {
      setName(product?.name);
      setDescription(product?.description);
      setThumbnail(product?.thumbnail);
    }
  }, [product]);

  // Handle Submit Product
  function handleSubmit(e: any) {
    e.preventDefault();

    if (name === "" || description === "" || thumbnail === "" || !images_info) {
      setErrorMsg("Please fill the above field.");
      return;
    }

    let data = {
      name,
      description,
      thumbnail,
      images_info,
    };

    disptach(editProductThunk({ id, data })).then((data: any) => {
      if (data?.error?.code === "ERR_BAD_REQUEST") {
        toast.warn("User Already Exists.");
      }
      if (data?.error?.code === "ERR_NETWORK") {
        toast.error("Internal Server Error");
      }
      toast.success("Successfully Product Edited.");
      setName("");
      setDescription("");
      setThumbnail("");

      disptach(clearImagesInfo());
      disptach(clearProductState());
      return;
    });
  }

  return (
    <>
      <div className="p-10 bg-slate-200">
        <div className="bg-white p-8 rounded-md">
          <div className="mb-5">
            <h2 className="text-3xl font-bold">Edit Product</h2>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="name" className="leading-7 text-sm text-gray-600">
                Name of the Product
              </label>
              <input
                type="text"
                id="name"
                name="name"
                className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              <small
                className={
                  errorMsg && name.length === 0 ? "text-red-500" : "hidden"
                }
              >
                {errorMsg}
              </small>
            </div>
            <div className="mb-3">
              <label
                htmlFor="description"
                className="leading-7 text-sm text-gray-600"
              >
                Description
              </label>
              <RichEditor
                val={description}
                setVal={(val) => setDescription(val)}
              />
              <small
                className={
                  errorMsg && description.length === 0
                    ? "text-red-500"
                    : "hidden"
                }
              >
                {errorMsg}
              </small>
            </div>
            <div className="mb-3">
              <label htmlFor="thumbnail" className="block text-sm text-black">
                Add Thumbnail
              </label>
              <input
                type="text"
                id="thumbnail"
                name="thumbnail"
                className="w-full bg-white rounded border border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 text-base outline-none text-gray-700 py-1 px-3 leading-8 transition-colors duration-200 ease-in-out"
                value={thumbnail}
                onChange={(e) => setThumbnail(e.target.value)}
              />
              <small
                className={
                  errorMsg && thumbnail.length === 0 ? "text-red-500" : "hidden"
                }
              >
                {errorMsg}
              </small>
            </div>

            <InfoDisplay
              imagesInfo={count > 0 ? images_info : []}
              deleteInfo={handleImagesInfoDelete}
              count={count}
            />

            <InfoInput />

            <button className="text-white bg-black border-0 py-2 px-8 focus:outline-none hover:bg-gray-900 rounded text-lg w-[100%]">
              Edit Product
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default EditProduct;