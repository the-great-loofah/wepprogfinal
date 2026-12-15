import { useEffect, useState } from "react";

export function Order(){
    const [menu, setMenu] = useState([])
    const [orderList, setOrderList] = useState([])

    //===================================DBFUNCTIONS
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
    //================================================Local Function

    function HandleItem(id)
    {
        
    }

    //=============================================ONPAGERENDER
    useEffect(()=>{
        getMenu()
    })

    return(<>
        <h1>Ready to order?</h1>
        <h1>UNDER CONSTRUCTION</h1>
        <img src="./src/assets/webprogfinal.jpg"/>
        <ul>
            {menu.map(menuitem=>(
                <li key={menuitem.food_id}> {menuitem.food_name}: ${menuitem.food_price} <button onClick={HandleItem(menuitem.food_id)}>Add Item</button></li>))}
        </ul>
    </>)
}