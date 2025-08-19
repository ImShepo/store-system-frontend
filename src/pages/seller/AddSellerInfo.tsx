import { useState, useEffect } from "react";
import useAppDispatch from "../../hooks/useAppDispatch";
import { addSellerInfoThunk } from "../../features/seller/crudsellerinfo";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

const LINK_REGEX =
  /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;

const SellerInfo = () => {
  const [companyName, setCompanyName] = useState("");
  const [companyPhone, setCompanyPhone] = useState("");
  const [identityProof, setIdentityProof] = useState("");
  const [taxNumber, setTaxNumber] = useState("");

  const [companyWebsite, setCompanyWebsite] = useState("");
  const [validCompanyWebsite, setValidCompanyWebsite] = useState(false);
  const [companyWebsiteFocus, setCompanyWebsiteFocus] = useState(false);

  const [error, setError] = useState("");

  useEffect(() => {
    setValidCompanyWebsite(LINK_REGEX.test(companyWebsite));
  }, [companyWebsite]);

  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  function handleSubmit(e: any) {
    e.preventDefault();

    let isValidWebsite = LINK_REGEX.test(companyWebsite);

    if (
      companyName === "" ||
      !isValidWebsite ||
      taxNumber === "" ||
      companyPhone === "" ||
      identityProof === ""
    ) {
      setError("Por favor complete todos los campos correctamente.");
      return;
    }

    let data = {
      company_name: companyName,
      company_website: companyWebsite,
      phone: companyPhone,
      identity_proof: identityProof,
      tax_info: taxNumber,
    };

    dispatch(addSellerInfoThunk(data)).then((data: any) => {
      if (data?.error?.code === "ERR_BAD_REQUEST") {
        toast.warn("La empresa ya existe.");
        return;
      }
      if (data?.error?.code === "ERR_NETWORK") {
        toast.error("Error interno del servidor.");
        return;
      }
      toast.success("Información agregada exitosamente.");
      localStorage.setItem("address", "true");
      navigate("/seller/dashboard");
    });

    setCompanyName("");
    setTaxNumber("");
    setIdentityProof("");
    setCompanyPhone("");
    setCompanyWebsite("");
  }

  return (
    <section className="flex justify-center items-center w-full h-[100vh]">
      <div className="w-[100%]">
        <h2 className="text-2xl text-center font-semibold text-gray-700 capitalize">
          Información de la Empresa
        </h2>
        <div className="max-w-4xl p-6 mx-auto bg-white rounded-md shadow-lg w-[70%]">
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2">
              <div>
                <label className="text-gray-700" htmlFor="companyName">
                  Nombre de la Empresa
                </label>
                <input
                  id="companyName"
                  type="text"
                  className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                />
                {error && companyName.length === 0 ? (
                  <small className="text-red-500">{error}</small>
                ) : (
                  ""
                )}
              </div>

              <div>
                <label className="text-gray-700" htmlFor="companyWebsite">
                  Sitio Web de la Empresa (Link)
                </label>
                <input
                  id="companyWebsite"
                  type="text"
                  className={`block w-full px-4 py-2 mt-2 text-gray-700 bg-white border ${
                    companyWebsiteFocus &&
                    (validCompanyWebsite ? "border-gray-200" : "border-red-500")
                  } rounded-md  focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring`}
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                  onFocus={() => setCompanyWebsiteFocus(true)}
                  onBlur={() => setCompanyWebsiteFocus(false)}
                />
                {error && companyWebsite.length === 0 ? (
                  <small className="text-red-500">{error}</small>
                ) : (
                  ""
                )}
              </div>

              <div>
                <label className="text-gray-700" htmlFor="companyPhone">
                  Teléfono
                </label>
                <input
                  id="companyPhone"
                  type="number"
                  className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
                  value={companyPhone}
                  onChange={(e) => setCompanyPhone(e.target.value)}
                />
                {error && companyPhone.length === 0 ? (
                  <small className="text-red-500">{error}</small>
                ) : (
                  ""
                )}
              </div>

              <div>
                <label className="text-gray-700" htmlFor="identityProof">
                  Documento de Identidad (Link)
                </label>
                <input
                  id="identityProof"
                  type="text"
                  className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
                  value={identityProof}
                  onChange={(e) => setIdentityProof(e.target.value)}
                />
                {error && identityProof.length === 0 ? (
                  <small className="text-red-500">{error}</small>
                ) : (
                  ""
                )}
              </div>

              <div>
                <label className="text-gray-700" htmlFor="taxNumber">
                  Número de Identificación Tributaria
                </label>
                <input
                  id="taxNumber"
                  type="text"
                  className="block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40 focus:outline-none focus:ring"
                  value={taxNumber}
                  onChange={(e) => setTaxNumber(e.target.value)}
                />
                {error && taxNumber.length === 0 ? (
                  <small className="text-red-500">{error}</small>
                ) : (
                  ""
                )}
              </div>
            </div>

            <div className="flex justify-center mt-6">
              <button className="text-white bg-black border-0 py-2 px-8 focus:outline-none hover:bg-gray-900 rounded text-lg w-[100%]">
                Guardar
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default SellerInfo;