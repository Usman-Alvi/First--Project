import React from 'react'
import {  Route, Routes } from 'react-router-dom'
import Ecommerce from './pages/ecommerce'
import Detail from './pages/Detail'
import "./App.css"

const App = () => {
  return (
    <div>


       < Routes>  
       <Route path = "/" element = {<Ecommerce/>}/> 
       <Route path = "/:id" element = {<Detail/>}/>

       
       </Routes>
    </div>
  )
}

export default App
