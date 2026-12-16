import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export function ChatBot(){
    const [queryResponse, setQueryResponse] = useState("Hello! I am Amrita, the not so AI chat bot, place your question in the input box and allow me to help!");
    const [userQuery, setUserQuery]=useState("")
    const [querySwitch, setQuerySwitch]=useState(0)
    const searchTerms = [ {word:'vegan', case: 1}, {word:'gluten', case:2}, {word:'dessert', case:3}, {word:'reservation', case: 4}, {word:'time', case: 4}, {word:'book', case: 4}]
    // const [serverResponse, setServerResponse] = useState([])
    // const [responseString, setResponseString]=useState("")
    // const [serverReponseObject, setServerResponseObject]=useState("")

    // function ClearData(e){
    //     e.preventDefault()
    //     setResponseString("")
    //     setQueryResponse("")
    //     setServerResponse([])

    //     QueryReponse()
    // }


    async function QueryReponse(e) {
        e.preventDefault()
        // console.log(userQuery)
        // console.log(querySwitch)
        userQuery.toLowerCase()

        
        for(let i =0; i<searchTerms.length;i++){ //I AM A GENIUS
            if(userQuery.includes(searchTerms[i].word)){
                setQuerySwitch(searchTerms[i].case)
                console.log(searchTerms[i].word)
                break;
            }
            else{
                setQuerySwitch(0)
            }
        }

        switch(Number(querySwitch)){
            case 0: setQueryResponse("Im sorry, I dont understand")
            break;

            case 1: try
            {
                const response = await fetch(`http://localhost:5000/menu/vegan`)
                if(!response.ok)
                {
                throw new Error("Cant get menu!")
                }
                const data = await response.json();
                
                const itemData = data.map((name)=> name.food_name).join(", ") //ended up having to create local variables to prevent an issue where old data was not clearing in the usestates
                
                // for(let i = 0; i<serverResponse.length;i++){
                //     setServerResponseObject(serverReponseObject + " " +serverResponse[i])
                // }
                // setServerResponse(data)
                // setResponseString(itemData)
                setQueryResponse(`I see you are looking for vegan items, here is a list of out vegan friendly foods: ${itemData}`)
                

            }
            catch(error)
            {
                console.log(error)
            }
            break;

            case 2: try
            {
                const response = await fetch(`http://localhost:5000/menu/gluten`)
                if(!response.ok)
                {
                throw new Error("Cant get menu!")
                }
                const data = await response.json();
                const itemData = data.map((name)=> name.food_name).join(", ")
                // const foodType = 'gluten'
                
                
                // for(let i = 0; i<serverResponse.length;i++){
                //     setServerResponseObject(serverReponseObject + " " +serverResponse[i])
                // }

                setQueryResponse(`I see you are looking for gluten items, here is a list of out gluten friendly foods: ${itemData}`)
                
            }
            catch(error)
            {
                console.log(error)
            }
            break;

            case 3: try
            {
                const response = await fetch(`http://localhost:5000/menu/dessert`)
                if(!response.ok)
                {
                throw new Error("Cant get menu!")
                }
                const data = await response.json();
                const itemData = data.map((name)=> name.food_name).join(", ")
                // const foodType = 'gluten'
                
                
                // for(let i = 0; i<serverResponse.length;i++){
                //     setServerResponseObject(serverReponseObject + " " +serverResponse[i])
                // }

                setQueryResponse(`I see you are looking for desserts , here is a list of out desserts: ${itemData}`)
                
            }
            catch(error)
            {
                console.log(error)
            }
            break;

            case 4: try
            {
                const response = await fetch(`http://localhost:5000/reservations/bot`)
                if(!response.ok)
                {
                throw new Error("Cant get reservations!")
                }
                const data = await response.json();
                for(let i = 0; i<data.length;i++){
                data[i].reservation_time = data[i].reservation_time.slice(0, -5)
                data[i].reservation_time = data[i].reservation_time.replaceAll('T', ' ')
                data[i].reservation_time = data[i].reservation_time.replaceAll('Z', ' ')
            }
                const itemData = data.map((name)=> name.reservation_time).join(", ")
                // const foodType = 'gluten'
                
                
                // for(let i = 0; i<serverResponse.length;i++){
                //     setServerResponseObject(serverReponseObject + " " +serverResponse[i])
                // }

                setQueryResponse(`I see you'd like to join us! Here is a list of all our open time slots, you must log in if you'd like to book a time with us! ${itemData}`)
                
            }
            catch(error)
            {
                console.log(error)
            }
            break;      

        }

    }

    return(<>   
        <form onSubmit={QueryReponse}>
            <label>What can I help you with?</label>
            <input type="text" value={userQuery} onChange={(e)=>setUserQuery(e.target.value)} required></input>
            <button type="submit">Send</button>
        </form>

        
        <textarea value={queryResponse} onChange={()=>{}} rows={10} cols={25}/>
    </>)
}
    

