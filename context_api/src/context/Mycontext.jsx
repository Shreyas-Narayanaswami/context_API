import { createContext,useState } from "react";
//setup out blank store----
export let MyStore=createContext();

//make a provider of our store who handle data 
// and severs to the customers

export const ContextProvider=({children})=>{
 const [toggle, setToggle] = useState(false);
  const [cartItem, setCartItem] = useState([])


  return <MyStore.Provider value={{toggle,cartItem,setCartItem,setToggle}}>{children}</MyStore.Provider>
}

 