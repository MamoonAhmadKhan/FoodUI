import { faBars } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import MainButton from "./MainButton";
import pasta from "../assets/pasta.png";
import DishDetails from "./DishDetails";
import Footer from "./Footer";

const Main = () => {
  return (
    <div className="col-span-8 bg-gray-50 px-5 py-6 rounded-xl w-full">
      <div className="flex items-center justify-between">
        <h2 className="font-semibold">Meal Category</h2>
        <FontAwesomeIcon icon={faBars} style={{ color: "#ff0000" }} />
      </div>

      <div className="pt-5 flex items-center justify-between">
        <button className='bg-black text-white px-5 py-1 rounded-full'>Pasta</button>
        <MainButton name={"Salad"} />
        <MainButton name={"Seafood"} />
        <MainButton name={"Soups"} />
        <MainButton name={"Roasted Meats"} />
        <MainButton name={"Oven-Baked"} />
        <MainButton name={"Plant-Based"} />
      </div>

      <div className="flex justify-center space-x-2 pt-4">
        <img className="w-96" src={pasta} alt="pasta_image" />
        <DishDetails />
      </div>

      <div className="pt-12">
        <Footer />
      </div>
    </div>
  );
};

export default Main;
