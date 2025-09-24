import { useState } from "react";
import './App.css';
import { useNavigate } from "react-router-dom";
function Ok(){
    const[ name , setname]=useState("");
    const[ email , setemail]=useState("");
    const navigate=useNavigate();
    const handaling=(e)=>{
        e.preventDefault();
    if (!name){
        alert("enter the valid name");
        return;
    }
    if(!email){
        alert("your email is not valid");
        return;
    }
    navigate('/nice');
}
return(
   <div className="div" >
    <form onSubmit={handaling}>
        <h1> School Admition</h1>
        <p>
        <label htmlFor="Name">Name:</label>
        <input type="text" name="Name" value={name} onChange={(e)=> setname(e.target.value)}></input><br/><br/>
        <label htmlFor="email" >email:</label>
        <input type="email" value={email} onChange={(e)=>setemail(e.target.value)}></input><br/><br/></p>
        <button  className="hii" type="submit">Submit</button>
    </form>
   </div>
)
}
export default Ok ;