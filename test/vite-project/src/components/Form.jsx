// import React from 'react'

// function Form() {
//   return (
//     <div>Form</div>
//   )
// }

// export default Form;
import React,{useState} from 'react';

function Form() {
    const [text,setText] = useState('')

  return (
    <div>
      <form>
        <input onChange={(e)=>setText(e.target.value)}  type="text" value={text}  placeholder='Enter any text'/>
      </form>
      <h3>You typed: {text}</h3>
    </div>
  );
}

export default Form;
