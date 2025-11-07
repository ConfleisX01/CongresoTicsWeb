import { useNavigate } from "react-router-dom";
import List from "./components/PersonsList";
import { useEffect, useState } from "react";
import axios from "axios";

export default function PearsonsPage() {
  const navigate = useNavigate();
  const [list, setList] = useState([]);
  const [filterName, setFilterName] = useState("");
  const [filteredList, setFilteredList] = useState([]);

  const getUsers = () => {
    axios.get("https://congresoticsserver.onrender.com/users")
      .then(function (response) {
        console.log(response)
        if (response.status == 200) {
          let data = response.data
          setList(data)
        }
      })
      .catch(function (error) {
        console.error("Error al obtener a los usuarios")
      })
  }

  useEffect(() => {
    const filtered = list.filter((user) => user.name.toLowerCase().includes(filterName.toLocaleLowerCase()))
    setFilteredList(filtered)
  }, [ filterName, list ])

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <>
      <div className="p-2 text-center flex flex-col gap-6 md:w-1/2">
        <h2 className="text-2xl font-bold md:text-4xl">Asistentes Registrados</h2>
        <div className="w-full flex gap-x-2">
          <input className="input w-full" placeholder="Ingrese el nombre del participante..." value={filterName} onChange={(e) => setFilterName(e.target.value)} />
        </div>
        <div className="w-full flex-col">
          <button className="btn btn-info" onClick={() => {
            navigate("/index/registro")
          }}>Registro</button>
          <List pearsonList={filteredList} />
        </div>
      </div>
    </>
  );
}
