import { cn } from "@/lib/utils";
import { Product } from "@/sanity.types";
import { Heart } from "lucide-react";

const AddToWhishlistButton =({
product,
className,
}:{
  product:Product;
  className?:string
}) =>{
  return (
<div className={cn("absolute top-2 right-2",className)}> 
  <button className="p-2.5 rounded-full hover:bg-darkColor  hover:text-white hoverEffect" >
    <Heart size={15}/>
  </button>
</div>
  );
};
export default AddToWhishlistButton;