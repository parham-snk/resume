
import useLang from "~/contexts/language"

export default function Wrapper(props) {
  const lang = useLang(state=>state.langPack)
  return (
    <div className=" dark:bg-dark-background w-screen max-w-[1600px]  min-h-screen flex justify-center items-start flex-col  font-eng rtl:font-fa" dir={lang?.lang=="fa"?"rtl":"ltr"}>{
      props.children
    }</div>
  )
}