import React from 'react'
import {  ShoppingCart } from 'lucide';

const Header = () => {
  return (
    <div>

<div className='p-5 '>

<div className='w-3 h-4'>
  <ShoppingCart />
</div>

<CategoryTab/>

</div>

    </div>
  )
}

export default Header