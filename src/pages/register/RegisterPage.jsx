import Form from "./components/Form";

export default function RegisterPage() {
  return (
    <>
      <div className="p-2 flex flex-col items-center gap-6 md:w-1/3">
        <h2 className="font-bold text-2xl md:text-4xl">Registro de participantes</h2>
        <Form />
      </div>
    </>
  );
}
