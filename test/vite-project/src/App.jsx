import Hello from "./components/hello"
// import {Hello,Hi} from "./components/hello" if there are multiple exports then use this syntax
import Bye from './components/Bye'
import Animals from "./components/Animals"
import Fruits from "./components/Fruits"
import Message from "./components/message"
import Counter from "./components/Counter"
import Form from "./components/Form";
import Form2
 from "./components/Form2"
function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
{/*     This is the use Proops   
    <Hello name="Adam" phone='12346789'/>
    <Hello name="Harish" phone='5475645'/>
    <Hello name="amith" phone='567875341'/>
    <Bye/>  */ }

    {/* This is the animals componment 
    <Animals/>*/}


    {/* This is the fruits components 
    <Fruits/>*/}

    {/* // Thsi is the message component for event 
    <Message/>
    <h1>Hi Harish</h1>
    <Counter />*/}

    <Form />

    <Form2/>

    
    </>
  )
}

export default App
