import { useNavigate } from "react-router-dom";
import { useAuth } from "../api/AuthContext";

export function Logout(){
    const {setUser} = useAuth()
    const navigate = useNavigate()

    async function HandleLogout() {
        await fetch(`http://localhost:5000/signout`, {method:"POST", credentials:"include"})
        setUser(null)
        navigate("/")
    }

    return(<>
    <img src="./src/assets/webprogfinal.jpg"/>
    <button onClick={HandleLogout}>Logout</button>
    </>)
}