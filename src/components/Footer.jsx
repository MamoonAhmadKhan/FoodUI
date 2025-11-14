import CartItem from './CartItem'
import biryani from "../assets/biryani.webp";
import pizza from "../assets/pizza.jpeg";
import orangeuice from "../assets/orangeuice.jpeg";

const Footer = () => {
  return (
    <div>
        <h3 className='text-sm text-gray-600'>RECOMMENDED PAIRINGS</h3>
        <div className='flex items-center pt-4 space-x-2'>
            <CartItem name={biryani} />
            <CartItem name={pizza} />
            <CartItem name={orangeuice} />
        </div>
    </div>
  )
}

export default Footer