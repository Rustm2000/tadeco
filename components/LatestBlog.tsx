import React from "react";
import { Title } from "./text";
import { getLatestBlogs } from "@/sanity/queries";
import { urlFor } from "@/sanity/lib/image";
import Image from "next/image";
import Link from "next/link";

const LatestBlog = async () => {
  const blogs = await getLatestBlogs();

  return (
    <div className="mb-10 lg:mb-20">
      {/* Section Title */}
      <Title className="text-2xl text-shop_dark_green mb-6">
        Derniers Articles
      </Title>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogs?.map((blog: any) => (
          <div
            key={blog?._id}
            className="bg-white rounded-lg shadow-md hover:shadow-xl transition-all overflow-hidden border border-shop_bronze/30 group"
          >
            {/* Image */}
            {blog?.mainImage && (
              <Link href={`/blog/${blog?.slug?.current}`}>
                <Image
                  src={urlFor(blog.mainImage).url()}
                  alt={blog?.title || "Blog Image"}
                  width={400}
                  height={250}
                  className="w-full h-56 object-cover group-hover:scale-105 transition-transform"
                />
              </Link>
            )}

            {/* Content */}
            <div className="p-5">
              <h3 className="text-lg font-semibold text-shop_dark_green group-hover:text-shop_bronze transition-colors">
                {blog?.title}
              </h3>
              <p className="text-sm text-gray-600 mt-2 line-clamp-3">
                {blog?.excerpt || "Découvrez notre dernier article."}
              </p>

              {/* Button */}
              <Link
                href={`/blog/${blog?.slug?.current}`}
                className="inline-block mt-4 text-sm font-semibold text-shop_bronze hover:text-shop_dark_green transition-colors"
              >
                Lire plus →
              </Link>
            </div>

          </div>
        ))}
        <div>
          <div>
            <div>
              
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LatestBlog;
