import  { useState } from 'react'
import "./Empoyee.css"

function Employee() {
    const[name,setName] = useState("");
    const[email,setEmail] = useState("");
    const[mobile,setMobile] = useState("");
    const[qualification,setQualification] = useState("");
    const[experience,setExperience] = useState("");
    const[skill,setSkill] = useState("");
    

    function apply(e)
    {
         e.preventDefault();
        if(email === "rithika@gmail.com")
        {
            alert("Applied Successfull!! "+email);
        }
        else
        {
            alert("Invalid Application");
        }
    }
  return (
    <>
    <div className='form-container'>
        <form className='applicatin-form' onSubmit={apply}>
            <h1 className='title-form'>APPLICATION FORM</h1>
            <h3 className='subtitle-form'>PLEASE REGISTER TO LOGIN</h3>
            <label>NAME</label>
            <input type="text" placeholder='Please enter your name' required value={name} onChange={(e)=>setName(e.target.value)}/>
            <label>EMAIL</label>
            <input type="email" placeholder='Please enter your email' required value={email} onChange={(e)=>setEmail(e.target.value)}/>
            <label>MOBILE NO</label>
            <input type="text" placeholder='Please enter your number' required value={mobile} onChange={(e)=>setMobile(e.target.value)}/>
            <label>QUALIFICATION</label>
            <input type="text" placeholder='Please enter your qualification' required value={qualification} onChange={(e)=>setQualification(e.target.value)}/>
            <label>SKILL</label>
            <input type="text" placeholder='Please enter your skill' required value={skill} onChange={(e)=>setSkill(e.target.value)}/>
            <label>EXPERIENCE</label>
            <input type="text" placeholder='Please enter your experience' required value={experience} onChange={(e)=>setExperience(e.target.value)}/>
            <button type='submit'>APPLY NOW</button>
        </form>

    </div>
    </>
  )
}

export default Employee