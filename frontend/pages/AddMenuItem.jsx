import { useState } from "react";

export function AddItem(){
    const [name, setName] = useState("") 
    const [price,SetPrice]=useState("")
    const [vegan, setVegan]=useState(false)
    const [gluten, setGluten]=useState(false)
    const [calories, setCalories]=useState("")
    const [category, setCategory]=useState("")
    const [message, setMessage]=useState("")

    async function Handle(e) 
    {
        e.preventDefault();
        try{
            const response = await fetch(`http://localhost:5000/additem`,{
                method:"POST",
                headers:{"Content-Type": "application/json"},
                credentials:"include",
                body:JSON.stringify({name, price, vegan, gluten, calories, category})
            })

            const data = await response.json();

            if(!response.ok){
                throw new Error(data.message || "failed to upload new food item")
            }
            setName("")
            SetPrice("")
            setCalories("")
            setVegan(false)
            setGluten(false)
        }
        catch(error)
        {
            setMessage(error.message)
        }
        
    }

    return(<>
    <h1>Welcome Administrator</h1>
    <form onSubmit={Handle}>

    
        <label>New food item's name</label>
        <input type="text" value={name} onChange={(e)=>setName(e.target.value)} required/>


        <label>Item prices</label>
        <input type="number" value={price} onChange={(e)=>SetPrice(e.target.value)} required/>

        <label>is vegan?</label>
        <input type="checkbox" checked={vegan} onChange={(e)=>setVegan(e.target.checked)} />


        <label>is gluten free?</label>
        <input type="checkbox" checked={gluten} onChange={(e)=>setGluten(e.target.checked)} />


        <label>how many calories</label>
        <input type="number" value={calories} onChange={(e)=>setCalories(e.target.value)} required/>


        <label>what category?</label>
        <select value={category} onChange={(e)=>setCategory(e.target.value)}>
            <option value='appetizer'>appetizer</option>
            <option value='main'>main</option>
            <option value='dessert'>dessert</option>
        </select>

        <button type="submit">Submit new food item</button>
    </form>
    </>)
}

