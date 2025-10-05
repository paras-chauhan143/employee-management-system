import React, { use } from 'react';
import { useState } from 'react';

function Login({handleLogin}){

const [Email, SetEmail]=useState('');
const[pass,SetPass]= useState('');


const Submithandler=(e)=>{
e.preventDefault();
handleLogin(Email,pass);

SetEmail('');
SetPass('');


}

return(

<div className='flex justify-center items-center h-screen w-screen  bg-[#1C1C1C]'>

    <div className=' border-emerald-600 border-2 p-20 rounded-xl' >

<form className='flex flex-col justify-center items-center'  onSubmit={(e)=>Submithandler(e)} >
<input value={Email} onChange={(e)=>SetEmail(e.target.value)}  required className=' text-white outline-none px-4 py-5 bg-transparent placeholder:text-gray-400 border-emerald-600 border-2 rounded-full text-xl ' type='email' placeholder='Enter your Email'></input>
<input value={pass} onChange={(e)=>SetPass(e.target.value)} required className=' text-white  outline-none px-4 py-5 bg-transparent placeholder:text-gray-400 mt-3 border-emerald-600 border-2 rounded-full text-xl ' type='password' placeholder='Enter your password'></input>

<button  className=' text-white outline-none px-4 py-5 mt-5 placeholder:text-white bg-emerald-600  rounded-full text-xl  border-none'>Log in</button>

</form>
    </div>




</div>


    )


}

export default Login;