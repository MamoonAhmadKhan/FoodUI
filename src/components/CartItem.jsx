const CartItem = ({ name }) => {
  return (
    <div className="flex items-center space-x-5 border border-dotted border-gray-500 rounded-xl px-2 py-1">
      <img className="w-28" src={name} alt="img" />
      <div>
        <div>
          <h3>Chicken Biryani</h3>
          <p className="text-neutral-500">380g</p>
        </div>

        <div className="flex items-center justify-between pt-4">
          <p className="text-pink-700">$4.50</p>
          <div className="space-x-1">
            <button className="bg-gray-300 rounded-full px-1">+</button>
            <span>1</span>
            <button className="bg-gray-300 rounded-full px-2">-</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartItem;
