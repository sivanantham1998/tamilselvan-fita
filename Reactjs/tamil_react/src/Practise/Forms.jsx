import { useMemo, useState } from "react";
import { useLocation } from "react-router-dom";

function Forms(){
    const location=useLocation()
    const user=location.state;
    console.log(user);
    
    const [name,setName]=useState("")
    const [age,setAge]=useState(0);

    const printvalue=()=>{
        console.log(name,age);
        setName("")
        setAge(0)
    }

    const [searchvalue,setSearchvalue]=useState("")
    const carBrands = [
  "Toyota",
  "Honda",
  "Hyundai",
  "Kia",
  "Suzuki",
  "Tata",
  "Mahindra",
  "Maruti Suzuki",
  "Ford",
  "Chevrolet",
  "Nissan",
  "Renault",
  "Volkswagen",
  "Skoda",
  "MG",
  "Jeep",
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Lexus",
  "Volvo",
  "Jaguar",
  "Land Rover",
  "Porsche",
  "Ferrari",
  "Lamborghini",
  "Bentley",
  "Rolls-Royce",
  "Maserati",
  "Bugatti",
  "Tesla",
  "BYD"
];

const filteredData = useMemo(() => {
  return carBrands.filter((brand) =>
    brand.toLowerCase().includes(searchvalue.toLowerCase())
  );
}, [searchvalue]);

console.log(filteredData);

console.log(filteredData)
console.log(searchvalue)
    return(
        <div>
            <input type="text" placeholder="Enter name here...." value={name} onChange={(e)=>setName(e.target.value)}/>
            <input type="number" value={age} onChange={(e)=>setAge(e.target.value)} />
            <button onClick={printvalue}>
                Click
            </button>
            <h3>
                Entered value {name} and age {age}
            </h3>
            <input type="text" placeholder="Enter search brand..."  value={searchvalue} onChange={(e)=>setSearchvalue(e.target.value)}/>
            
        </div>
    )
}

export default Forms;