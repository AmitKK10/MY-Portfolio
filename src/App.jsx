import {BrowserRouter,Routes,Route} from 'react-router-dom';
import { useState } from 'react';
import './App.css'

import Navbar from './components/navbar/Navbar' 
import Home from './Pages/home/Home'
import About from './Pages/about/About'
import Portfolio from './Pages/portfolio/Portfolio'
import Contact from './Pages/contact/Contact'
import Projects from './Pages/projects/Projects';



function App() {
  const [count, setCount] = useState(0)

  return (
<BrowserRouter>

<Routes>

  <Route path='/' element={<Home/>}/>
  <Route path='/about' element={<About/>}/>
  <Route path='/projects' element={<Projects/>}/>
  <Route path='/contact' element={<Contact/>}/>

</Routes>
</BrowserRouter>
  )
}

export default App
