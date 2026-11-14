import { Outlet } from "react-router";
import Navbar from "./components/navbar/navbar";
import { useContext } from "react";
import { ThemeContext } from "./contexts/theme";

export default function Main() {
  const theme=useContext(ThemeContext)
  return (
    <div className="dark:bg-zinc-950 w-fit h-fit bg-red-700">
      <Navbar />
      <Outlet />
    </div>
  )
}