

import axios from "axios"
import { useEffect, useState } from "react"

function Home(){
    const [frmdata,setfrmdata]=useState([])
    const [show,setshow]=useState([])
    const [editdata,seteditdata]=useState([])
    const [shw,setshw]=useState(false)
    function datainsert(e){
    const {name,value}=e.target
    setfrmdata({...frmdata,[name]:value})
    }
    function datasubmit(e){
        axios.post('http://localhost:3000/Practice',frmdata)
        .then(alert("data insert successfully"))
    }

    useEffect((e)=>{
        axios.get('http://localhost:3000/Practice')
        .then((res)=>{
            setshow(res.data)
        })
    })

function del(id){
    axios.delete(`http://localhost:3000/Practice/${id}`,frmdata)
    .then(alert("data deleted !!!"))
}
function finaledit(e){
    const {name,value}=e.target
    seteditdata({...editdata,[name]:value})
}
function editsubmit(){
axios.put(`http://localhost:3000/Practice/${editdata.id}`,editdata)
.then(alert("data edit successfully !!!!"))
}



    return(<>
    <h1>Insert form</h1>

    <form onSubmit={datasubmit}>
        Name: <input type="text" name="name" onChange={datainsert} />
        Email: <input type="email" name="email" onChange={datainsert} />
        Contact: <input type="number" name="contact" onChange={datainsert} />
        Age: <input type="number" name="age" onChange={datainsert} />
        <input type="submit" />
    </form>


    
    <table border='2px'>
        <tr>
        <th>NAME</th>
        <th>EMAIL</th>
        <th>CONTACT</th>
        <th>AGE</th>
        <th>DELETE</th>
        <th>EDIT</th>
</tr>

{
    show.map((key)=>{
        return(<>
        <tr>
            <td>{key.name}</td>
            <td>{key.email}</td>
            <td>{key.contact}</td>
            <td>{key.age}</td>
            <td><button onClick={()=>del(key.id)}>delete</button></td>
            <td><button onClick={()=>(setshw(true) ,seteditdata(key))}>edit</button></td>
        </tr>
        </>)
    })
}
    </table>
{(
    shw &&
    <form onSubmit={editsubmit}>
        Name: <input type="text" name="name" value={editdata.name} onChange={finaledit} />
        Email: <input type="email" name="email" value={editdata.email} onChange={finaledit} />
        Contact: <input type="number" name="contact" value={editdata.contact} onChange={finaledit} />
        Age: <input type="number" name="age" value={editdata.age} onChange={finaledit} />
        <input type="submit" />
    </form>
    )}
    </>)
}
export default Home

