
//States in react
import React, { useState } from 'react'

const Counter = () => {
    const [count, setCount] = useState(0)//Ths is the syntax for using useState hook
    //setCount is a function when we use the useState hook
    const [factor, setFactor] = useState(1)

    function incrementcount() {
        setCount(count + factor)
    }
    function decrementcount() {
        setCount(count - factor)
    }
    function incrementFactor() {
        setFactor(factor + 1)
    }
    function decrementFactor() {
        setFactor(factor - 1)
    }


    return (
        <div>
            <h1>This is my counter : {count}</h1>

            <button onClick={incrementcount}>Increment</button>
            <button onClick={decrementcount}>Decrement</button>


            {/* this is an example of another event to demonstrate multiple events */}
            <h1>SEt my factor {factor}</h1>
            <button onClick={incrementFactor}>Increment</button>
            <button onClick={decrementFactor}>Decrement</button>



        </div>
    )
}

export default Counter
