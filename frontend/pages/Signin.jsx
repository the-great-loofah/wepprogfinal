import { useState } from "react";
import { useAuth } from "../api/AuthContext";
import { useNavigate } from "react-router-dom";

export function SignIn(){
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [message, setMessage]=useState("")
    const {setUser}=useAuth();
    const navigate = useNavigate();

    async function handle(e){
        e.preventDefault();

        try
        {
            const response = await fetch(`http://localhost:5000/signin`,{
                method:"POST",
                headers:{"Content-Type": "application/json"},
                credentials:"include",
                body:JSON.stringify({email, password})
            })

            const data = await response.json();

            if(!response.ok)
            {
                throw new Error(data.message||"failed to signin");
            }
            setUser(data.user);
            navigate("/");
        }
        catch(error)
        {
            setMessage(error.message)
        }
    }

    return(<>
    <h1>Welcome back!</h1>
    <img src="./src/assets/webprogfinal.jpg"/>   
        <form onSubmit={handle}>
            <h1>Signin</h1>
            <label>Enter your Email </label>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/>

            <label>Enter your Password</label>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)}/>

            <button type="submit">Signin</button>
        </form>
    </>)
}