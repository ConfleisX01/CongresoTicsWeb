export default function Card({ data }) {
    return (
        <>
            <div className="w-full h-full flex flex-col justify-center p-2 md:flex-row gap-10">
                <CardFront data={data} />
                <CardBack data={data} />
            </div>
        </>
    )
}

function CardFront({ data }) {
    return (
        <>
            <div className="w-full h-200 md:w-120 h-200 rounded shadow-lg flex flex-col items-center justify-center"
                style={{ backgroundImage: "url('/cardbg.svg')" }}>
                <div className="grow-1 items-center justify-center flex">
                    <div className="avatar">
                        <div className="ring-primary ring-offset-base-300 w-64 rounded-full ring-5 ring-offset-2">
                            <img src={data.avatar} />
                        </div>
                    </div>
                </div>

                <div className="grow-1">
                    <h2 className="text-center font-bold text-5xl p-5">Juan Pablo</h2>
                    <p className="text-center font-bold text-xl uppercase">Desarrollador</p>
                </div>
                <div className="w-full bg-gray-950 p-4 text-center text-white">
                    <h2 className="font-bold">Universidad Tecnologia de Leon</h2>
                </div>
            </div>
        </>
    )
}

function CardBack({ data }) {
    return (
        <>
            <div className="w-full h-200 md:w-120 h-200 rounded shadow-lg flex flex-col items-center"
                style={{ backgroundImage: "url('/cardbg.svg')" }}>
                <div className="grow-1 p-2 flex flex-col items-center justify-center">
                    <h2 className="font-bold text-xl">Twitter: <span className="text-indigo-600">{ data.twitter }</span></h2>
                    <h2 className="font-bold text-xl">Correo: <span className="text-indigo-600">{ data.email }</span></h2>
                </div>
                <div className="w-full bg-gray-950 flex items-center justify-center p-5">
                    <img src="/frame.png" className="w-50 h-50"/>
                </div>
            </div>
        </>
    )
}