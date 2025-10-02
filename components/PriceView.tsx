import React from "react";
import PriceFormattor from "./PriceFormatter";
import PriceFormatter from "./PriceFormatter";
interface Props{
price:number|undefined;
discount?:number|undefined;
className?:string;



}

const PriceView=({price,discount,className}:Props) =>{
  return (

    <div className="flex items-center gap-2">
<PriceFormatter amount={price} />

{price&&discount&&<PriceFormatter amount={price+(discount*price)/100} className="line-through text-xs font-normal text-darkColor "/>}
</div>

  );
};
export default PriceView;