import { BiChevronDown } from "react-icons/bi";

type FilterBoardProps = {
  priceFrom: string;
  priceTo: string;
  setPriceFrom: (val: any) => void;
  setPriceTo: (val: any) => void;
};

const FilterBoard = ({
  priceFrom,
  priceTo,
  setPriceFrom,
  setPriceTo,
}: FilterBoardProps) => {
  return (
    <div className="hidden space-y-4 lg:block">
      <div>
        <p className="block text-lg mb-3 font-medium text-gray-700">Filtros</p>

        <div className="mt-1 space-y-2">
          <details className="overflow-hidden rounded border border-gray-300 [&_summary::-webkit-details-marker]:hidden" open>
            <summary className="flex cursor-pointer items-center justify-between gap-2 p-4 text-gray-900 transition">
              <span className="text-sm font-medium"> Precio </span>
              <span className="transition group-open:-rotate-180">
                <BiChevronDown className="text-xl" />
              </span>
            </summary>

            <div className="border-t border-gray-200 bg-white">
              <header className="flex items-center justify-between p-4">
                <span className="text-sm text-gray-700">
                  Rango de precios
                </span>

                <button
                  type="button"
                  className="text-sm text-gray-900 underline underline-offset-4"
                  onClick={() => {
                    setPriceFrom("");
                    setPriceTo("");
                  }}
                >
                  Borrar
                </button>
              </header>

              <div className="border-t border-gray-200 p-4">
                <div className="flex justify-between gap-4">
                  <label
                    htmlFor="FilterPriceFrom"
                    className="flex items-center gap-2"
                  >
                    <span className="text-sm text-gray-600">$</span>
                    <input
                      type="number"
                      id="FilterPriceFrom"
                      placeholder="Desde"
                      className="w-full bg-white rounded border border-gray-300 focus:border-0 focus:ring-2 focus:ring-indigo-200 text-sm outline-none text-gray-700 px-1 leading-8 transition-colors duration-200 ease-in-out"
                      value={priceFrom}
                      onChange={(e) => setPriceFrom(e.target.value)}
                    />
                  </label>

                  <label
                    htmlFor="FilterPriceTo"
                    className="flex items-center gap-2"
                  >
                    <span className="text-sm text-gray-600">$</span>
                    <input
                      type="number"
                      id="FilterPriceTo"
                      placeholder="Hasta"
                      className="w-full bg-white rounded border border-gray-300 focus:border-0 focus:ring-2 focus:ring-indigo-200 text-sm outline-none text-gray-700 px-1 leading-8 transition-colors duration-200 ease-in-out"
                      value={priceTo}
                      onChange={(e) => setPriceTo(e.target.value)}
                    />
                  </label>
                </div>
              </div>
            </div>
          </details>
        </div>
      </div>
    </div>
  );
};

export default FilterBoard;
