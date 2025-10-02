"use client";
import { useRouter } from "next/navigation";
import React, { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion"; 
import { Button } from "./ui/button"; 
// Assurez-vous que ce chemin est correct pour votre client Sanity
import { client } from "@/sanity/lib/client"; 

// =================================================================
// 1. DÉFINITIONS DES TYPES
// =================================================================

interface HierarchicalCategory {
    _id: string;
    title: string;
    slug: {
        current: string;
    };
    children?: HierarchicalCategory[];
}

interface Product {
    _id: string;
    title: string;
    slug: string;
    imageUrl?: string; // L'URL de l'image (string)
    price?: number; 
}

interface Props {
    categories: HierarchicalCategory[];
    slug: string;
}

// =================================================================
// 2. ANIMATIONS & LOADER
// =================================================================

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.08,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

const Loader = () => (
    <div className="flex justify-center items-center h-full min-h-60 w-full">
        <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="w-16 h-16 border-4 border-t-4 border-gray-200 rounded-full"
            style={{ borderTopColor: '#cc9966' }}
        />
        <p className="ml-4 text-[#004d40] font-semibold text-lg">Chargement des pépites Tadeco...</p>
    </div>
);


// =================================================================
// 3. COMPOSANT PRINCIPAL
// =================================================================

const CategoryProducts = ({ categories, slug }: Props) => {
    const [currentSlug, setCurrentSlug] = useState(slug);
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    // LOGIQUE DE FETCHING DES PRODUITS
    const fetchProducts = useCallback(async (categorySlug: string) => {
        if (!categorySlug) return;
        setLoading(true);
        try {
            const query = `
                *[_type == 'product' && references(*[_type == "category" && slug.current == $categorySlug]._id)] 
                | order(title asc) {
                    _id,
                    title,
                    "slug": slug.current,
                    
                    // 🌟 CORRECTION DÉFINITIVE DU GROQ 🌟
                    // Utilise le champ 'images', prend la première image du tableau ([0]), puis son URL.
                    "imageUrl": images[0].asset->url, 
                    
                    price,
                }`;
            
            const data = await client.fetch<Product[]>(query, { categorySlug }); 
            setProducts(data);
        } catch (error) {
            console.error("Error fetching products:", error);
            setProducts([]);
        } finally {
            setLoading(false);
        }
    }, []);

    // GESTION DU CHANGEMENT DE CATÉGORIE
    const handleCategoryChange = (newSlug: string) => {
        setCurrentSlug(newSlug);
        router.push(`/category/${newSlug}`, { scroll: false });
        fetchProducts(newSlug);
    };

    // CHARGEMENT INITIAL
    useEffect(() => {
        fetchProducts(currentSlug);
    }, [currentSlug, fetchProducts]); 

    // RENDU DES BOUTONS DE CATÉGORIES (SIDEBAR)
    const renderCategoryButtons = (items: HierarchicalCategory[], isChild = false) => (
        items.map((item) => {
            const itemSlug = item?.slug?.current as string;
            const isActive = itemSlug === currentSlug;
            const hasChildren = item.children && item.children.length > 0;
            
            const baseClass = isChild 
                ? 'ml-6 text-sm font-normal h-auto' 
                : 'font-semibold text-lg border-b border-[#004d40]/20 h-auto';

            return (
                <React.Fragment key={item?._id}>
                    <Button
                        onClick={() => handleCategoryChange(itemSlug)}
                        asChild
                        className={`
                            w-full justify-start text-left px-3 py-3 rounded-lg transition-all duration-300
                            ${baseClass}
                            
                            ${isActive 
                                ? 'bg-[#004d40] text-[#cc9966] shadow-md scale-[1.01]' 
                                : 'bg-transparent text-[#004d40] hover:bg-[#cc9966]/10'
                            }
                        `}
                    >
                        <motion.span whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            {item?.title}
                        </motion.span>
                    </Button>

                    {/* Affichage des SOUS-CATÉGORIES */}
                    {hasChildren && (
                        <motion.div 
                            initial={isActive ? { height: 0, opacity: 0 } : false}
                            animate={isActive ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className={`ml-2 pl-2 border-l-2 border-[#cc9966] flex flex-col w-full overflow-hidden ${isActive ? '' : 'h-0'}`}
                        > 
                            {renderCategoryButtons(item.children, true)}
                        </motion.div>
                    )}
                </React.Fragment>
            );
        })
    );

    // RENDU PRINCIPAL DU COMPOSANT
    return (
        <div className="py-10 flex flex-col lg:flex-row items-start gap-12 max-w-7xl mx-auto px-4">
            
            {/* Colonne 1: Sidebar des Catégories (25%) */}
            <motion.div 
                initial={{ opacity: 0, x: -50 }} 
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="w-full lg:w-1/4 sticky top-20 bg-white p-6 rounded-3xl shadow-2xl border-t-4 border-[#cc9966] z-10"
            >
                <h3 className="text-2xl font-extrabold mb-4 border-b-2 pb-3 border-[#004d40]/10 text-[#004d40]">
                    Collections Tadeco
                </h3>
                <div className="flex flex-col gap-1">
                    {renderCategoryButtons(categories)}
                </div>
            </motion.div>
            
            {/* Colonne 2: Affichage des Produits (75%) */}
            <div className="w-full lg:w-3/4">
                <motion.h1 
                    initial={{ opacity: 0, y: -20 }} 
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl font-extrabold mb-8 text-[#004d40]"
                >
                    Explorer la Collection : <span className="text-[#cc9966] capitalize">{currentSlug.replace(/-/g, ' ')}</span>
                </motion.h1>
                
                {loading ? (
                    <Loader />
                ) : (
                    <motion.div 
                        key={currentSlug} 
                        initial="hidden" 
                        animate="visible" 
                        variants={containerVariants}
                    >
                        {products.length > 0 ? (
                            <motion.div 
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                            >
                                {products.map((product) => (
                                    <motion.div 
                                        key={product._id} 
                                        variants={itemVariants}
                                        whileHover={{ scale: 1.05, boxShadow: '0 20px 25px -5px rgba(0, 77, 64, 0.1), 0 10px 10px -5px rgba(0, 77, 64, 0.04)' }}
                                        className="bg-white rounded-xl shadow-xl p-5 transition-transform border border-[#cc9966]/20 overflow-hidden cursor-pointer"
                                    >
                                        <div className="h-60 mb-4 bg-gray-100 rounded-lg overflow-hidden relative">
                                            {/* Affichage conditionnel de l'image */}
                                            {product.imageUrl ? (
                                                <div 
                                                    className="w-full h-full bg-cover bg-center transition-all duration-500 hover:scale-110" 
                                                    style={{ backgroundImage: `url(${product.imageUrl})`}}
                                                />
                                            ) : (
                                                <div className="w-full h-60 flex items-center justify-center text-gray-400 text-sm">
                                                    Image non trouvée
                                                </div>
                                            )}
                                        </div>
                                        <h4 className="text-xl font-bold text-[#004d40]">{product.title}</h4>
                                        <p className="text-[#cc9966] font-extrabold mt-1 text-lg">
                                            {product.price ? `${product.price.toLocaleString('fr-TN')} DT` : 'Prix sur demande'}
                                        </p>
                                    </motion.div>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div 
                                initial={{ scale: 0.9, opacity: 0 }} 
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.4 }}
                                className="text-center py-12 bg-[#004d40]/5 border border-[#004d40]/10 rounded-2xl"
                            >
                                <p className="text-2xl text-[#004d40] font-bold">
                                    Désolé, cette collection est en cours de création. 🛠️
                                </p>
                                <p className="text-gray-600 mt-2">Revenez bientôt pour découvrir nos nouveautés !</p>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </div>
        </div>
    );
}

export default CategoryProducts;