import React, { useReducer } from 'react'

export default function DemoReducer() {
    const reduce=(state,action)=>{
        console.log(state,action)
        if (action.type==="increment"){
            return {count:state.count+1}
        }
        else if(action.type==="decrement"){
            return {count:state.count-1}
        }
    };
    const initialState={count:0};
    const [state,dispatch]=useReducer(reduce,initialState)
  return (
    <div>
        <h4>Reducers <br />
            {state.count}
        </h4>
        <button onClick={()=>dispatch({type:"increment"})}>
            Addition
        </button>
        <button onClick={()=>dispatch({type:"decrement"})}>
            minus
        </button>
    </div>
  )
}
