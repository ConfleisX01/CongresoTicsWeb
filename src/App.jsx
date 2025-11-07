import { createBrowserRouter } from 'react-router-dom'
import './App.css'
import LandingPage from './pages/landing/LandingPage'


function App() {
  return (
    <>
      <div className='bg-base-300 w-screen h-screen' style={{ backgroundImage: "url('/bg.svg')" }} >
        <LandingPage />
      </div>
    </>
  )
}

export default App
