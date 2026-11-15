import { useContext } from "react"
import { LanguageContext } from "~/contexts/language"

export default function Wrapper(props) {
  const lang = useContext(LanguageContext)?.langPack
  return (
    <div className="bg-gray-50 dark:bg-dark-background w-screen min-h-screen" dir={lang?.lang=="fa"?"rtl":"ltr"}>{
      props.children
    }</div>
  )
}