import react from "react";

import Header from "../others/Header";
import Taslistnumber from "../others/TasklistNumber";
import Tasklist from "../Tasklist/Tasklist";

 function Employee(props){

return(


    <div className="bg-[#1C1C1C]  p-0 sm:p-7 h-screen">


        <Header changeUser={props.changeUser} data={props.data} /> 
        <Taslistnumber data={props.data} /> 
        <Tasklist data={props.data} /> 


    </div>
)

}

export default Employee;