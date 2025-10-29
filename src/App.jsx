import React from 'react'
import Navbar from '../Components/Navbar'
import Home from '../Components/Home'
import Expertise from '../Components/expertise'
import Skills from '../Components/Skills'
import Contact from '../Components/Contact'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';


const App = () => {
  return (
    <>
      <Navbar />
      <div className='overflow-x-hidden'>
      <Home />
      <Expertise />
      <Skills />
      <Contact />
    </div>
    </>
  )
}

export default App