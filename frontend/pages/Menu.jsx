import { useContext, useEffect } from "react";
import { useState } from "react"
import { cartContext } from "../src/App";

export function Menu(){
    const [menu, setMenu]=useState([]) //array of objects since Im pulling multiple discrete items
    const [filter, setFilter]=useState("") //filter for items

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

    async function getMenuFilter(){
        try
        {
            const response = await fetch(`http://localhost:5000/menu/${filter}`) 
            if(!response.ok)
            {
                throw new Error("Invalid Selection")
            }
            const data = await response.json();
            setMenu(data);
        }
        catch(error)
        {
            console.log(error)
        }
    }
    //----------------------------------------------------------------------------LOCAL FUNCTIONS
    const handleFilter = (event)=>{
        const value = event.target.value;
        setFilter(value)
        console.log(value)
    }


    //---------------------------------------------------------------------------ON PAGE RENDER
    useEffect(()=> //on page render, get the menu from db, type array
    {   if(filter == "" || filter =='') //This might break, works for now
        {
            getMenu(), [];
        }
        else
        {
            getMenuFilter(),[]
        }
        
    })

//======================================================================================
    return(<>
    <h1>Menu!</h1>
    <h2>Select your items, choose quantities in the cart!</h2>
    <select value={filter} onChange={handleFilter}>
        <option value=''></option>
        <option value='vegan'>Vegan Friendly</option>
        <option value='gluten'>Gluten Friendly</option>
        <option value='dessert'>Desserts</option>
    </select>
    <ul>
        {menu.map(menuitem=>(
            <li key={menuitem.food_id}> {menuitem.food_name}: ${menuitem.food_price} </li>))}
    </ul>
    </>)
}