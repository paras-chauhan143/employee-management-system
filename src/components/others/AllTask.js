

import React, { useContext } from "react";
import { Authcontext } from "../../context/Authprovider";

function AllTask() {
  const [userData, setUserData] = useContext(Authcontext);
  console.log(userData);

  return (
    <div id="Alltask" className="bg-[#1c1c1c]  p-5 rounded mt-5">

      
      <div className="text-lg font-medium bg-red-400 mb-2 py-2 px-4 flex flex-wrap sm:flex-nowrap justify-between rounded">
        <h2 className="text-lg font-medium text-white w-full sm:w-1/5 mb-1 sm:mb-0">Employee Name</h2>
        <h3 className="text-lg font-medium text-white w-1/2 sm:w-1/5 mb-1 sm:mb-0">New Task</h3>
        <h5 className="text-lg font-medium text-white w-1/2 sm:w-1/5 mb-1 sm:mb-0">Active</h5>
        <h5 className="text-lg font-medium text-white w-1/2 sm:w-1/5 mb-1 sm:mb-0">Completed</h5>
        <h5 className="text-lg font-medium text-white w-1/2 sm:w-1/5">Failed</h5>
      </div>

      
      <div className="overflow-auto h-50">
        {userData.employees.map((elem) => (
          <div
            key={elem.id}
            className="bg-transparent border border-emerald-300 mb-2 py-2 px-4 flex flex-wrap sm:flex-nowrap justify-between rounded"
          >
            <h2 className="text-lg font-medium text-white w-full sm:w-1/5 mb-1 sm:mb-0">{elem.firstName}</h2>
            <h3 className="text-lg font-medium text-blue-700 w-1/2 sm:w-1/5 mb-1 sm:mb-0">{elem.taskNumbers.newTask}</h3>
            <h5 className="text-lg font-medium text-yellow-300 w-1/2 sm:w-1/5 mb-1 sm:mb-0">{elem.taskNumbers.active}</h5>
            <h5 className="text-lg font-medium text-white w-1/2 sm:w-1/5 mb-1 sm:mb-0">{elem.taskNumbers.completed}</h5>
            <h5 className="text-lg font-medium text-red-600 w-1/2 sm:w-1/5">{elem.taskNumbers.failed}</h5>
          </div>
        ))}
      </div>

    </div>
  );
}

export default AllTask;
