import { useEffect, useState } from "react"




// const line = () => {

//   return (
//     <div className="w-2 h-2 fixed z-50
//   bg-dark-border  dark:bg-white   border   dark:border-white  transition-colors  rounded-full  border-black
//     "
//       style={{ visibility: show ? "visible" : "hidden", top: coordinates.y, left: coordinates.x }}
//     >
//       {
//         //top-left
//       }
//       <div className="absolute bottom-1.5 left-0 w-[.5px] h-screen border-l-2 border-dotted border-dark-border/40 dark:border-white/10 transition-colors"></div>

//       {
//         //right-top
//       }
//       <div className="absolute bottom-0 left-1 h-1 w-screen border-t-2 border-dotted  border-dark-border/40 dark:border-white/10 transition-colors"></div>

//       {
//         //bottom-right
//       }
//       <div className="absolute top-0 right-0 w-[.5px] h-screen border-l-2 border-dotted border-dark-border/40 dark:border-white/10 transition-colors"></div>

//       {
//         //left-bottom
//       }
//       <div className="absolute bottom-0 right-1 h-1 w-screen border-t-2 border-dotted border-dark-border/40 dark:border-white/10 transition-colors"></div>

//     </div>
//   )
// }
export default function Cursor() {
  const [show, sestShow] = useState<boolean>();
  const [coordinates, setCoordinates] = useState<{ x: number, y: number }>({
    x: 0,
    y: 0
  })
  useEffect(() => {
    // window.addEventListener("blur", () => sestShow(false))
    window.addEventListener("mousemove", ev => {
      sestShow(true)
      setCoordinates({ x: ev.clientX + 1, y: ev.clientY + 1 })
    })

  }, [])

  return (
    <div className="w-2 h-2 fixed z-50
      border dark:border-white p-2 rounded-full flex justify-center items-center
     "
      style={{ visibility: show ? "visible" : "hidden", top: coordinates.y, left: coordinates.x }}
    >
      <div className="w-0.5 h-0.5 bg-black dark:bg-white p-0.75 rounded-full"></div>
    </div>
  )
}
