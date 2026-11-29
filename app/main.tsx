import { Outlet } from "react-router";
import Navbar from "./components/navbar/navbar";




export default function Main() {


  return (
    <div className="dark:bg-zinc-950 w-fit h-fit bg-red-700">
      <Navbar />
      <Outlet />
    </div>
  )
}