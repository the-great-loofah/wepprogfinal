import { use, useState } from "react";
import { useEffect } from "react";
import { useAuth } from "../api/AuthContext";

export function Reservations(){
    const[reservations, setReservations] = useState([])
    const {user} = useAuth()
    const [loggedUser, setLoggedUser]=useState("")
    const[slotId, setSlotId] = useState("")
    const[message, setMessage]=useState("")
    const[myReservation, setMyReservation]=useState([])
    //=====================================================GET FROM DB
        async function GetReservation()
    {
        try
        {
            const response = await fetch(`http://localhost:5000/reservations`) //just hardcoding this here, will change later if I dont forget
            if(!response.ok)
            {
                throw new Error("Cant get reservations!")
            }

            const data = await response.json();
            setReservations(data);
            
            setLoggedUser(user.userId)
            const res = await fetch(`http://localhost:5000/reservations/my`,{
                method:"POST",
                headers:{"Content-Type": "application/json"},
                body:JSON.stringify({loggedUser})
            })
            if(!res.ok)
            {
                throw new Error("Cant get reservations!")
            }

            const mydata = await res.json();
            setMyReservation(mydata)
            
        }
        catch(error)
        {
            console.log(error)
        }
    }

    async function RemoveReservation(slotid) {
        try{
            setLoggedUser(user.userId)
            setSlotId(slotid)
            const response = await fetch(`http://localhost:5000/reservations/remove`,{
                method:"POST",
                headers:{"Content-Type": "application/json"},
                body:JSON.stringify({loggedUser, slotId})
            })
        }
        catch(error)
        {
            console.log(error)
        }
    }

    //=========================================================POST TO DB
    async function SetReservation(slotid) {
        try
        {
            setLoggedUser(user.userId)
            setSlotId(slotid)
            console.log(slotId, user, loggedUser)
            const response = await fetch(`http://localhost:5000/reservations/set`,{
                method:"POST",
                headers:{"Content-Type": "application/json"},
                body:JSON.stringify({loggedUser, slotId})
            })

            const data = await response.json()

            if(!response.ok){
                throw new Error(data.message||"failed to set your reservation, we just dont like you");
            }
        }

        catch(error)
        {
            console.log(error)
        }
    }

    //-------------------------------------------------------Page Renders
    useEffect(()=>{
        GetReservation(),[]
        // for(i = 0; i<reservations.length;i++){
        //     reservations[i].reservation_time
        // }
    })
    //===========================================================
    return(<>
    <h1>Make a reservation!</h1>
    <ul>
        {reservations.map(reservationitem=>(
            <li key={reservationitem.reservation_slot_id}> {reservationitem.reservation_time} <button onClick={()=>SetReservation(reservationitem.reservation_slot_id)}>Book This Slot</button></li>
        ))}
    </ul>
    <ul>
        {myReservation.map(myresitem=>(
            <li key={myresitem.reservation_slot_id}> {myresitem.reservation_time} <button onClick={()=>RemoveReservation(myresitem.reservation_slot_id)}>Cancel</button></li>
        ))}
    </ul>
    </>)
}