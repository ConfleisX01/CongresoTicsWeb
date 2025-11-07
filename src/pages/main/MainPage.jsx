import { Outlet, useNavigate } from "react-router-dom";
import NavigationBar from "./components/NavigationBar";
import { useEffect } from "react";

export default function MainPage() {
  const navigation = useNavigate();

  useEffect(() => {
    navigation("/index/participantes");
  }, []);

  return (
    <>
      <div className="w-full h-full md:flex flex-col items-center" >
        <NavigationBar />
        <Outlet />
      </div>
    </>
  );
}
