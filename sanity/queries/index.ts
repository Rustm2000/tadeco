import { number } from "motion/react";
import { sanityFetch } from "../lib/live";
import { BRANDS_QUERY, DEAl_PRODUCTS, LATEST_BLOG_QUERY, PRODUCT_BY_SLUG_QUERY } from "./query";

// index.ts
// index.ts (ou api.ts, data.ts, etc.)

// Assurez-vous que votre fonction pour exécuter les requêtes Sanity est importée ou définie ici.
// Exemple : import { sanityFetch } from './client'; 

const getCategories = async (quantity?: number) => {
    try {
        // La requête de base récupère les catégories principales et leurs enfants.
        const baseQuery = `
            *[_type == 'category' && !defined(parent)] | order(title asc) {
                _id,
                title,
                slug,
                description,
                range,
                featured,
                "image": image.asset->url,
                
                "productCount": count(*[_type == "product" && references(^._id)]),
                
                "children": *[_type == "category" && parent._ref == ^._id] | order(title asc) {
                    _id,
                    title,
                    slug,
                    description,
                    "image": image.asset->url, 
                    "productCount": count(*[_type == "product" && references(^._id)])
                }
            }
        `;

        // Applique la limitation de quantité si le paramètre est fourni.
        const query = quantity
            ? `${baseQuery} [0...$quantity]`
            : baseQuery;

        // Exécute la requête Sanity
        const { data } = await sanityFetch({
            query,
            params: quantity ? { quantity } : {},
        });

        return data; 
        
    } catch (error) {
        console.error("Error fetching categories:", error);
        return [];
    }
};

// ... (Les autres fonctions comme getAllBrands, getLatestBlogs, etc.)

// Assurez-vous d'exporter getCategories si nécessaire
// export { getCategories };


const getAllBrands = async () => {
  try {
    const { data } = await sanityFetch({ query:BRANDS_QUERY  });
    return data ?? [];
  } catch (error) {
    console.error("ERROR fetching all brands:", error);
    return [];
  }
};

const getLatestBlogs = async () => {
  try {
    const { data } = await sanityFetch({ query:LATEST_BLOG_QUERY  });
    return data ?? [];
  } catch (error) {
    console.error("ERROR fetching all blogs:", error);
    return [];
  }
};

const getDealProducts = async () => {
  try {
    const { data } = await sanityFetch({ query:DEAl_PRODUCTS  });
    return data ?? [];
  } catch (error) {
    console.error("ERROR fetching all dealProducts:", error);
    return [];
  }
};


const getProductBySlug = async (slug: string) => {
  try {
    const product = await sanityFetch({
      query: PRODUCT_BY_SLUG_QUERY,
      params: {
        slug,
      },
    });
    return product?.data || null;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return null;
  }
};
const getBrand = async (slug: string) => {
  try {
    const product = await sanityFetch({
      query: BRANDS_QUERY,
      params: {
        slug,
      },
    });
    return product?.data || null;
  } catch (error) {
    console.error("Error fetching product by ID:", error);
    return null;
  }
};


export{getCategories,getAllBrands,getLatestBlogs,getDealProducts,getProductBySlug,getBrand};