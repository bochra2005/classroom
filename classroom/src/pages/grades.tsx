import { FaCheck } from "react-icons/fa6";
import { IoMdClose } from "react-icons/io";


export function GradesPage(){
   const grades = [
    {name : "mohamed" , grade : 90},
      {name : "ahmed" , grade : 20},
    {name : "ahmed" , grade : 80},

    {name : "khaled" , grade : 50},
    {name : "mohamed" , grade : 10},
        {name : "saeed" , grade : 70},
  

 
   ];
   return (
    <div>
        {grades
        //.filter(grade =>grade.grade>50)
        .map((grade,index)=>(
            <div key={index} 
            className={`px-10 py-2 flex items-center gap-3 ${grade.grade > 50
                ? "bg-green-500" : "bg-red-500"}`}>
                {grade.name} - {grade.grade} : {grade.grade>50 ? 
                <FaCheck /> : <IoMdClose />}
                </div>))}
        
        
        </div>
    
    );
}