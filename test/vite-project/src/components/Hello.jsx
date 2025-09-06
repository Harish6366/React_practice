// import Hello from './components/Hello'
/*
function Hello(){
    let text="harish";
    function name(){
        return "HArish naik"
    }
    return(
        <>
        <h1>Hello React from Hello Component {10+20}</h1>
        <h2>{text}</h2>
        <h2>{name()}</h2>
        </>
    )
}
*/


//Props in REact
function Hello(props){
    return(
        <>
        <h1>Hello {props.name} {props.phone}</h1>
        
        </>
    )
}
//another efficient way to use the props 
/*
function Hi({name,phone}){
    return(
        <>
        <h1>Hello {name} {phone}</h1>
        </>
    )
}
*/
export default Hello
// export default Hi
//we cannot export functions at a time instead we can use the following way


//the below method exports both the functions but we have to make changes int he app.jsx file as import {Hello,Hi} from './components/hello';

/*
export function Hello(props){
    return(
        <>
        <h1>Hello {props.name} {props.phone}</h1>
        
        </>
    )
}
export function Hi({name,phone}){
    return(
        <>
        <h1>Hello {name} {phone}</h1>
        </>
    )
}

*/

//Rendering array elements
