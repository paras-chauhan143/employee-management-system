import react, { useContext, useState } from "react";
import ReactDOM from 'react-dom/client';
import Login from "./components/auth/Login";
import Employee from "./components/Dashboard/Employee"
import Admin from "./components/Dashboard/Admin";
import Authprovider, { Authcontext } from "./context/Authprovider";
import { useEffect } from "react";
import { setLocalStorage } from "./utils/Localstorage";


function App()
{

const [user,setUser]=useState(null);
// const authData=useContext(Authcontext)
const [ userData,setUserData] = useContext(Authcontext);


const [loggedInUserData, setLoggedInUserData]=useState(null);


    
const handleLogin=(Email,pass)=>{

    if (userData && userData.admin.find((e)=>e.email==Email && e.password==pass)){
  

        const admin=userData.admin.find((e)=>e.email==Email && e.password==pass);
        if(admin)
        {
             setLoggedInUserData(admin)
                   setUser('admin')
        localStorage.setItem('loggedInUser',JSON.stringify({role:'admin'}))

        }
    }
    else if(userData)    
    {
        const employee = userData.employees.find((e)=>e.email==Email && e.password==pass)

        if(employee){

        setUser('employee');
        setLoggedInUserData(employee)
        localStorage.setItem('loggedInUser',JSON.stringify({role:'employee'}))

        }
         else{
        alert("invalid cardentials");
    }

    }
   
}



return(

    <>
    {!user ? <Login handleLogin={handleLogin} />:''}
     {user=='admin'? <Admin changeUser={setUser} data={loggedInUserData} />:(user=='employee'?<Employee changeUser={setUser} data={loggedInUserData} />:null)}
    
   
    
    </>
)
    
}

ReactDOM.createRoot(document.getElementById('root')).render(

<Authprovider>
<App></App>

</Authprovider>    


)


