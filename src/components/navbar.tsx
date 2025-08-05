import React from 'react'
interface Props{
        cartItemCount : number;
    }
const Navbar = ({cartItemCount}:Props) => {
  return (
    <div>
      navbar :
      {cartItemCount}
    </div>
  )
}

export default Navbar
