import MainButton from "./MainButton"
import cheese from "../assets/cheese.webp";
import apple from "../assets/Apple.jpeg";
import coriander from "../assets/coriander.webp";

const DishDetails = () => {
  return (
    <div className="pt-8">
        <div>
        <h1 className="font-bold text-3xl">Rotini Delight</h1>
        <p className="text-sm">A vibrant and flavorful pasta dish made with rotini, sun-dried tomatoes, and a rich tomatoe-based sauce.</p>
        </div>

        <div className="pt-8">
            <p className="text-neutral-600">SIZE</p>
            <div className="flex items-center pt-2 space-x-2">
            <button className='bg-black text-white px-5 py-1 rounded-full'>380g</button>
            <MainButton name={'480g'} />
            <MainButton name={'560g'} />
            </div>
        </div>

        <div className="pt-8">
            <p className="text-neutral-600">BUILD YOUR MEAL</p>
            <div className="flex items-center pt-2 space-x-4">
            <img className="w-20" src={cheese} alt="cheese_img" />
            <img className="w-20" src={apple} alt="apple_img" />
            <img className="w-20" src={coriander} alt="coriander_img" />
            </div>
        </div>

        <div className="pt-8 flex items-center justify-between">
          <div className="space-x-1.5">
            <button className="bg-gray-300 rounded-full px-1">+</button>
            <span>1</span>
            <button className="bg-gray-300 rounded-full px-2">-</button>
          </div>

          <div className="flex items-center space-x-5 bg-black text-white px-16 py-2 rounded-full">
            <p>$4.50</p>
            <p>|</p>
            <p>Add to order</p>
          </div>
        </div>
    </div>
  )
}

export default DishDetails