// REndering of array of objects
import React from 'react'
import Fruit from './Fruit'

function Fruits() {
    let fruits=[
        {name:'Apple',price:100},
        {name:'Mango',price:150},
        {name:'Papaya',price:50},
        {name:'Banana',price:60},
        {name:'Pineapple',price:200}
    ]
    
  return (
    <div>
        {fruits.map((fruit)=>(
            <Fruit name={fruit.name} price={fruit.price}/>
        ))}
    </div>
  )
}

export default Fruits