import { IoMdHome , IoMdCheckmark } from "react-icons/io";
import { FaMessage } from "react-icons/fa6";
import { IoMdSettings } from "react-icons/io";
import { FaUsers, FaUserGraduate } from "react-icons/fa";
import { SidebarItem } from "./sidebar-item";


export function SideBar(){
    const items = [
        {icon:<IoMdHome />,title:"Home"},
        {icon:<FaUserGraduate/>,title:"Grades"},
        {icon:<FaUsers/>,title:"Attendance"},
        {icon:<IoMdCheckmark/>,title:"Assignments"},
        {icon:<FaMessage />,title:"Messages"},
        {icon:<IoMdSettings />,title:"Settings"}
    ]



    return (<div className=" w-full flex flex-col items-start py-4 px-8">
<div className="w-full flex item-center justify-between">
    <div className="text-2xl font-bold">Classroom</div>
</div>
<div className="flex gap-y-10 mt-10 flex-col items-start gap-2 w-full ">
    {items.map((item)=>(
       <SidebarItem key = {item.title} icon = {item.icon} title = {item.title}/> 
    ))}
</div>



    </div>)
}