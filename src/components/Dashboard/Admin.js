import react from "react";
import Header from "../others/Header";
import Createtask from "../others/Createtask";
import AllTask from "../others/AllTask";


function Admin(props){

    return(

        <div className="h-screen w-full p-10 bg-[#070404] ">

            <Header changeUser={props.changeUser} data={props.data}/>
            <Createtask   />
            <AllTask   />
           

        </div>
    )
}

export default Admin;
