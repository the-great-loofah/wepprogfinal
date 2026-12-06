import { Landing } from "../pages/Landing";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom"; //I like my export functions as unique ids in all files
import { Menu } from "../pages/Menu";
import { createContext, useState } from "react";
import { Order } from "../pages/order";

//=================================================CONTEXT PROVIDER

export const cartContext = createContext(); //setting up context is abysmal, there is SO MUCH TO DO.

export function CartProvider({children}) //The provider function
{
    const [cartItem, setCartItem] = useState([])

    const addItem = (item) =>
    {
        setCartItem((menuItem) => [...menuItem, item]) //saves the current list as menuitem and adds menu item arguement (string in this case)
    }

    //whatever this is supposed to do, mechanically I have no idea but indicates that the variable and function can be passed to the children
    return(
        <cartContext.Provider value={{cartItem, addItem}}> 
            {children}
        </cartContext.Provider>
    )
}

function App(){
    

    return(<>
    {/* <Landing/> */}
    {/*snippet allowing data to pass between included components*/}
    <CartProvider>
        {/* <Menu/> */}
        <BrowserRouter> 
        {/*Struggling to understand why nav and routes isnt a single element type, why would you ever have one without the other?*/}
        <div>
            <nav>
                <div>
                    <NavLink to ="/">Home</NavLink>
                    <NavLink to="/Menu">Menu</NavLink>
                    <NavLink to="/Order">Order Now!</NavLink>
                </div>
            </nav>
        </div>

        <Routes>
            <Route path="/" element={<Landing/>}/>
            <Route path="/Menu" element={<Menu/>}/>
            <Route path="/Order" element={<Order/>}/>
        </Routes>
        
        </BrowserRouter>        
    </CartProvider>

    </>)
    
}

export default App