import "bootstrap/dist/css/bootstrap.min.css";
import {BrowserRouter, Routes, Route } from 'react-router';
import './App.css'
import Item from "./pages/Item";
import View from "./pages/Item";
import Student from "./pages/Student";
import Menu from "./components/Menu";
import { Home } from "./pages/Home";


function App() {

  return (
    
      <div className="App-content">
        <BrowserRouter>
        <Menu/>
        <Routes>
           <Route path="home" element = {<Home/>}/>
            <Route path="student" element = {<Student/>}/>
             <Route path="item" element = {<Item/>}/>
             <Route path="View" element = {<View/>}/>
              
        </Routes>
        </BrowserRouter>
       
      </div>
  )
}

export default App
