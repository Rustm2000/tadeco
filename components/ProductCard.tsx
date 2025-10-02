import { Product } from "@/sanity.types";
import { urlFor } from "@/sanity/lib/image";
import { Flame, StarIcon, ShoppingBag } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AddToWhishlistButton from "./AddToWhishlistbutton";
import PriceView from "./PriceView";
import AddtoCartButton from "./AddtoCartButton"; // Assurez-vous que ce composant accepte 'children'

const ProductCard = ({ product }: { product: Product }) => {
    // 1. Logique et Données
    // Récupère l'URL de la première image (images[0])
    const imageUrl = product?.images?.[0] ? urlFor(product.images[0]).url() : null;
    const isOutOfStock = product?.stock === 0;

    return (
        // 🌟 STYLE GLOBAL PREMIUM 🌟
        // Bordure nette, ombre élégante, transition fluide.
        <div className="group text-gray-900 border border-shop_bronze/30 rounded-xl bg-white shadow-xl 
                        hover:shadow-shop_dark_green/20 hover:shadow-2xl transition-all duration-300 ease-in-out 
                        overflow-hidden relative flex flex-col h-full">
            
            {/* 2. SECTION IMAGE ET BADGES */}
            <div className="relative overflow-hidden bg-gray-50/50 p-4">
                <Link href={`/product/${product.slug?.current}`} className="block">
                    {imageUrl && (
                        <Image
                            src={imageUrl}
                            alt={product.title || "Product Image"}
                            loading="lazy"
                            width={700}
                            height={700}
                            // Transition d'échelle subtile pour un effet premium
                            className={`w-full h-72 object-contain transition-transform duration-500 
                                ${!isOutOfStock ? "group-hover:scale-[1.03]" : "opacity-40 grayscale"}`}
                        />
                    )}
                    {/* Badge Rupture de Stock */}
                    {isOutOfStock && (
                        <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                             <p className="text-white text-lg font-bold tracking-wider bg-red-700 px-4 py-2 rounded-full">
                                INDISPONIBLE
                             </p>
                        </div>
                    )}
                </Link>

                {/* Wishlist */}
                <div className="absolute top-4 right-4 z-20 opacity-80 group-hover:opacity-100 transition-opacity">
                    <AddToWhishlistButton product={product} />
                </div>

                {/* Status Badges */}
                <div className="absolute bottom-4 left-4 z-10 flex flex-col gap-1">
                    {product?.status === "sale" && (
                        <p className="text-xs px-2.5 py-1 rounded-full bg-red-600 text-white font-bold shadow-lg">
                            -{product?.discount}% OFF
                        </p>
                    )}
                    {product?.status === "new" && (
                        <p className="text-xs px-2.5 py-1 rounded-full bg-shop_dark_green text-white font-semibold shadow-lg">
                            NOUVEAU
                        </p>
                    )}
                    {product?.status === "hot" && (
                        <Link
                            href={"/deal"}
                            className="p-1 rounded-full bg-shop_orange/10 border border-shop_orange shadow-lg flex items-center justify-center"
                        >
                            <Flame size={18} fill="#fb6c08" className="text-shop_orange" />
                        </Link>
                    )}
                </div>
            </div>

            {/* 3. DÉTAILS DU PRODUIT */}
            <div className="p-5 flex flex-col gap-2 flex-grow">
                
                {/* Catégories / Brand */}
                <p className="uppercase line-clamp-1 text-xs text-shop_bronze font-bold tracking-wider">
                    {product?.brand?.title|| (product?.categories as string[])?.[0]}
                </p>

                {/* Title */}
                <Link href={`/product/${product.slug?.current}`} className="flex-grow">
                    <h3 className="text-lg font-bold line-clamp-2 text-gray-800 hover:text-shop_dark_green transition-colors leading-snug">
                        {product?.title}
                    </h3>
                </Link>

                {/* Rating & Stock */}
                <div className="flex justify-between items-center text-sm mt-1">
                    <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, index) => (
                            <StarIcon 
                                size={14} 
                                key={index} 
                                className={index < 4 ? "text-yellow-500" : "text-gray-300"} 
                                fill={index < 4 ? "#facc15" : "none"} 
                            />
                        ))}
                    </div>
                    {/* Stock View */}
                    <p className={`text-xs font-semibold ${isOutOfStock ? "text-red-500" : "text-shop_dark_green"}`}>
                        {isOutOfStock ? "Rupture de stock" : `Stock: ${product?.stock}`}
                    </p>
                </div>
                
                {/* Price */}
                <PriceView
                    price={product?.price}
                    discount={product?.discount}
                    className="text-xl font-extrabold text-shop_dark_green mt-2"
                />

                {/* 4. BOUTON ADD TO CART (CORRIGÉ POUR ACCEPTER CHILDREN) */}
                <div className="mt-3">
                    <AddtoCartButton 
                        product={product} 
                        className={`w-full rounded-full text-white font-bold py-3 text-sm flex items-center justify-center gap-2
                                    transition-colors duration-300 
                                    ${isOutOfStock 
                                        ? "bg-gray-400 cursor-not-allowed" 
                                        : "bg-shop_bronze hover:bg-shop_dark_green"
                                    }`}
                        disabled={isOutOfStock}
                    >
                        {/* 👈 C'est le contenu (children) qui causait l'erreur TS */}
                        <ShoppingBag size={18} />
                        {isOutOfStock ? "INDISPONIBLE" : "AJOUTER AU PANIER"} 
                    </AddtoCartButton>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;