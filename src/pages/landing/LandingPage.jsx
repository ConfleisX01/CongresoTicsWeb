import { useNavigate } from "react-router-dom"

export default function LandingPage() {
const navigate = useNavigate()

  const openMainPage = () => {
    navigate("/index")
  }

  return (
    <>
    <div className="w-full h-full p-4 flex flex-col items-center gap-4 justify-center text-white">
      <h1 className="font-bold text-5xl">Congreso de Tecnologías de la Información</h1>
      <img className="animate__animated animate__bounceInDown" src="https://www.utleon.edu.mx/resource/img/por%20siempre.png"  />
      <button className="btn animate__animated animate__bounce btn-primary btn-ghost text-4xl font-bold" onClick={() => openMainPage()}>Entrar Ahora</button>
    </div>
    </> 
  )
}
