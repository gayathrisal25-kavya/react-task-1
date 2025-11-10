import React from 'react'

function mapping() {
    const products=[
        {name:"Laptop",price:5000},
        {name: "phone",price: 2500},
        {name: "Headphones",price: 3000}
    ];
  return (
    <div>
        <h2>Product List</h2>
        <ul>
            {products.map((product,index)=>(<li key={index}>{product.name}-${product.price}</li>))}
        </ul>
    </div>
  )
}

export default mapping