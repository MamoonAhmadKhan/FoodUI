import CartItem from "./CartItem";
import biryani from "../assets/biryani.webp";
import pizza from "../assets/pizza.jpeg";
import orangeuice from "../assets/orangeuice.jpeg";

const Sidebar = () => {
  return (
    <div className="col-span-4 bg-gray-50 px-5 py-6 rounded-xl w-full">
      <div className="flex items-center justify-between">
        <h3 className="">My Order</h3>
        <p className="text-neutral-500">3 positions</p>
      </div>

      <div className="pt-6 flex flex-col space-y-4">
        <CartItem name={biryani} />
        <CartItem name={pizza} />
        <CartItem name={orangeuice} />
      </div>

      <div className="mt-6 border border-dashed border-gray-400"></div>
      <div className="flex items-center justify-between pt-6">
        <p className="text-neutral-500">PROMOCODE</p>
        <p>bato</p>
      </div>
      <div className="mt-6 border border-dashed border-gray-400"></div>

      <div className="flex items-center justify-between pt-6">
        <p className="text-neutral-700">DISCOUNT</p>
        <p className="text-neutral-700">-10%</p>
      </div>

            <div className="flex items-center justify-between pt-6">
        <p className="text-neutral-700">Delivery</p>
        <p className="text-neutral-700">FREE</p>
      </div>

            <div className="flex items-center justify-between pt-6 font-medium">
        <p className="">TOTAL</p>
        <p className="">$12.15</p>
      </div>
    </div>
  );
};

export default Sidebar;
