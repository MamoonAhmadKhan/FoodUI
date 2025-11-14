import React from 'react'

const MainButton = ({ name }) => {
  return (
    <button className='bg-white hover:bg-black hover:text-white px-5 py-1 rounded-full'>{name}</button>
  )
}

export default MainButton