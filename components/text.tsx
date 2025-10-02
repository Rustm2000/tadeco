import { cn } from "@/lib/utils"
import { Children } from "react"

 const Title=({children,className}:{children:React.ReactNode,className?:string})=>{
    return <h2 className={cn("texte-3xl md:text-3xl font-semibold capitalize tracking-wide mb-5 font-sans",className)}>{children}</h2>
}
const SubTitle=({children,className}:{children:React.ReactNode,className?:string})=>{
    return <h3 className={cn("texte-3xl md:text-3xl font-semibold capitalize tracking-wide mb-5 font-sans",className)}>{children}</h3>
}

const SubText=({children,className}:{children:React.ReactNode,className?:string})=>{
    return <p className={cn("text-gray-500 text-sm",className)}>{children} </p>
}
export {Title, SubTitle,SubText};
