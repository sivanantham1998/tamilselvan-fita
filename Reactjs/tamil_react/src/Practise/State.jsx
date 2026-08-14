import { useState } from "react"

function State_manage(){
    const [a,b]=useState("React");
    const [username,setUsername]=useState("Tamil");
    console.log(a,username)

    const [count,setCount]=useState(0)
    function add(){
        setCount(count+1)
    }
    function minus(){
        setCount(count-2)
    }
    function re(){
        setCount(0)
    }
    const imgs=[
        "https://images.unsplash.com/photo-1526779259212-939e64788e3c?fm=jpg&q=60&w=3000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8ZnJlZSUyMGltYWdlc3xlbnwwfHwwfHx8MA%3D%3D",
        "https://burst.shopifycdn.com/photos/person-stands-on-rocks-poking-out-of-the-ocean-shoreline.jpg?width=1000&format=pjpg&exif=0&iptc=0",
        "https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp"
    ]
    const [imgIndex,setimgIndex]=useState(0)
    function next(){
        setimgIndex(
            (prev)=>(prev+1)%imgs.length
        )
    }

    function prev(){
        setimgIndex(
            (prev)=>(prev-1+imgs.length)%imgs.length
        )
    }
    return(
        <div>
            <h2 onClick={()=>{
                b("Javascript");
                setUsername("Tamilselvan BE")
            }}>
                {a},Welcome {username}
            </h2>
            <p>
                The count value is {count}
            </p>
            <button onClick={add}>
                Click to Add
            </button>
            <button onClick={minus}>
                Click to Less
            </button>
            <button onClick={re}>
                Reset
            </button>

            <img src={imgs[imgIndex]} alt="" style={{height:"300px",width:"100%"}}/>
            <button onClick={prev}>Previous</button>
            <button onClick={next}>Next</button>
        </div>
    )
}

export default State_manage