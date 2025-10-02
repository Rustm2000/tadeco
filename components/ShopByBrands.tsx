import React from "react";
import { Title } from "./text";
import Link from "next/link";
import Image from "next/image";
import { getAllBrands } from "@/sanity/queries";
import { Brand } from "@/sanity.types";
import { urlFor } from "@/sanity/lib/image";

const ShopByBrands = async () => {
  const brands: Brand[] = await getAllBrands();

  return (
    <div className="mb-10 lg:pb-20 bg-shop_bronze/40 p-5 lg:p-7 rounded-md">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <Title className="text-sm text-shop_dark_green">Boutique par marques</Title>
        <Link
          href="/boutique"
          className="text-xs font-semibold tracking-wide text-shop_dark_green hover:text-shop_bronze transition-colors"
        >
          Voir Tout
        </Link>
      </div>

      {/* Brands list */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {brands?.map((brand) => (
          <Link
            href={`/brand/${brand?.slug?.current}`}
            key={brand?.slug?.current || brand._id}
            className="flex flex-col items-center justify-center p-3 bg-white rounded-md shadow-sm hover:shadow-lg transition-all hover:scale-105"
          >
            {brand?.image && (
              <Image
                src={urlFor(brand?.image).url()}
                alt="branImage" // ✅ fixed
                width="120"
                height="60"
                className="object-contain mb-2"
              />
            )}
            <span className="text-shop_dark_green font-medium text-sm text-center">
              {brand.title}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default ShopByBrands;
