import { useCallback, useMemo, useState } from "react";

function MemoCallback(){
    const [num,setNum]=useState(0);

    const addition=()=>{
        setNum(num+1)
    }

    const memoValue=useMemo(()=>{
        return num*245797986875
    },[num])

    const callback=useCallback((a,b)=>{
        return num*(a+b)
    },[num])
    return(
        <div>
            <h4>
                Original value {num}
                <br />
                Memo calculation value {memoValue}
                <br />
                Callback functions {callback(2,4)}
            </h4>
            <button onClick={addition}>
                Add
            </button>
        </div>
    )
}
export default MemoCallback;