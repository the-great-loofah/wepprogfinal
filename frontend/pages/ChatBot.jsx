import { useState } from "react";

export function ChatBot(){
    const [queryResponse, setQueryResponse] = useState("");
    const [userQuery, setUserQuery]=useState("")
    const [querySwitch, setQuerySwitch]=useState(0)
    const searchTerms = ['default', 'vegan', 'gluten']

    async function QueryReponse(e) {
        e.preventDefault()

        queryResponse.toLowerCase()
        
        for(let i =0; i<searchTerms.length;i++){
            if(userQuery.includes(searchTerms[i])){
                setQuerySwitch(i)
                break;
            }
        }

        switch(querySwitch){
            case 0: setQueryResponse("Im sorry, I dont understand")
            break;

            case 1: setQueryResponse()

        }

    }

    return(<>   
        <form onSubmit={QueryReponse}>
            <label>What can I help you with?</label>
            <input value={queryResponse} onChange={(e)=>setQueryResponse(e.target.value)} required></input>
            <button type="submit">Send</button>
        </form>
    </>)
}
    

