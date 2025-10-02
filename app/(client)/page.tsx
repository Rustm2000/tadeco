import Container from "@/components/Container";
import HomeBanner from "@/components/HomeBanner";
import HomeCategories from "@/components/HomeCategories";
import LatestBlog from "@/components/LatestBlog";
import ProductGird from "@/components/ProductGrid";
import ShopByBrands from "@/components/ShopByBrands";
import { getCategories } from "@/sanity/queries";
import React from "react";
const Home=async() =>{
  const categories=await getCategories(6);
  return (
    <Container className="p-10 bg-shop-light-pink">
      <HomeBanner/>
        <ProductGird/>
        <HomeCategories categories={categories}/>
        <ShopByBrands/>
        <LatestBlog/>
      </Container>

  );
};
export default Home;