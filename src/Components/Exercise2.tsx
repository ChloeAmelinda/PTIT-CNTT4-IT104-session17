import React, { useState } from 'react'
interface product{
    id:number,
    name:string,
    price:number,
    quantity:number
}
function Exercise2() {
    let [product,setProduct] = useState<product>({
        id:1,
        name:"Jolibee",
        price:35,
        quantity:2
    })
  return (
    <div>
      <h2>Bai 2:</h2>
      <h2>Information</h2>
      <p>Id:{product.id}</p>
      <p>Name:{product.name}</p>
      <p>Price:{product.price}</p>
      <p>Quantity:{product.quantity}</p>
    </div>
  )
}

export default Exercise2
