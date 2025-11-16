import React from 'react'
import {BrowserRouter,Route,Routes} from 'react-router'
import First from './First'
import Second from './Second'

const App = () => {
  let person={
    name:"Nandhana",
    palce:"Palakkad",
    age:21,
    mobile:8590170842
  }

  localStorage.setItem('PersonInfo',JSON.stringify(person))
  const localStorageValues=JSON.parse (localStorage.getItem('PersonInfo'))
  console.log("@@@@@@@@@@@@@@@@@@@@",localStorageValues);
  
  return (
   <BrowserRouter>
    <Routes>
      <Route path="/" element={<First />} />
      <Route path="/abcd" element={<Second />} />
    </Routes>
  </BrowserRouter>
  )

}

export default App
