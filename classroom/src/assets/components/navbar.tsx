import { RxHamburgerMenu } from "react-icons/rx";
import classroomLogo from "../images/classroomLogo.png";
import { FaChevronRight } from "react-icons/fa";
import { PiDotsNineBold } from "react-icons/pi";

type NavbarProps = {
    toggleOpen :() => void;
}

export function Navbar (props : NavbarProps){

    return (<div className="w-full px-10 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
           <button
            onClick={() =>props.toggleOpen()} 
           className="cursor-pointer hover:bg-slate-300 duration-300 transition-colorsease-in w-10 h-10 flex items-center justify-center rounded-full" > <RxHamburgerMenu /> </button> 
           <a href="/" className="flex items-center gap-2 group">
            <img src={classroomLogo} alt="classroom logo" className="h-7 w-auto"/>
            <span className="first-letter:uppercase font-regular text-slate-400 group-hover:text-blue-700 group-hover:underline">classroom</span>
            </a>
           <FaChevronRight />
            <a href="/" className="flex items-center gap-2 group">
            
            <span className="first-letter:uppercase font-regular text-slate-400 group-hover:text-blue-700 group-hover:underline">cohorte React 01/25</span>
            </a>


        </div>
        <div className="flex items-center gap-4">
            <button className="cursor-pointer hover:bg-slate-300 duration-300 transition-colorsease-in w-10 h-10 flex items-center justify-center rounded-full"> <PiDotsNineBold /> </button>
            <span className="w-10 h-10 rounded-full bg-green-600 flex justify-center items-center">B</span>

        </div>

    </div>)
}