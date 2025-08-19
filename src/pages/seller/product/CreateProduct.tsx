import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  addProductThunk,
  clearProductState,
} from "../../../features/product/seller/crudProduct";
import {
  clearImagesInfo,
  deleteImageInfo,
} from "../../../features/product/seller/productImagesInfo";
import useAppDispatch from "../../../hooks/useAppDispatch";
import useAppSelector from "../../../hooks/useAppSelector";
import InfoDisplay from "../../../components/seller/dashboard/product/InfoDisplay";
import InfoInput from "../../../components/seller/dashboard/product/InfoInput";
import RichEditor from "../../../components/seller/dashboard/RichEditor";

const CreateProduct = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [thumbnail, setThumbnail] = useState("");
  const [price, setPrice] = useState("");

  // Error Msg
  const [errorMsg, setErrorMsg] = useState("");

  const disptach = useAppDispatch();
  const { images_info, count } = useAppSelector((state) => state.imagesInfo);

  // Add Product
  const { isSuccess } = useAppSelector((state) => state.crudProductAction);

  // Handle Submit Product
  function handleSubmit(e: any) {
    e.preventDefault();

    if (
      name === "" ||
      description === "" ||
      thumbnail === "" ||
      price === "" ||
      !images_info
    ) {
      setErrorMsg("Please fill the above field.");
      return;
    }

    let data = {
      name,
      description,
      thumbnail,
      price,
      images_info,
    };

    disptach(addProductThunk(data)).then((data: any) => {
      if (data?.error?.code === "ERR_BAD_REQUEST") {
        toast.warn("Product Already Exists.");
      }
      if (data?.error?.code === "ERR_NETWORK") {
        toast.error("Internal Server Error");
      }
      toast.success("Successfully Product Created");
      setName("");
      setDescription("");
      setThumbnail("");
      setPrice("");

      disptach(clearImagesInfo());
      disptach(clearProductState());
      return;
    });
  }

  return (
    <div className="p-10 bg-slate-200">
      <div className="bg-white p-8 rounded-md">
        <div className="mb-5">
          <h2 className="text-3xl font-bold">Add Product</h2>
        </div>
        <form onSubmit={handleSubmit}>
          {/* Name */}
          <div className="mb-3">
            <label htmlFor="name" className="leading-7 text-sm text-gray-600">
              Name of the Product
            </label>
            <input
              type="text"
              id="name"
              className="w-full bg-white rounded border border-gray-300 px-3 py-2"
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

          {/* Description */}
          <div className="mb-3">
            <label htmlFor="description" className="leading-7 text-sm text-gray-600">
              Description
            </label>
            <RichEditor val={description} setVal={(val) => setDescription(val)} />
            <small
              className={
                errorMsg && description.length === 0 ? "text-red-500" : "hidden"
              }
            >
              {errorMsg}
            </small>
          </div>

          {/* Thumbnail */}
          <div className="mb-3">
            <label htmlFor="thumbnail" className="block text-sm text-black">
              Add Thumbnail (URL)
            </label>
            <input
              type="text"
              id="thumbnail"
              className="w-full bg-white rounded border border-gray-300 px-3 py-2"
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

          {/* Price */}
          <div className="mb-3">
            <label htmlFor="price" className="block text-sm text-black">
              Price
            </label>
            <input
              type="number"
              id="price"
              className="w-full bg-white rounded border border-gray-300 px-3 py-2"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            <small
              className={
                errorMsg && price.length === 0 ? "text-red-500" : "hidden"
              }
            >
              {errorMsg}
            </small>
          </div>

          {/* Images */}
          <InfoDisplay
            imagesInfo={count > 0 ? images_info : []}
            deleteInfo={(val) => disptach(deleteImageInfo(val))}
            count={count}
          />
          <InfoInput />

          <button className="text-white bg-black w-full py-2 rounded text-lg">
            Create Product
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreateProduct;