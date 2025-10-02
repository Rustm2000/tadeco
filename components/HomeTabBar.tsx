"use client";
import Link from "next/link";
import { productType } from "./constants/data";

interface Props {
  selectedTab: string;
  onTabSelect: (tab: string) => void;
}

const HomeTabBar = ({ selectedTab, onTabSelect }: Props) => {
  return (
    <div className="flex items-center justify-between flex-wrap gap-5">
      {/* Tabs */}
      <div className="flex items-center gap-3 text-sm font-semibold">
        {productType?.map((item) => (
          <button
            onClick={() => onTabSelect(item?.title)}
            key={item?.title}
            className={`px-5 py-2 md:px-6 md:py-2 rounded-full border transition-all duration-300 
              ${
                selectedTab === item?.title
                  ? "bg-shop_bronze text-white border-shop_bronze shadow-md"
                  : "bg-white text-shop_dark_green border-shop_bronze hover:bg-shop_light_pink hover:text-shop_dark_green"
              }`}
          >
            {item?.title}
          </button>
        ))}
      </div>

      {/* View all button */}
      <Link
        href={"/boutique"}
        className="px-5 py-2 md:px-6 md:py-2 rounded-full border border-shop_bronze bg-white text-shop_dark_green font-medium transition-all duration-300 hover:bg-shop_bronze hover:text-white hover:shadow-md"
      >
        Voir tout
      </Link>
    </div>
  );
};

export default HomeTabBar;
