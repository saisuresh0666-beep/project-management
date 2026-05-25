import React from 'react'
import './App.css'
import ProjectAdd from './components/ProjectAdd'
import 'bootstrap/dist/css/bootstrap.min.css';
import {
  Route,
  Routes,
} from "react-router-dom";
import UserLogin from './components/UserLogin';
const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<UserLogin />}></Route>
        <Route path="/project" element={<ProjectAdd />}></Route>

      </Routes>
    </>
  )
}

export default App
