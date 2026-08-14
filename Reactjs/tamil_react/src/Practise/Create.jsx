import { useState } from "react"
import axios from "axios"
import Getdata from "./GetData";
export default function Create(){
    const apiUrl="https://6a74473715e0453fe1b4ab10.mockapi.io/api/todoapp";
    const [formdata,setformdata]=useState({
        name:"",
        email:""
    })

    const handleChange=(e)=>{
        setformdata({
            ...formdata,   // spread operator
            [e.target.name]:e.target.value
        })
    }

    const save=async (e)=>{
        e.preventDefault();
        if(!formdata.name && !formdata.email){
            alert("Fill blank fields")
        }
        else{
            console.log(formdata.name,formdata.email);
            const res=await axios.post(apiUrl,formdata);
            console.log(res.data)
        }
    }
    return(
        <div>
            <h1>Crud application</h1>
            <form action="" onSubmit={save}>
                <input type="text" placeholder="Enter name here.." formdata={formdata.name} name="name" onChange={handleChange}/>
                <input type="email" placeholder="Enter mail here.."formdata={formdata.email} name="email" onChange={handleChange}/>
                <button type="submit">Save</button>
                <button type="reset">Cancel</button>
            </form>

            <Getdata/>
        </div>
    )
}