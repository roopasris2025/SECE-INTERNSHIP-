import React from 'react'

const Navbar = () => {
    const cart=[
        {
            id:1,
            name:'BlueHeaven',
            price:'600',
            instock:true
        },
        {
            id:2,
            name:'Mars',
            price:'400',
            instock:true
        },
        {
            id:3,
            name:'wishcare',
            price:'700',
            instock:true
        },
        {
            id:4,
            name:'Emolene',
            price:'450',
            instock:false
        }
    ]
  return (
    <div>
        <h1>PRODUCT DETAILS</h1>
        {cart.map((data)=>
        (
            <div key={data.id}>
            <h3>Id:{data.id}</h3>
            <p>Name:{data.name}</p>
            <p>Price:{data.price}</p>
            <p>Stock:{data.instock}</p>
            {data.instock === true ? <p>the {data.name} is instock</p> : <p>the {data.name} is not in stock</p>}
            {data.price<500 && <p>this {data.name} is below 500</p>}
            </div>
        ))}
        </div>
        
    
  )
}

export default Navbar