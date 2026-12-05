import { Landing } from "../pages/Landing";
import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom"; //I like my export functions as unique ids in all files
import { Menu } from "../pages/Menu";

function App(){
    return(<>
    {/* <Landing/> */}
    <BrowserRouter> 
{/*Struggling to understand why nav and routes isnt a single element type, why would you ever have one without the other?*/}
    <nav>
        <div>
            <NavLink to ="/">Home</NavLink>
            <NavLink to="/Menu">Menu</NavLink>
        </div>
    </nav>

    <Routes>
        <Route path="/" element={<Landing/>}/>
        <Route path="/Menu" element={<Menu/>}/>
    </Routes>
    
    </BrowserRouter>
    </>)
    
}

export default App