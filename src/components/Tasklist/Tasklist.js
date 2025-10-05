import react from "react";
import AcceptTask from "./Accept";
import NewTask from "./Newtask";
import CompletedTask from "./Complete";
import FailedTask from "./failed";

function Tasklist({data}){

    return(

        <div id='tasklist' className="h-[55%]  bg-[#1C1C1C] overflow-x-auto flex gap-5 items-center justify-start flex-nowrap w-full py-5 mt-10  ">
          
      {data.tasks.map((ele,idx)=>{

        if(ele.active)
        {
            return <AcceptTask key={idx} data={ele} />
        }

        if(ele.newTask)
        {
            return <NewTask  key={idx} data={ele} />
        }

        if(ele.completed)
        {
            return <CompletedTask data={ele}  key={idx}/>
        }

        if(ele.failed)
        {
            return <FailedTask data={ele}  key={idx} />
        }

      })}


          
  
  
  



        </div>
    )
}

export default Tasklist; 