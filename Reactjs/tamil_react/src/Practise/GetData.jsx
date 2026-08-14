import axios from "axios";
import { useEffect, useState } from "react";

export default function Getdata(){
    const [data,setData]=useState([])
    const apiUrl="https://6a74473715e0453fe1b4ab10.mockapi.io/api/todoapp";
    useEffect(()=>{
        axios.get(apiUrl).then((s)=>{
            console.log(s.data)
            setData(s.data)
        }).catch((err)=>{
            console.log(err)
        })
    },[])

    const remove=(id)=>{
        console.log(apiUrl+"/"+id)
        axios.delete(apiUrl+"/"+id).then((s)=>{
            setData(s.data)
            alert("data removed")
        }).catch((err)=>{
            console.log(err)
        })
    }

    const edit=(item)=>{
        console.log(item);
        const new_name=prompt("Enter new name");
        const new_email=prompt("Enter new mail");
        axios.put(apiUrl+"/"+item.id,{name:new_name,email:new_email}).then((s)=>{
            alert("Data updated!!!")
        }).catch((err)=>{
            console.log(err);
        })
    }
    return(
        <div>
            <h3>
                Get data
            </h3>
            <ul>
                {
                    data.map((item,index)=>{
                        return <li key={item.id}>
                            {item.name},{item.email} --- <button onClick={()=>remove(item.id)}>Delete</button> --- <button onClick={()=>edit(item)}>Edit</button>
                        </li>
                    })
                }
            </ul>
        </div>
    )
}