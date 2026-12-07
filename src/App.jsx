import { Routes,Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Header from './components/Header'
import { ToastContainer } from 'react-toastify'
import { Zoom } from 'react-toastify'


function App() {


  return (
    <>
    <Header/>
    <Routes>
      <Route path='/' element={<Home/>} />
    </Routes>
    <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="colored"
transition={Zoom}
/>
    </>
  )
}

export default App
