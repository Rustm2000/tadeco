import Container from "@/components/Container";
import ProductCard from "@/components/ProductCard";
import { Title } from "@/components/text";
import { getDealProducts } from "@/sanity/queries";
import React from "react";

const DealPage = async () => {
  const products = await getDealProducts();

  return (
    <div className="py-16 lg:py-20 bg-gradient-to-br from-shop_bronze/40 via-shop_bronze/20 to-white min-h-screen">
      <Container>
        {/* Page Title */}
        <Title className="mb-10 text-2xl md:text-3xl lg:text-4xl font-extrabold text-shop_dark_green uppercase tracking-wide underline decoration-shop_dark_green underline-offset-8">
          Bons Plans de la Semaine
        </Title>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 lg:gap-8">
          {products?.map((product) => (
            //@ts-ignore
            <ProductCard key={product?._id} product={product} />
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-12">
          <a
            href="/boutique"
            className="inline-block bg-shop_dark_green text-white px-8 py-3 rounded-lg font-semibold uppercase tracking-wider shadow-lg hover:shadow-2xl hover:bg-shop_bronze hover:text-shop_dark_green transition-all duration-300"
          >
            Voir Tous les Produits
          </a>
        </div>
      </Container>
    </div>
  );
};

export default DealPage;
