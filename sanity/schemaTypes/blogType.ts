import { defineType, defineField, defineArrayMember } from "sanity";
import { DocumentTextIcon } from "@sanity/icons";

export const blogType = defineType({
  name: "blog",
  title: "Blog",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      title: "Titre du blog",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
      },
      title: "Slug",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "author",
      type: "reference",
      to: { type: "author" },
      title: "Auteur",
    }),
    defineField({
      name: "mainImage",
      type: "image",
      title: "Image principale",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "blogcategories",
      type: "array",
      of: [
        defineArrayMember({
          type: "reference",
          to: { type: "blogcategory" },
        }),
      ],
      title: "Catégories",
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      title: "Date de publication",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "isLatest",
      title: "Dernier Blog",
      type: "boolean",
      description: "Activer/désactiver la dernière version",
      initialValue: true,
    }),
    defineField({
      name: "body",
      type: "blockContent",
      title: "Contenu",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "author",
      media: "mainImage",
    },
  },
});
