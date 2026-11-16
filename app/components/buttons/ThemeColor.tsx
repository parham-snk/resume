import { useContext, useEffect } from "react";
import { BsSunFill, BsMoonFill } from "react-icons/bs";
import { LanguageContext } from "~/contexts/language";
import { ThemeContext } from "~/contexts/theme";

export default function SwitchTheme() {
  const { isDark, setIsDark } = useContext(ThemeContext)!
  const { language } = useContext(LanguageContext)
  useEffect(() => {
    console.log(isDark)
  }, [isDark])
  return (
    <div className="flex flex-row p-2 overflow-hidden w-8.5 h-full rounded-full bg-white/50 dark:bg-dark-surface/50 backdrop-blur-xl border border-gray-400 dark:border-white/10  cursor-pointer" onClick={() => setIsDark(!isDark)}>
      <div className={`flex flex-row gap-4 transition-all duration-300 ${isDark ? (language=="eng"?"-translate-x-8.5":"translate-x-8.5") : "translate-x-[5]"}`}>
        <BsSunFill size={16} />
        <BsMoonFill size={16} className="px-0.5 box-content" />
      </div>
    </div>
  )
}