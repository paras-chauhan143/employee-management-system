import react from "react";

function FailedTask(){

    return(

 <div className=" flex-shrink-0 h-full w-[300px] p-5 bg-green-400 rounded-xl">

            <div className="flex justify-between items-center">
                <h3 className="bg-red-600 px-3 py-1 rounded text-sm text-white ">High</h3>
                <h4 className="text-sm text-white">24 March 2004</h4>
            </div>

            <h2 className="mt-5 text-xl font-semibold text-white">Make a Youtube video</h2>
            <p className="text-sm mt-2 text-white">problem mostly React / frontend development me hoti hai jab localhost pe UI update nahi dikh raha.Tere case me kuch common reasons aur unke fix:</p>
             
<div className="mt-4 flex justify-center">
    <button className="w-[25%]  rounded text-white font-medium bg-red-500"> Failed</button>
</div>

          </div>

    )
}

export default FailedTask;