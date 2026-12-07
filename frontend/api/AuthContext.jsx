import { useEffect } from "react";
import { useContext } from "react";
import { useState } from "react";
import { createContext } from "react";

const AuthContext = createContext();

export function AuthProvider ({children}){
    const [user, setUser]=useState(null);
    const [loading, setLoading]=useState(true);

    useEffect(()=>
    {
        async function checkSession(){
            try{
                const response = await fetch(`http://localhost:5000/profile`, {credentials:"include"});

                if(response.ok)
                {
                    const data = await response.json();
                    setUser(data.user);
                }
            }
            catch(error)
            {
                console.error("Unable to check session authcontext:", error)
            }
            finally
            {
                setLoading(false)
            }
        }
        checkSession();
    }, []);

    return(
        <AuthContext.Provider value={{user, setUser, loading}}>
            {children}
        </AuthContext.Provider>
    )
}

export function useAuth(){
    return useContext(AuthContext)
}