import axios from "axios";
import { useEffect, useState } from "react";
import { User } from "../../../class/User";
import { useNavigate } from "react-router-dom";

export default function Form() {
  const [name, setName] = useState();
  const [lastName, setLastName] = useState();
  const [email, setEmail] = useState();
  const [twitter, setTwitter] = useState();
  const [job, setJob] = useState();
  const [avatarIndex, setAvatar] = useState(0);
  const [avatarImage, setAvatarIma] = useState();
  const [terms, setTerms] = useState(false);
  const navigation = useNavigate()

  const avatarItems = [
    "https://img.daisyui.com/images/profile/demo/superperson@192.webp",
    "https://img.daisyui.com/images/profile/demo/yellingcat@192.webp",
    "https://img.daisyui.com/images/profile/demo/distracted1@192.webp",
  ];

  const setAvatarImage = () => {
    setAvatarIma(avatarItems[avatarIndex]);
  };

  useEffect(() => {
    setAvatarImage();
  }, [avatarIndex]);

  const createNew = () => {
    const user = new User(name, lastName, email, twitter, job, avatarImage);
    axios.post("https://congresoticsserver.onrender.com/users", user)
    .then(function (response) {
      if (response.status == 201) {
        alert("Se agrego el participante con exito")
        navigation("/index/participantes")
      } else {
        alert("Error al agregar al participante")
      }
    })
    .catch(function (error) {
      console.error("Error de servidor")
    })
  };

  return (
    <>
      <div className="w-full flex flex-col gap-5">
        <input
          className="input w-full"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="input w-full"
          placeholder="Apellidos"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        <input
          className="input w-full"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="input w-full"
          placeholder="Twitter"
          value={twitter}
          onChange={(e) => setTwitter(e.target.value)}
        />
        <input
          className="input w-full"
          placeholder="Ocupación"
          value={job}
          onChange={(e) => setJob(e.target.value)}
        />
        <div className="w-full flex flex-row justify-between">
          <div className="avatar flex flex-col items-center gap-2">
            <div className="w-24 rounded">
              <img src={avatarItems[0]} />
            </div>
            <label>Avatar 1</label>
            <input
              type="radio"
              className="radio"
              name="avatar"
              onClick={() => setAvatar(0)}
            />
          </div>
          <div className="avatar flex flex-col items-center gap-2">
            <div className="w-24 rounded">
              <img src={avatarItems[1]} />
            </div>
            <label>Avatar 2</label>
            <input
              type="radio"
              className="radio"
              name="avatar"
              onClick={() => setAvatar(1)}
            />
          </div>
          <div className="avatar flex flex-col items-center gap-2">
            <div className="w-24 rounded">
              <img src={avatarItems[2]} />
            </div>
            <label>Avatar 3</label>
            <input
              type="radio"
              className="radio"
              name="avatar"
              onClick={() => setAvatar(2)}
            />
          </div>
        </div>
        <div className="flex flex-row gap-x-2">
          <label>Lei y acepto los terminos y condiciones</label>
          <input
            type="checkbox"
            className="checkbox  checkbox-primary"
            onClick={() => setTerms(terms ? false : true)}
          />
        </div>
        <button className="btn btn-success" disabled={terms ? false : true} onClick={() => createNew()}>
          Guardar
        </button>
      </div>
    </>
  );
}
