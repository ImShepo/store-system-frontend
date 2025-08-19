import { IoCloseOutline } from "react-icons/io5";

type SideMenuProps = {
  setBar: (val: boolean) => void;
  toggleBar: boolean;
};

const SideMenu = ({ setBar, toggleBar }: SideMenuProps): JSX.Element => {
  return (
    <div
      className={`flex h-screen flex-col justify-between border-r bg-white fixed top-0 left-0 z-50 w-[20%] ${
        toggleBar
          ? "transition-all duration-300 translate-x-[0%]"
          : "transition-all duration-300 translate-x-[-130%]"
      }`}
    >
      <div className="px-4 py-6">
        <div className="flex justify-between items-center">
          <h2 className="font-extrabold uppercase lg:block text-black">
            <a href="/">Company</a>
          </h2>
          <button onClick={() => setBar(false)}>
            <IoCloseOutline className="text-black" />
          </button>
        </div>

        {/* Aquí puedes agregar enlaces estáticos si los necesitas */}
        <nav aria-label="Main Nav" className="mt-6 flex flex-col space-y-1">
          <a
            href="/shop"
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          >
            <span className="text-sm font-medium">Tienda</span>
          </a>
          <a
            href="/about"
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          >
            <span className="text-sm font-medium">Nosotros</span>
          </a>
          <a
            href="/contact"
            className="flex items-center gap-2 rounded-lg px-4 py-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700"
          >
            <span className="text-sm font-medium">Contacto</span>
          </a>
        </nav>
      </div>
    </div>
  );
};

export default SideMenu;