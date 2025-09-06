import React from 'react'

function Animals() {
    // we need to use square braces for the creation of the array of bjects
    //This is the example for rendering of array Elements
    
    let animals=['Tiger','Lion','Elephant']
  return (
    <div>
        <ol>
        {animals.map((animal)=>(
            <li>
            <h1> {animal} </h1>
            </li>
        ))}
        </ol>
    </div>
  )
}

export default Animals