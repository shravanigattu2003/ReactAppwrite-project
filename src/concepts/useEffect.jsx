import {useState, useEffect} from "react";
import PrimaryButton from "./PrimaryButton";

function UseEffect(){

    const [count, setCount] = useState(0);

    useEffect(()=>{
        console.log("Count value after every render: ", count);
    })
    useEffect(()=>{
        console.log("useEffect-1 has been triggered")
    })

    useEffect(()=>{
        console.log("useEffect-2 has been triggered")
    },[])

    useEffect(()=>{
        console.log("useEffect-3 has been triggered")
    },[count])

    const incrementCount = () =>{
        console.log("Increment Button has been clickeed")
        setCount(count + 1)
    }
    return (
        <>
            <h1>useEffect Hook</h1>
            <p>Count: {count}</p>  
            <PrimaryButton onClick={increment}>
                Increment
            </PrimaryButton>  
        </>
    )

}
export default UseEffect;