import React, { useEffect, useReducer } from 'react'
import { createContext } from 'react'


export const UserContext=createContext()

function Store({children}){
    
    let initialState={
        fisrtPageData:JSON.parse(localStorage.getItem("Athul")) || null
    }


function display(state,action){
    console.log(action);
    return{fisrtPageData:action}
    
}
const [state,dispatch]=useReducer(display,initialState)

useEffect(()=>{
    localStorage.setItem("Athul",JSON.stringify(state.fisrtPageData))
},[state])
console.log("value............",state.fisrtPageData);


return(
    <UserContext.Provider value={{dispatch,finalResult:state.fisrtPageData}}>
{children}
    </UserContext.Provider>
)
}

export default Store
