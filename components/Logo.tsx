import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image"
import React from "react";

const Logo =({className,spanDesign}:{className?:string,spanDesign?:string}) => {
    return<Link href={"/"} className="inline-flex">
        <div className="mx-4 hover:scale-110">
        <Image src={"/logo-2.png"} alt="logo-tadeco" width={200} height={200} />
    </div>

    </Link>;
};
export  default Logo;