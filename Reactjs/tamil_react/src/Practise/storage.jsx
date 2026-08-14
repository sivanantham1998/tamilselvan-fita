import { useState } from "react";
import { useParams } from "react-router-dom";
import {ToastContainer,toast,Bounce} from "react-toastify"
function Storage(){
    let {id}=useParams();
    console.log(id)
    const [name,setName]=useState("")
    const save=(e)=>{
        e.preventDefault();
       if (!name){
        toast.error("name field required!!")
       }
       else{
         localStorage.setItem("uname",name);
        sessionStorage.setItem("name",name)
        setName('')
        toast.success("Saved successfully")
       }
    }

    const remove=()=>{
        localStorage.removeItem("uname")
        sessionStorage.removeItem("name")
    }
    return(
        <div>
 <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce} />
            <h2>Local storage passing {id}</h2>
            <form onSubmit={save} onReset={remove}>
                <input type="text" placeholder="Enter name here..." value={name} onChange={(e)=>setName(e.target.value)}/>
                <button type="submit">Save</button>
                <button type="reset">Delete</button>
            </form>
        </div>
    )
}

export default Storage;