// import React from "react";

function Taslistnumber({ data }) {
  return (
    <div className="flex flex-wrap mt-10 justify-between gap-5">
      {/* New Task */}
      <div className="bg-blue-400 w-full sm:w-[23%] px-6 py-6 rounded-xl">
        <h1 className="text-3xl text-white font-semibold">{data.taskNumbers.newTask}</h1>
        <h2 className="text-xl text-white font-medium">New Task</h2>
      </div>

      {/* Completed Task */}
      <div className="bg-green-400 w-full sm:w-[23%] px-6 py-6 rounded-xl">
        <h1 className="text-3xl text-white font-semibold">{data.taskNumbers.completed}</h1>
        <h2 className="text-xl text-white font-medium">Completed Task</h2>
      </div>

      {/* Accepted Task */}
      <div className="bg-yellow-400 w-full sm:w-[23%] px-6 py-6 rounded-xl">
        <h1 className="text-3xl text-white font-semibold">{data.taskNumbers.active}</h1>
        <h2 className="text-xl text-white font-medium">Accepted Task</h2>
      </div>

      {/* Failed Task */}
      <div className="bg-red-400 w-full sm:w-[23%] px-6 py-6 rounded-xl">
        <h1 className="text-3xl text-white font-semibold">{data.taskNumbers.failed}</h1>
        <h2 className="text-xl text-white font-medium">Failed Task</h2>
      </div>
    </div>
  );
}

export default Taslistnumber;
