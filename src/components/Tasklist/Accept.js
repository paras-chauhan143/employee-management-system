import react from "react";

function AcceptTask({data}){



    return(
        
        <div className=" flex-shrink-0 h-full w-[300px] p-5 bg-red-400 rounded-xl">

            <div className="flex justify-between items-center">
                <h3 className="bg-red-600 px-3 py-1 rounded text-sm text-white ">{data.category}</h3>
                <h4 className="text-sm text-white">{data.date}</h4>
            </div>

            <h2 className="mt-5 text-xl font-semibold text-white">{data.title}</h2>
            <p className="text-sm mt-2 text-white">{data.description} </p>
              
            <div className="flex justify-between  mt-4">
                <button className="text-white bg-green-500 py-1 px-2 text-sm rounded ">Mark as completed</button>
                <button className="text-white bg-red-500 py-1 px-2 text-sm rounded">Mark as Failed</button>
            </div>

          </div>


    )
}

export default AcceptTask;