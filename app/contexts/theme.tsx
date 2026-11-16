import { createContext, useContext, useEffect, useState, type ReactElement, type ReactNode } from "react";



type IThemeContext = {
  isDark: boolean, setIsDark: (val: boolean) => void
}
const ThemeContext = createContext<IThemeContext | null>(null);

const ThemeProvider = (props: any) => {

  const [isDark, setIsDark] = useState<boolean | null>();


  // check theme from localStorage
  useEffect(() => {
    const theme: "light" | "dark" | null = localStorage.getItem("theme")
    console.log(theme)
    if (theme != "undefined") {
      if (theme == "dark") return setIsDark(true);
      setIsDark(false)
    } else {
      const media = window.matchMedia('(prefers-color-scheme: dark)');
      if (media.matches) {
        setIsDark(true)
      } else {
        setIsDark(false)
      }
    }
  }, [])

  useEffect(() => {

    if (isDark != null) {
      if (isDark) {
        localStorage.setItem("theme", "dark")
        document.body.style.background="#09090B"
      } else {
        localStorage.setItem("theme", "light")
        document.body.style.background="white"
      }

    }
  }, [isDark])



  return <ThemeContext.Provider value={{ isDark, setIsDark }}>
    <div className={`w-screen h-full flex justify-center items-center    ${isDark ? "dark" : ""}`}>
      {
        props?.children
      }
    </div>
  </ThemeContext.Provider>
}



export { ThemeProvider, ThemeContext }