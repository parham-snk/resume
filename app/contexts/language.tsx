import { createContext, useEffect, useState } from "react";
import LANGUAGE from "../../public/languages.json"


interface ILanguageContext {
  language: "fa" | "eng", setLanguage: (lang: "fa" | "eng") => void,
  langPack: typeof LANGUAGE.eng
}
const LanguageContext = createContext<ILanguageContext | null>(null)



const LanguageContextProvider = (props: { children: any }) => {
  const [language, setLanguage] = useState<"fa" | "eng">();

  const [langPack, setLangPack] = useState<typeof LANGUAGE.eng>(LANGUAGE.eng);


  useEffect(() => {


    if (language == "fa") {
      setLangPack(LANGUAGE.fa)
      localStorage.setItem("language", "fa")

    } else if (language == "eng") {
      setLangPack(LANGUAGE.eng)
      localStorage.setItem("language", "eng")
    }


  }, [language])


  useEffect(() => {
    const lang = localStorage.getItem("language")

    if (lang) {
      if (lang == "fa") {

        setLanguage("fa")
      } else if (lang == "eng") {

        setLanguage("eng")
      }
    } else {
      const zone =  Intl.DateTimeFormat().resolvedOptions().timeZone
      if (zone.toLocaleLowerCase().includes("tehran")) {
        localStorage.setItem("language", "fa")
      } else {
        localStorage.setItem("language", "eng")

      }

    }


  }, [])
  return (
    <LanguageContext.Provider  value={{
      language, setLanguage, langPack
    }}>
      <div className={`w-full h-full  font-eng rtl:font-fa`}>
        {props.children}
      </div>
    </LanguageContext.Provider>
  )
}


export { LanguageContextProvider, LanguageContext }