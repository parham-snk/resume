// import { createContext, useEffect, useState } from "react";
import LANGUAGE from "../../public/languages.json"
import { create } from "zustand";


interface ILanguageContext {
  language: "fa" | "eng",
  setLanguage: (lang: "fa" | "eng") => void,
  langPack: typeof LANGUAGE.eng | null

}
// const LanguageContext = createContext<ILanguageContext | null>(null)









const useLang = create<ILanguageContext>(set => {

  return {
    language: "eng",
    langPack: LANGUAGE.eng,

    setLanguage: (val) => (
      set(() => {
        localStorage.setItem("language", val)

        return {
          langPack: val == "eng" ? LANGUAGE.eng : LANGUAGE.fa,
          language: val
        }
      })
    )
  }

})




export default useLang