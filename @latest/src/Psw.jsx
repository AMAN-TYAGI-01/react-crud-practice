import { useState } from "react";

function Psw(){
    const [password,setpassword]=useState('*****')
    
    function Pssw(){
        let store=Math.random().toString(36).slice(1,6)
        setpassword(store)

    }
    return (<>
    
    <h1>{password}</h1>
    <button onClick={Pssw}>GENRATE PASSWORD</button>

    </>)
}
export default Psw