import AddToCartButton from "@/components/AddToCartButton";
import Container from "@/components/Container";
import FavoriteButton from "@/components/FavoriteButton";
import ImageView from "@/components/ImageView";
import PriceView from "@/components/PriceView";
import ProductCharacteristics from "@/components/ProductCharacteristics";
import { getProductBySlug } from "@/sanity/queries";
import { CornerDownLeft, StarIcon, Truck } from "lucide-react";
import { notFound } from "next/navigation";
import React from "react";
// Importation des icônes manquantes
import { FaRegQuestionCircle } from "react-icons/fa";
import { FiShare2 } from "react-icons/fi"; 
import { RxBorderSplit } from "react-icons/rx"; 
// TbTruckDelivery n'est pas utilisé dans le code restylé, donc je l'enlève pour plus de propreté

const SingleProductPage = async ({
  params,
}: {
  // 🌟 CORRECTION 1 : Les params ne sont pas une Promise dans Next.js Pages
  params: { slug: string }; 
}) => {
  // 🌟 CORRECTION 1 : Pas besoin de 'await' sur params
  const { slug } = params; 
  
  const product = await getProductBySlug(slug);
  
  if (!product) {
    return notFound();
  }

  // Détermination de l'état du stock
  const isOutOfStock = product?.stock === 0;

  return (
    <Container className="flex flex-col md:flex-row gap-12 py-12 lg:py-16">
      
      {/* Colonne 1: VUE DE L'IMAGE (50%) */}
      {product?.images && (
        <div className="w-full md:w-1/2 sticky top-20 self-start"> 
            <ImageView images={product?.images} isStock={product?.stock} />
        </div>
      )}
      
      {/* Colonne 2: DÉTAILS DU PRODUIT (50%) */}
      <div className="w-full md:w-1/2 flex flex-col gap-8">
        
        {/* 1. TITRE ET DESCRIPTION */}
        <div className="space-y-3 pb-4 border-b border-gray-100">
          <h2 className="text-3xl lg:text-4xl font-extrabold text-shop_dark_green tracking-tight">
            {product?.title} 
          </h2>
          <p className="text-sm text-gray-500 tracking-wide max-w-lg">
            {product?.description}
          </p>
          
          {/* Rating */}
          <div className="flex items-center gap-2 text-sm pt-2">
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, index) => (
                <StarIcon
                  key={index}
                  size={14}
                  className="text-yellow-500"
                  fill="#facc15" 
                />
              ))}
            </div>
            <p className="font-semibold text-gray-700">{`(120 avis)`}</p>
            <span className="text-gray-400">|</span>
            <p className="text-shop_dark_green font-medium underline cursor-pointer hover:text-shop_bronze">
                Écrire un avis
            </p>
          </div>
        </div>
        
        {/* 2. PRIX ET STOCK */}
        <div className="space-y-4 py-2">
            <PriceView
                price={product?.price}
                discount={product?.discount}
                // Prix en Bronze pour l'accent
                className="text-4xl font-extrabold text-shop_bronze" 
            />
            {/* Statut du Stock */}
            <p
                className={`px-4 py-2 text-sm inline-block font-bold rounded-full ${
                    isOutOfStock 
                        ? "bg-red-500/10 text-red-700 border border-red-300" 
                        : "text-shop_dark_green bg-shop_dark_green/10 border border-shop_dark_green/30"
                }`}
            >
                {isOutOfStock ? "Rupture de Stock" : "En Stock et Prêt à être expédié"}
            </p>
        </div>
        
        {/* 3. BOUTONS D'ACTION (Ajouter au Panier / Favori) */}
        <div className="flex items-center gap-3">
          {/* Le style est désormais géré principalement dans AddToCartButton.tsx */}
          <AddToCartButton 
              product={product} 
              className={`text-lg px-8 py-3 rounded-full font-bold transition-colors duration-300 
                  ${isOutOfStock 
                      ? "bg-gray-400 cursor-not-allowed text-white" 
                      : "bg-shop_bronze hover:bg-shop_dark_green text-white"
                  }`}
              disabled={isOutOfStock}
          >
             {isOutOfStock ? "INDISPONIBLE" : "AJOUTER AU PANIER"}
          </AddToCartButton>
          
          {/* Bouton Favori : Style épuré, accent Vert Foncé */}
          <FavoriteButton 
              showProduct={true} 
              product={product} 
              className="p-3 rounded-full border border-shop_dark_green/50 text-shop_dark_green hover:bg-shop_dark_green/10 transition-colors"
          />
        </div>
        
        {/* 4. CARACTÉRISTIQUES (Si elles existent) */}
        <ProductCharacteristics product={product} />

        {/* 5. INFOS & SERVICES (Lignes nettes et icônes thématiques) */}
        <div className="flex flex-wrap items-center justify-start gap-x-8 gap-y-4 border-t border-b border-gray-200 py-4">
          
          <div className="flex items-center gap-2 text-sm text-gray-700 hover:text-shop_dark_green transition-colors cursor-pointer">
            <RxBorderSplit className="text-lg text-shop_dark_green" />
            <p>Comparer les options</p>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-gray-700 hover:text-shop_dark_green transition-colors cursor-pointer">
            <FaRegQuestionCircle className="text-lg text-shop_dark_green" />
            <p>Poser une question</p>
          </div>
          
           <div className="flex items-center gap-2 text-sm text-gray-700 hover:text-shop_dark_green transition-colors cursor-pointer">
            <FiShare2 className="text-lg text-shop_dark_green" />
            <p>Partager ce produit</p>
          </div>
        </div>

        {/* 6. EXPÉDITION ET RETOURS (Blocs structurés) */}
        <div className="flex flex-col border border-gray-200 rounded-xl overflow-hidden">
          
          <div className="p-4 flex items-start gap-4 border-b border-gray-200 bg-gray-50/50">
            <Truck size={30} className="text-shop_bronze flex-shrink-0 mt-1" />
            <div>
              <p className="text-base font-bold text-shop_dark_green">
                Livraison Standard Gratuite
              </p>
              <p className="text-sm text-gray-600 mt-0.5">
                <span className="underline underline-offset-2 hover:text-shop_bronze cursor-pointer">
                    Vérifiez la disponibilité
                </span> en entrant votre code postal.
              </p>
            </div>
          </div>
          
          <div className="p-4 flex items-start gap-4">
            <CornerDownLeft size={30} className="text-shop_bronze flex-shrink-0 mt-1" />
            <div>
              <p className="text-base font-bold text-shop_dark_green">
                Politique de Retour
              </p>
              <p className="text-sm text-gray-600 mt-0.5">
                Retour gratuit sous 30 jours après la livraison.{" "}
                <span className="underline underline-offset-2 hover:text-shop_bronze cursor-pointer">Détails de la garantie.</span>
              </p>
            </div>
          </div>
        </div>
        
      </div>
    </Container>
  );
};

export default SingleProductPage;