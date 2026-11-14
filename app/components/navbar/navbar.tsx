import { useContext } from "react"
import { Link, NavLink } from "react-router"
import { ThemeContext } from "~/contexts/theme"
import { AiFillInstagram } from "react-icons/ai"
import SwitchTheme from "../buttons/ThemeColor"
import SwitchLanguageBTN from "../buttons/languageColor"
import { LanguageContext } from "~/contexts/language"
export default function Navbar() {
  const { langPack, language} = useContext(LanguageContext)

  return (
    <div className={`fixed top-0 w-screen h-fit flex flex-row p-4 px-8 justify-start items-center dark:text-white transition-all`} dir={language=="fa" ?"rtl":"ltr"}>
      <nav className={`bg-white/20 backdrop-blur-lg border border-dark-border/20 dark:border-white/20 rounded-3xl w-fit h-fit p-1 px-3 flex flex-row items-center dark:bg-dark-background/80`}>
        <Link to={"/"} className="p-1 px-3 rounded">
          <AiFillInstagram size={28} className="drop-shadow-2xl" />
        </Link>
        <NavLink to={"/"} className={({ isActive }) => ` text-md scale-80 transition-all font-bold font-sans rounded-2xl p-1 px-4   
        ${isActive ? "bg-dark-background text-white dark:bg-dark-surface" : "dark:text-white bg-transparent"}`} >
          {langPack.navbar.home}
        </NavLink>

        <NavLink to={"/call"} className={({ isActive }) => ` text-md scale-80 transition-all duration-300  font-bold font-sans rounded-2xl p-1 px-4  
         ${isActive ? "bg-dark-background text-white dark:bg-dark-surface" : "dark:text-white bg-transparent"}`} >
          {langPack.navbar.call}
        </NavLink>



      </nav>
      <div className="flex flex-row gap-3 items-center ms-1 scale-85 bg-white dark:bg-dark-background">
        <SwitchTheme />
        <SwitchLanguageBTN />
      </div>
    </div>
  )
}