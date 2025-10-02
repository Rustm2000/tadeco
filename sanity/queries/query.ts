import { defineQuery } from "next-sanity";

// ./sanity/queries/query.ts
export const BRANDS_QUERY = `*[_type == "brand"] | order(title asc){
  _id,
  title,
  "slug": slug.current,
  image
}`;

 export const LATEST_BLOG_QUERY=defineQuery(
`*[_type == "blog" && isLatest==true]| order(title asc){
...,
blogcategories[]->{
title
}
} `
 );
export const DEAl_PRODUCTS =defineQuery(
`*[_type == "product" && status=='hot']| order(title asc){
...,"categories": categories[]->title
} `

);
 export const PRODUCT_BY_SLUG_QUERY = defineQuery(
  `*[_type == "product" && slug.current == $slug] | order(name asc) [0]`
); 
const BRAND_QUERY = defineQuery(`*[_type == "product" && slug.current == $slug]{
  "brandName": brand->title
  }`);
