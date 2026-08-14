import { useLayoutEffect, useState } from "react";

function Layout(){
    const [device,setDevice]=useState("Mobile")

    const checkDevice=()=>{
        if (window.innerWidth<=550){
            setDevice("Mobile")
        }
        else{
            setDevice("Laptop")
        }
    }

    useLayoutEffect(()=>{
       checkDevice();
      window.addEventListener("resize",checkDevice);
      return ()=>window.removeEventListener("resize",checkDevice);
    },[device])
    return(
        <div>
            <h1>
                Your are using {device}
            </h1>

            {
                device === "Mobile" ? <img src="https://cdn.vectorstock.com/i/1000v/23/56/mobile-phone-icon-vector-2382356.jpg" alt="" /> :<img src="https://cdn.vectorstock.com/i/1000v/90/42/computer-laptop-icon-image-vector-11249042.jpg"/>
            }
        </div>
    )
}

export default Layout;