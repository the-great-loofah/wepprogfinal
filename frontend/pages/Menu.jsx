import { useEffect } from "react";
import { useState } from "react"


export function Menu(){
    const [menu, setMenu]=useState([]) //array of objects since Im pulling multiple discrete items

    //=================================================================Get from DB
    async function getMenu()
    {
        try
        {
            const response = await fetch(`http://localhost:5000/menu`) //just hardcoding this here, will change later if I dont forget
            if(!response.ok)
            {
                throw new Error("Cant get menu!")
            }

            
            const data = await response.json();
            setMenu(data);
            
        }
        catch(error)
        {
            console.log(error)
        }
    }
    //---------------------------------------------------------------------------ON PAGE RENDER
    useEffect(()=> //on page render, get the menu from db, type array
    {
        getMenu(), []
    })
//======================================================================================
    return(<>
    <h1>Menu!</h1>
    
    <ul>
        {menu.map(menuitem=>(
            <li key={menuitem.food_id}>
                {menuitem.food_name}: 
                ${menuitem.food_price}
                
            </li>))}
    </ul>
    </>)
}