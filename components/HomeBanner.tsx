import React from "react";
import { Title } from "./text";
import Link from "next/link";
import Image from "next/image";
import { lmp2 } from "@/images/banner/index";

const HomeBanner = () => {
  return (
    // 🌟 1. CONTENEUR ÉPURÉ ET HAUT DE GAMME 🌟
    // Utilise le Vert Foncé (shop_dark_green) comme base de luxe.
    <div className="relative py-16 md:py-24 bg-shop_dark_green rounded-3xl shadow-2xl overflow-hidden 
                    px-6 md:px-16 lg:px-28 flex flex-col md:flex-row items-center justify-between gap-12 md:gap-8">
      
      {/* 1.1. EFFET CRÉATIF : Dégradé doux en Bronze dans le coin pour rompre la monotonie. */}
      <div 
        className="absolute bottom-0 right-0 w-1/3 h-1/2 opacity-20" 
        style={{ background: 'radial-gradient(circle at bottom right, var(--color-shop-bronze), transparent 60%)' }}
      />
      <div className="absolute top-0 left-0 w-2/3 h-2/3 opacity-5" 
           style={{ backgroundImage: 'radial-gradient(circle at top left, white, transparent 70%)' }}
      />

      {/* 2. SECTION TEXTE : Minimalisme et Forte Hiérarchie */}
      <div className="relative z-10 text-white space-y-7 md:max-w-xl">
        
        {/* Titre principal : Léger et Élégant */}
        <Title className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight tracking-tight">
          Transformez votre intérieur
        </Title>
        
        {/* Sous-titre Promotionnel : Contraste Fort en Bronze */}
        <p className="text-xl md:text-2xl font-extrabold text-shop_bronze tracking-wide pt-2 border-l-4 border-shop_bronze pl-4">
          Jusqu’à -25 % sur la Lampe de table design !
        </p>

        {/* Bouton CTA : Nette, Grande, et Orientée Expérience */}
        <Link
          href="/boutique"
          // 🌟 Style de bouton plus carré et affirmé.
          className="inline-flex items-center justify-center 
                     bg-shop_bronze text-shop_dark_green 
                     px-8 py-3.5 rounded-lg text-lg font-bold uppercase tracking-wider 
                     transition-all duration-300 
                     shadow-2xl shadow-shop_bronze/50 
                     hover:bg-yellow-600 hover:text-white hover:shadow-lg hover:shadow-shop_dark_green/50 
                     transform hover:scale-[1.01] mt-6"
        >
          Découvrir la Collection
        </Link>
      </div>

      {/* 3. SECTION IMAGE : Effet Visuel (Flottant) */}
      <div className="relative z-10 flex-1 flex justify-center md:justify-end md:-mb-16"> 
        <Image
          src={lmp2}
          alt="Lampe de table design"
          // Image légèrement plus grande et décalée vers le bas (mb-16 sur le conteneur)
          className="w-72 md:w-[400px] lg:w-[500px] object-contain drop-shadow-2xl 
                     transition-transform duration-700 hover:scale-105"
        />
        
        {/* Indicateur de Promo (créatif) */}
        <div className="absolute top-0 md:top-10 left-0 md:-left-10 text-center p-3 rounded-full border-4 border-shop_bronze bg-shop_dark_green/80 backdrop-blur-sm shadow-xl">
            <span className="text-xl font-extrabold text-shop_bronze">SOLDE</span>
        </div>
      </div>
    </div>
  );
};

export default HomeBanner;

// NOTE : Pour utiliser les couleurs CSS comme --color-shop-bronze, vous devez vous assurer 
// qu'elles sont définies dans votre configuration Tailwind (tailwind.config.js).