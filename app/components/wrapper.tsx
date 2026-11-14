export default function Wrapper(props) {
  return (
    <div className="dark:bg-dark-background w-screen min-h-screen">{
      props.children
    }</div>
  )
}