import  { useState } from 'react'
import "./Student.css"

function Student() {
    const[name,setName] = useState("");
    const[dob,setDob] = useState("");
    const[gender,setGender] = useState("");
    const[email,setEmail] = useState("");
    const[mobile,setMobile] = useState("");
    const[city,setCity] = useState("");
    const[dept,setDept] = useState("");
    const[blood,setBlood] = useState("");

    function register(e)
    {
         e.preventDefault();
        if(email === "rithika@gmail.com")
        {
            alert("Regiter Successfull!! "+email);
        }
        else
        {
            alert("Invalid Register");
        }
    }



  return (
    <>
    <div className='form-container'>
        <form className='register-form' onSubmit={register}>
            <h1 className='title-form'>REGISTER FORM</h1>
            <h3 className='subtitle-form'>PLEASE REGISTER TO LOGIN</h3>
            <label>NAME</label>
            <input type="text" placeholder='Please enter your name' required value={name} onChange={(e)=>setName(e.target.value)}/>
            <label>DOB</label>
            <input type="text" placeholder='Please enter your dob' required value={dob} onChange={(e)=>setDob(e.target.value)}/>
            <label>GENDER</label>
            <input type="text" placeholder='Please enter your gender' required value={gender} onChange={(e)=>setGender(e.target.value)}/>
            <label>EMAIL</label>
            <input type="email" placeholder='Please enter your email' required value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <label>MOBILE NO</label>
            <input type="text" placeholder='Please enter your number' required value={mobile} onChange={(e)=>setMobile(e.target.value)}/>
            <label>CITY</label>
            <input type="text" placeholder='Please enter your city' required value={city} onChange={(e)=>setCity(e.target.value)}/>
            <label>DEPT</label>
            <input type="text" placeholder='Please enter your dept' required value={dept} onChange={(e)=>setDept(e.target.value)}/>
            <label>BLOOD GROUP</label>
            <input type="text" placeholder='Please enter your bloodGroup' required value={blood} onChange={(e)=>setBlood(e.target.value)}/>
            <button type='submit'>REGISTER</button>
        </form>

    </div>
    </>
  )
}

export default Student