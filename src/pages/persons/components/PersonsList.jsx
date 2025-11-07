import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function List({ pearsonList = [] }) {
  return (
    <>
      <ul className="list bg-base-100 rounded shadow-md py-4">
        <li className="p-4 pb-2 text-xs opacity-60 tracking-wide">
          Participantes registrados
        </li>
        {
          pearsonList.length > 0 ? (
            pearsonList.map((item, index) => {
              return (
                <ListItem
                  key={index}
                  data={item}
                />
              )
            })
          ) : null
        }
      </ul>
    </>
  );
}

function ListItem({ data }) {
  const navigation = useNavigate()
  return (
    <>
      <li className="list-row flex justify-between items-center">
        <div>
          <img
            className="size-10 rounded-box md:size-15"
            src={data.avatar}
          />
        </div>
        <div>
          <div className="md:text-lg font-bold">{`${data.name} ${data.lastName}`}</div>
          <div className="text-xs uppercase font-semibold opacity-60">
            { data.job }
          </div>
        </div>
        <button className="btn btn-square btn-primary" onClick={
          () => navigation("/index/gafete/"+data.id)
        }>
          Ver
        </button>
      </li>
    </>
  );
}
