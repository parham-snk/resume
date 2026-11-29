import { useContext } from "react";
import { MdLanguage } from "react-icons/md";
import useLang from "~/contexts/language";

export default function SwitchLanguageBTN() {
  const { language, setLanguage } = useLang()
  return (
    <div className="group relative w-fit">

      <button
        type="button"
        className="flex items-center justify-center gap-2
    rounded-full border border-gray-400 dark:border-white/10
    bg-white/50 dark:bg-dark-surface/50 backdrop-blur-xl dark:text-white
    px-3 py-2 cursor-pointer"
      >
        <MdLanguage size={16} />
        <span className="text-xs select-none">{language}</span>
      </button>

      <div
        className={
          `absolute  ${language == "fa" ? "right-0" : "left-0"} top-full z-50 mt-2 -translate-x-15 rtl:translate-x-15
    w-32 overflow-hidden rounded-xl border 
    border-gray-400 dark:border-white/10
    bg-white dark:bg-dark-surface
    max-h-0 opacity-0 invisible
    transition-all duration-300
    group-hover:max-h-24 
    group-hover:opacity-100
    group-hover:visible
    group-focus-within:visible
    group-focus-within:opacity-100
    group-focus-within:max-h-24 


    `
        }
      >
        <div className={`flex w-full ${language == "fa" ? "flex-row-reverse" : "flex-row"} justify-between p-2
        
      text-xs text-gray-500 hover:text-black
      dark:text-gray-400 dark:hover:text-white cursor-pointer`} onClick={() => setLanguage("fa")}>
          <span>FA</span>
          <span>فارسی</span>
        </div>

        <div className={`flex w-full ${language == "fa" ? "flex-row-reverse" : "flex-row"} justify-between p-2
      text-xs text-gray-500 hover:text-black
      dark:text-gray-400 dark:hover:text-white cursor-pointer`} onClick={() => setLanguage("eng")}>
          <span>EN</span>
          <span>انگلیسی</span>
        </div>
      </div>

    </div>
  )
}