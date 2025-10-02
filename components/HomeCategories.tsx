import React from "react";
import { Title } from "./text";
import { Category } from "@/sanity.types";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import Link from "next/link";

const HomeCategories = ({ categories }: { categories: Category[] }) => {
  return (
    <div className="bg-stone-50 border border-shop_bronze/20 my-10 md:my-20 lg:p-7 rounded-md">
      <Title className="border-b pb-3">Catégories Populaires</Title>
      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {categories?.map((category) => (
          <div
            className="bg-shop_bronze/55 p-5 flex items-center gap-4 group rounded-md"
            key={category?._id}
          >
            {category?.image && (
              <div className="overflow-hidden hover:border-shop_bronze hoverEffect w-20 h-20 p-1 rounded-md">
                <Link href={`/category/${category?.slug?.current}`}>
                  <Image
                    src={urlFor(category?.image).url()}
                    alt={category?.title || "categoryImage"}
                    width={500}
                    height={500}
                    className="w-full h-full object-contain group-hover:scale-110 hoverEffect"
                  />
                </Link>
              </div>
            )}

            {/* Text info next to the image */}
            <div className="space-y-1">
              <h3 className="text-base font-semibold">{category?.title}</h3>
              <p className="text-sm">
                <span className="font-bold text-shop_btn_dark_green">
                  ({category?.productCount})
                </span>{" "}
                articles disponibles
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HomeCategories;

