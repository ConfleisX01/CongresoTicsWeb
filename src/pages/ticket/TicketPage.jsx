import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import Card from "./components/Card"

export default function TicketScreen() {
  const [selectedUser, setSelectedUser] = useState(null)
  const { id } = useParams()

  const getUser = () => {
    axios.get(`https://congresoticsserver.onrender.com/users/${id}`)
      .then(function (response) {
        console.log(response)
        if (response.status == 200) {
          const data = response.data
          console.log(data)
          setSelectedUser(data)
        } else {
          alert("Error al mostrar la informacion del usuario")
        }
      })
      .catch(function (error) {
        console.error("Error de servidor")
      })
  }

  useEffect(() => {
    getUser()
  }, [])

  return (
    <>
      <div className="w-full h-full">
        {
          selectedUser != null ? (
            <Card data={selectedUser} />
          ) : <p>Cargando...</p>
        }
      </div>
    </>
  )
}
