import { useState } from "react";

function Phase(){
    let[count,setCount]=useState(0);
    let get=()=>{
        setCount(count+1);
    }
    return(
        <>
        <h1>Hellloo</h1>
        <h2>Aishu</h2>
        <h1>count:{count}</h1>
        <button onClick={get}>Click!</button>
        </>
    )
}

export default Phase;