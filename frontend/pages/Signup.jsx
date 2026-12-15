import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function Signup(){
    const [fName, setFName] = useState("")
    const [lName, setLName] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [passwordVerify, setPassworVerify]=useState("")
    const [message, setMessage]=useState("")
    const [admin, setAdmin]=useState(0)
    const navigate = useNavigate();

    async function Handle(e){
        e.preventDefault();
        
        if(password != passwordVerify){
            alert("Check that your passwords match and try again")
        }
        else
        {
            try
            {
                const response = await fetch(`http://localhost:5000/signup`, {
                    method:"POST",
                    headers:{"Content-Type": "application/json"},
                    body:JSON.stringify({fName,lName,email,password,admin})

                    
                })
                const data = await response.json();

                if(!response.ok)
                {
                    throw new Error(data.message||"failed to create user");
                }
                //alert("Account created!")
                navigate("/");

            }
            catch(error)
            {
                setMessage(error.message)
            }
        }
    }

    return(<>
    <h1>Ready to join?</h1>
    <img src="./src/assets/webprogfinal.jpg"/>
        <form onSubmit={Handle}>
        <label>Enter your first name</label>
        <input type="text" value={fName} onChange={(e)=>setFName(e.target.value)} required/>

        <label>Enter your last name</label>
        <input type="text" value={lName} onChange={(e)=>setLName(e.target.value)} required/>

        <label>Enter your email</label>
        <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required/>

        <label>Enter your password</label>
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required/>

        <label>Confirm password</label>
        <input type="password" value={passwordVerify} onChange={(e)=>setPassworVerify(e.target.value)} required/>

        <button type="submit">Sign up!</button>
        </form>
    </>)


}