import { useState } from "react";
import { useEffect } from "react";

export function ManageReservations(){
    const[reservations, setReservations] = useState([])
    const[slotId, setSlotId]=useState(null)


    async function GetReservations(){
        try{
            const response = await fetch(`http://localhost:5000/reservations/all`,{
                method: "GET",
                headers: { "Content-Type": "application/json" },
                credentials: "include"
            }) //just hardcoding this here, will change later if I dont forget
            if(!response.ok)
            {
                throw new Error("Cant get reservations!")
            }

            const data = await response.json();
            setReservations(data);
            console.log(data)
        }
        catch(e){

        }
    }

    async function DeleteReservation(slotid) {
        console.log("click")
        try{
            // console.log(slotid)
            setSlotId(slotid)
            const response = await fetch(`http://localhost:5000/reservations/aremove`,{
                method:"POST",
                headers:{"Content-Type": "application/json"},
                credentials:"include",
                body:JSON.stringify({slotId:slotid})
            })
        }
        catch(error)
        {
            console.log(error)
        }
        
    }
//=============================Page renders
    useEffect(()=>{ 
        GetReservations(),[]
        //console.log(reservations)
        // DeleteReservation()
    })

    //============================Return
    return(<>
        <ul>
        {reservations.map(reservationitem=>(
            <li key={reservationitem.reservation_slot_id}> <p>Time slot taken {reservationitem.reservation_time} Name of user {reservationitem.user_fname}</p> <button type="button" onClick={()=>DeleteReservation(reservationitem.reservation_slot_id)}>Delete this reservation?</button> </li>
        ))}
    </ul>
    </>)
}