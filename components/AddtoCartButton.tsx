
"use client";
import { cn } from "@/lib/utils";
import { Product } from "@/sanity.types";
import { ShoppingBag } from "lucide-react";
import React from "react";

// 🌟 CORRECTION 1 : Ajout de la prop 'children' pour la flexibilité
interface Props {
  product: Product;
  className?: string;
  // Permet de passer le contenu (icône + texte) entre les balises
  children?: React.ReactNode; 
  // Ajout de 'disabled' si non passé via className (bonne pratique)
  disabled?: boolean;
}

const AddtoCartButton = ({ product, className, children, disabled }: Props) => {
  const isOutOfStock = product?.stock === 0;

  const handleAddtoCart = () => {
    // Si la logique d'ajout au panier est ici, le 'children' n'est pas nécessaire
    // Je conserve la structure pour l'exemple, mais la logique doit être dans un hook/contexte réel.
    window.alert(`Produit ${product?.title || 'sélectionné'} ajouté au panier ✅`);
  };

  return (
    <div className="w-full">
      <button
        onClick={handleAddtoCart}
        // 🌟 Utilisation de la prop 'disabled' passée ou calculée
        disabled={isOutOfStock || disabled} 
        className={cn(
          "w-full flex items-center justify-center gap-3 py-3 px-6 rounded-full font-bold uppercase text-lg tracking-wider",
          "shadow-lg transition-all duration-300 transform",
          
          // 🌟 STYLE PREMIUM (Bronze par défaut, Vert Foncé au survol)
          "bg-shop_bronze text-white border border-shop_bronze",
          "hover:bg-shop_dark_green hover:border-shop_dark_green hover:scale-[1.01] hover:shadow-xl",
          
          // Style pour rupture de stock (gris élégant)
          isOutOfStock &&
            "cursor-not-allowed bg-gray-300 text-gray-700 border-gray-300 shadow-none opacity-80 hover:bg-gray-400 hover:scale-100",
            
          className // Application des classes externes en dernier
        )}
      >
        {/* 🌟 CORRECTION 2 : Utilisation de children si passé, sinon le contenu par défaut */}
        {children ? (
          children
        ) : (
          <>
            <ShoppingBag size={18} />
            {isOutOfStock ? "Rupture de Stock" : "Ajouter au panier"}
          </>
        )}
      </button>
    </div>
  );
};

export default AddtoCartButton;