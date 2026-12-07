import { useState } from "react";
import { useEffect } from "react";

export function Reservations(){
    const[reservations, setReservations] = useState([])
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
            <li key={reservationitem.reservation_slot_id}> {reservationitem.reservation_time}</li>
        ))}
    </ul>
    </>)
}