import react, { use, useContext, useState } from "react";
import NewTask from "../Tasklist/Newtask";
import { Authcontext } from "../../context/Authprovider";


function Createtask(){

    const[taskTitle,setTaskTitle]=useState('');
    const[taskDescription,setTaskDescription]=useState('');
    const [taskDate,setTaskDate]=useState('');
    const[asignto,setAsignto]=useState('');
    const[Category,setCategory]=useState('');

    const[Newtask,setNewTask]=useState({});

    const[userData,setUserData]=useContext(Authcontext)

    


    const submithandler=(e)=>{
e.preventDefault();

//  setNewTask({taskTitle,taskDescription,taskDate,Category,active:false,newTask:true,failed:false,completed:false})


  const newTaskObj = {
    taskTitle,
    taskDescription,
    taskDate,
    Category,
    active: false,
    newTask: true,
    failed: false,
    completed: false
  };

  setNewTask(newTaskObj);

  const data=userData.employees;

   data.forEach(function(elem){

    if(asignto==elem.firstName){
        elem.tasks.push(newTaskObj);
        elem.taskNumbers.newTask=elem.taskNumbers.newTask+1;
         
    }
   })


 setUserData({ employees: data, admin: userData.admin });


   setTaskTitle('');
setTaskDate('');
setCategory('')
 setTaskDescription('');
setAsignto('');

    }

    return(

           <div className="p-5 bg-[#1c1c1c] rounded">
<form onSubmit={(e)=>{
    submithandler(e)
}} className="flex flex-wrap w-full items-start justify-between  ">

    <div className="w-1/2"> 

<div>
        <h3 className="text-white  mb-1">Task title </h3>
    <input value={taskTitle} onChange={(e)=>{setTaskTitle(e.target.value)}} className="text-white text-sm py-1 px-2 w-4/5 rounded bg-transparent border-[1px] placeholder:text-white " type="text" placeholder=""></input>
</div>
    


<div>
    
    <h3 className="text-white mb-1">Date</h3>
    <input  value={taskDate} onChange={(e)=>{setTaskDate(e.target.value)}} className="text-white text-sm py-1 px-2 w-4/5 rounded bg-transparent border-[1px] placeholder:text-white "  type="date"></input>
</div>

<div>
        <h3 className="text-white mb-1">Asign to</h3>
    <input value={asignto} onChange={(e)=>{setAsignto(e.target.value)}} className="text-white text-sm py-1 px-2 w-4/5 rounded bg-transparent border-[1px] placeholder:text-white "  type="text" placeholder="employee name"></input>
</div>

<div>
        <h3 className="text-white mb-1">Category</h3>
<input value={Category} onChange={(e)=>{setCategory(e.target.value)}} className="text-white text-sm py-1 px-2 w-4/5 rounded bg-transparent border-[1px] placeholder:text-white "  placeholder="design ,dev etc"></input>
</div>

</div>

<div className="w-2/5 flex flex-col items-start">
        <h3 className="text-white mb-0.5 ">Description</h3>
    <textarea value={taskDescription} onChange={(e)=>{setTaskDescription(e.target.value)}} className="text-white w-full h-44 py-2 px-4 placeholder:text-white border-2"  name="" id="" cols="30" rows="10"></textarea>
    <button className="text-white bg-emerald-600 px-5 py-3 rounded text-sm mt-4 w-full">create Task</button>
</div>





</form>

            </div>
    )
}

export default Createtask;