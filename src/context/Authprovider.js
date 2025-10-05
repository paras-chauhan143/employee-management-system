

import React, { createContext, useState } from "react";
import { getLocalStorage, setLocalStorage } from "../utils/Localstorage";

export const Authcontext = createContext();

function Authprovider({ children }) {
  
  // ensure localStorage has data before reading
  setLocalStorage(); // ye ek baar call karke initial data set kar de

  // directly get data from localStorage
  const { employees, admin } = getLocalStorage();
  const [userData, setUserData] = useState({ employees, admin });

  return (
  <Authcontext.Provider value={[ userData, setUserData ]}>
      {children}
    </Authcontext.Provider>
  );
}

export default Authprovider;



