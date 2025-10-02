// categoryType.ts
import { TagIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const categoryType = defineType({
  name: "category",
  title: "Category",
  type: "document",
  icon: TagIcon,
  fields: [
    defineField({
      name: "title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
defineField({
      name: "parent",
      title: "Parent Category",
      type: "reference",
      to: [{ type: "category" }], // Référence à lui-même
      // Facultatif: ne pas permettre à une catégorie d'être sa propre mère
      options: {
        filter: ({ document }) => ({
          filter: "_id != $documentId",
          params: { documentId: document._id },
        }),
      },
      description: "Laissez vide pour une catégorie principale.",
    }),



    defineField({
      name: "description",
      type: "text",
    }),
    defineField({
      name: "range",
      type: "number",
      description: "Starting from",
    }),
    defineField({
      name: "featured",
      title: "Featured",
      type: "boolean",
      initialValue: false,
    }),
    defineField({
      name: "image",
      title: "Category Image",
      type: "image",
      options: { hotspot: true },
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "description",
      media: "image",
    },
    prepare({ title, subtitle, media }) {
      return {
        title,
        subtitle: subtitle ? subtitle : "Pas de description",
        media,
      };
    },
  },
});
