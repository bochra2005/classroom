import {useState} from "react";
 import { FaRegTrashAlt } from "react-icons/fa";
 import { FaPencilAlt } from "react-icons/fa";




 export function AddComment(){
     const [comment, setComment] = useState("");
     const [comments, setComments]= useState([
         {
             id: "1",
             comment:"Learning React",
         },
     ]);

     const handleSubmit= (event: any)=>{
         event.preventDefault();
        
         if (comment.trim()==="") return;

         const newComment= {
             id:(comments.length +1).toString(),
             comment,
         };
         setComments([newComment, ...comments]);
         setComment("");
     };

     const handleDelete=(id: string)=>{
          setComments(comments.filter((c)=>c.id!==id));
     }

     return(<div>
     <form className="m-3 flex justify-center gap-2  p-5 rounded-2xl "onSubmit={handleSubmit}>
     <input
      type="text" 
       placeholder="Enter a comment ..." 
       value={comment}
       className="px-52 py-5 border-[1px] rounded-[15px] " 
       onChange={(event)=>{setComment(event.target.value)}} />
     <button className=" text-blue-600 cursor-pointer rounded-xl">Enter</button>
     </form>

      <div className="flex flex-col gap-2 w-full ">
        {comments.map((e)=>(
          <div
          key={e.id}
          className="px-4 py-3 border rounded-[10px] flex justify-between items-center  "
          >
            <span>{e.comment}</span>
           <div className="flex gap-4"> <button onClick={()=>handleDelete(e.id)} >
                <FaRegTrashAlt /></button>
              
<button> <FaPencilAlt /></button>

            </div>
          </div>
        ))}
      </div>
     </div>);
}
