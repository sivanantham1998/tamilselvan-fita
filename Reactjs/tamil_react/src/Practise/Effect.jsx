import { useContext, useEffect, useState } from "react";
import { democontext } from "../App";

function Effect(){
    const [count,setCount]=useState(0);
    const getFunction=()=>{
        setCount(count+1)
    }
    useEffect(()=>{
        console.log("Use effect working");
        fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json));


      document.title="Button clicked:"+count
    },[count])
    //use context

    const data=useContext(democontext)
    console.log(data)
    return(
        <div className="eff">
            <h1>
                {data} <br />
                Using use Effect <br />
                Count is {count}
            </h1>
            <button onClick={getFunction}>
                Click to add
            </button>
        </div>
    )
}
export default Effect;