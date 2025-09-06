//Handling multiple input elements 
import React,{useState} from 'react'

function Form2() {

    const [name,setName] = useState({firstName:'',lastName:''})


    function handleSubmit(e){
        e.preventDefault()
        console.log(name)

    }
  return (
    <div>
        <h1>{name.firstName}-{name.lastName}</h1>
      <form>
        <label htmlFor="">FirstName</label>
        <input onChange={(e)=>setName({...name,firstName : e.target.value})}  type="text" value={name.firstName}  placeholder='Enter any text'/>

        <label htmlFor="">Lastname</label>
        <input onChange={(e)=>setName({...name, lastName : e.target.value})}  type="text" value={name.lastName}  placeholder='Enter any text'/>


        {/* To submit the form */}

        <button onClick={(e)=>handleSubmit(e)}>Submit</button>

      </form>
      {/* <h3>You typed: {name}</h3> */}
    </div>
  )
}

export default Form2