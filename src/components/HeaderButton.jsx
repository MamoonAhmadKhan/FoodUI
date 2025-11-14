import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const HeaderButton = ({ icon, name }) => {
  return (
    <button className='hover:bg-white hover:text-pink-700 py-1 px-5 rounded-full'><FontAwesomeIcon icon={icon} /> {name}</button>
  )
}

export default HeaderButton;