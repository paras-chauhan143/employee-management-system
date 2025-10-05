import react from "react";

function Header(props){

    function logoutuser(){
        localStorage.setItem("loggedInUser",'')
        props.changeUser('')
    }

return(
<div className="flex  items-end justify-between p-2 ">

<h1 className=" text-2xl text-white font-medium">Hello <br></br><span className='text-3xl font-semibold '>{props.data.firstName} 👋</span></h1>

<button onClick={logoutuser} className=" bg-red-600 text-lg font-medium rounded-xl text-white p-4">Log out</button>


</div>
)

}

export default Header;