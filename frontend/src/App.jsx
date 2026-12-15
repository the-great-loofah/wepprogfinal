import { Landing } from "../pages/Landing";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom"; //I like my export functions as unique ids in all files
import { Menu } from "../pages/Menu";
import { createContext, useState } from "react";
import { Order } from "../pages/order";
import { useAuth } from "../api/AuthContext";
import { SignIn } from "../pages/Signin";
import { Reservations } from "../pages/Reservation";
import "./index.css"
import { Logout } from "../pages/Logout";
import { Signup } from "../pages/Signup";
import { AddItem } from "../pages/AddMenuItem";
import { ChatBot } from "../pages/ChatBot";
import { ManageReservations } from "../pages/ManageReservations";

//=================================================CONTEXT PROVIDER


function App(){
    const {user} = useAuth()
    console.log(user)
    return(<>
    {/* <Landing/> */}
    {/*snippet allowing data to pass between included components*/}
        {/* <Menu/> */}
        
        {/*Struggling to understand why nav and routes isnt a single element type, why would you ever have one without the other?*/}
        <div>
            <nav className="nav">
                    <NavLink to ="/">Home</NavLink>
                    <NavLink to="/Menu">Browse Our Menu</NavLink>
                    
                    {/*This awful if statement checks to see if a user is an admin to display the add to menu system, another layer of security */}
                    {user !=null && user.isadmin == 1 ? (<> 
                        <NavLink to="/Order">Order Now!</NavLink>
                        <NavLink to="/Reservations">Make a reservation</NavLink>
                        <NavLink to="Logout">Logout</NavLink>
                        <NavLink to="/AddMenuItem">Add to menu</NavLink>
                        <NavLink to="/ManageReservations">Manage users Reservations</NavLink>
                    </>): user ? (<>
                        <NavLink to="/Order">Order Now!</NavLink>
                        <NavLink to="/Reservations">Make a reservation</NavLink>
                        <NavLink to="Logout">Logout</NavLink>   
                    </>):(<>
                    <NavLink to="/SignIn">Signin</NavLink>
                    <NavLink to="Signup">Signup</NavLink>
                    </>
                    )}

            </nav>
        </div>
        <div className="bot">
            <ChatBot/>
        </div>

        <Routes>
            <Route path="/" element={<Landing/>}/>
            <Route path="/Menu" element={<Menu/>}/>
            <Route path="/Order" element={<Order/>}/>
            <Route path="/Signin" element={<SignIn/>}/>
            <Route path="/Reservations" element={<Reservations/>}/>
            <Route path="/Logout" element={<Logout/>}/>
            <Route path="/Signup" element={<Signup/>}/>
            <Route path="/AddMenuItem" element={<AddItem/>}/>
            <Route path="/ManageReservations" element={<ManageReservations/>}/>
        </Routes>   

    </>)
    
}

export default App