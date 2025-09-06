import React from 'react'
// Thsi is an example for handling events

function Message() {
    function hello(){
        console.log("HEllo")
    }
  return (
    <button onClick={hello}>Click Here to Say Hello!</button>
  )
}

export default Message


// import React from 'react'


