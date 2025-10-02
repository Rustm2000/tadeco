import { Facebook, Instagram, InstagramIcon, Linkedin } from "lucide-react";
import { title } from "process";
import React from "react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";

import { cn } from "@/lib/utils";
import Link from "next/link";
interface props{
className?:string;
iconClassName?:string;
tooltipClassName?:string;

}
const socialLink =[
    {
        title: "Instagram",
        href:"https://www.instagram.com/@reactjsBD",
        icon:<Instagram className="w-5 h-5 "/>,
    },
{
         title: "Facebook",
        href:"https://www.facebook.com/@reactjsBD",
        icon:<Facebook className="w-5 h-5 "/>,
    },

{
         title: "Linkedin",
        href:"https://www.Linkedin.com/@reactjsBD",
        icon:<Linkedin className="w-5 h-5 "/>,
    },


];

const SocialMedia=({className,iconClassName,tooltipClassName}:props) =>{
  return (
   <TooltipProvider>
    <div className={cn("flex items-center gap-3.5",className)}> 
    {socialLink?.map((item)=>(
        <Tooltip key={item?.title}>
            <TooltipTrigger asChild>
                
           <Link    key={item?.title} 
           target="_blank"
           rel="oupps"
           
           
           href={item?.href} className={cn("p-2  border rounded-full hover:text-gray-900 border-shop_bronze",iconClassName)}
             >
                {item?.icon}
             </Link> 


                
            </TooltipTrigger>

          <TooltipContent className={cn("bg-shop_bronze text-darkColor font-semibold border border-shop_light_pink ",tooltipClassName)}>
            {item?.title}
          </TooltipContent>
        </Tooltip>
    ))}
    </div>
   </TooltipProvider>
  )
};
export default SocialMedia;