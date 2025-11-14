import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import HeaderButton from './HeaderButton'
import { faBowlFood, faCakeCandles, faLeaf, faMagnifyingGlass, faPizzaSlice, faWineGlass } from '@fortawesome/free-solid-svg-icons'

const Header = () => {
  return (
    <div className='flex items-center justify-between bg-gray-50 px-5 py-4 rounded-full'>
      <div className="logo">
        <h1 className='font-bold text-2xl text-red-600'>FOODLY</h1>
      </div>
      <div className="links flex items-center justify-center space-x-8">
        <button className='bg-white text-pink-700 py-1 px-5 rounded-full'><FontAwesomeIcon icon={faBowlFood} /> Main Dishes</button>
        <HeaderButton icon={faLeaf} name={'Vegan'} />
        <HeaderButton icon={faPizzaSlice} name={'Street Food'} />
        <HeaderButton icon={faCakeCandles} name={'Desserts'} />
        <HeaderButton icon={faWineGlass} name={'Drinks'} />
      </div>
      <div className="cartIcon flex items-center justify-center space-x-3">
         <FontAwesomeIcon icon={faMagnifyingGlass} />
        <button className='bg-red-600 text-white px-5 py-1 rounded-full'>
          Cart
        </button>
      </div>
    </div>
  )
}

export default Header