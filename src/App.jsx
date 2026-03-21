
import { Outlet } from 'react-router'
import './App.css'
import Navbar from './pages/Navbar/Navbar'
import Footer from './pages/Footer/Footer'

function App() {
  

  return (
    <>
     <Navbar></Navbar>
     <Outlet></Outlet>
     <Footer></Footer>
    </>
  )
}

export default App
