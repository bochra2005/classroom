import { Card } from "../assets/components/card"
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaPencilAlt } from "react-icons/fa";
import { Button } from "../assets/components/button";
import { TodoApp } from "./todo-app";


export function StreamPage(){
    return (
    <div><div className="bg-[url('https:gstatic.com/classroom/themes/img_code.jpg')] w-full h-60"></div>
<div className=" w-full  flex justify-center items-center">
       <div><Card>
        
        <div className="flex w-full flex-col gap-2">
            <div className="w-full flex items-center justify-between">
                <h3>Class Code</h3>
                <BsThreeDotsVertical className="cursor-pointer rounded-full hover:bg-gray-300" />

            </div>
            <div className="flex justify-between items-center">
                <div className="text-blue-700 font-bold">3c43tpcw</div>
                <Button onClick={()=>{console.log("clicked");}}>
                     <FaPencilAlt /> Edit
                </Button>

                  <Button onClick={()=>{console.log("clicked");}}>
                   Copy
                </Button>
            </div>
            </div>
        </Card>
         <Card>
      
        <div className="flex w-full flex-col gap-2">
            <div className="w-full flex items-center justify-between">
                <h3>Upcoming</h3>

            </div>
            <div className="font-bold">No work due soon</div>
            </div>
       </Card></div>
      <TodoApp/> 
    </div></div>
);
}