import { Navbar } from "../components/navbar";
import { SideBar } from "../components/sidebar";
import {Link ,Outlet} from "react-router"
import { useState } from "react";


export function ClassroomLayout () {
    const [isOpen, setIsOpen] = useState(true)
return (
    <div className="w-screen h-screen bg-slate-100 flex flex-col">
        <div className="w-full">
            <Navbar toggleOpen={() => {setIsOpen(! isOpen)}}/>

            </div>
    
    <div className="flex w-full">
       {isOpen ? (<div><SideBar/></div>) : null} 
       
        <div className="w-4/5 flex irems-strat gap-4 flex-col">
        <div className="flex items-center gap-4">
            <Link className="hover:underline" to="/">Stream</Link>
            <Link to="/classwork">Classwork</Link>
            <Link to="/people">People</Link>
            <Link to="/grades">Grades</Link>
</div>
            <div><Outlet/></div>
            </div>
            
    </div>
    </div>
   

   
   );}
    
