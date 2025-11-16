import React, { useContext, useEffect, useState } from 'react'
import axios from 'axios'
import {Link} from 'react-router' 
import { UserContext } from './Store'


const First = () => {
    const {dispatch}=useContext(UserContext)


    const [state,setState]=useState()

async function display() {
    
    const a= await axios.get(`https://jsonplaceholder.typicode.com/users`)
    dispatch(a.data)
    setState(a.data)
    
}
useEffect(()=>{
    display()
},[])


  return (
    <div>
        {state?.map((li)=>(
         <>
         
         <h3>{li.name}</h3>
         </>
         

        ))}
      <Link to={`/abcd`}>Move to Next Page</Link>
    </div>
  )
}

export default First
