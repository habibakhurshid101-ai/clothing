import React from 'react'
import Bg2 from '../../components/Bg2'
import Products from '../../components/Products'
import NewestProduct from '../../components/NewestProduct'

const Shop = () => {
  return (
    <div>
      <Bg2 />
      <Products className="mt-10 md:mt-20" />
      <NewestProduct />
    </div>
  )
}

export default Shop
