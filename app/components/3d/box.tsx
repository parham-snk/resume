import { Canvas } from "@react-three/fiber";
import type { HTMLAttributes } from "react";

export default function Box({className}:{className?:HTMLAttributes<HTMLDivElement>["className"]}){


  return(
    <div className={`fixed ${className}`}>
      <Canvas >
 
      </Canvas>
    </div>
  )
}