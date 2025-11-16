import React, { useContext, useState } from 'react'
import { UserContext } from './Store'
import { useParams } from 'react-router'

const Second = () => {
const {finalResult,dispatch}=useContext(UserContext)
function abc(){
    dispatch(null)

}
  return (
    <div>
      {finalResult?.map((li)=>(
       <>
       <h3>{li.name}</h3>
       </> 
      ))}

      <button onClick={abc}>Click</button>
    </div>
  )
}

export default Second
