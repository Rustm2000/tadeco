"use client";
import React from "react";
import { headerData } from "./constants/data";
import { Item } from "@radix-ui/react-accordion";
import Link from "next/link";
import { usePathname } from "next/navigation";

const HeaderMenu = () => {
  const pathname = usePathname();

  return (
    <div className="hidden md:inline-flex w-1/3 items-center gap-8 text-sm font-semibold tracking-wide text-shop_dark_green">
      {headerData?.map((item) => (
        <Link
          key={item?.title}
          href={item?.href}
          className={`relative group transition-colors duration-300 ${
            pathname === item?.href
              ? "text-shop_bronze"
              : "text-shop_dark_green"
          } hover:text-shop_bronze`}
        >
          {item?.title}

          {/* underline left */}
          <span
            className={`absolute -bottom-1 left-1/2 w-0 h-0.5 bg-shop_bronze transition-all duration-300 group-hover:w-1/2 ${
              pathname === item?.href ? "w-1/2" : ""
            }`}
          />

          {/* underline right */}
          <span
            className={`absolute -bottom-1 right-1/2 w-0 h-0.5 bg-shop_bronze transition-all duration-300 group-hover:w-1/2 ${
              pathname === item?.href ? "w-1/2" : ""
            }`}
          />
        </Link>
      ))}
    </div>
  );
};

export default HeaderMenu;
