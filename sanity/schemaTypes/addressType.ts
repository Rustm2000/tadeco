import { HomeIcon } from "@sanity/icons";
import { defineField, defineType } from "sanity";

export const addressType = defineType({
  name: "address",
  title: "Addresses",
  type: "document",
  icon: HomeIcon,

  fields: [
    defineField({
      name: "name",
      title: "Address Name",
      type: "string",
      description: "Donnez-nous votre adresse exacte svp",
      validation: (Rule) => Rule.required().max(50),
    }),

    defineField({
      name: "email",
      title: "User Email",
      type: "string",
      validation: (Rule) =>
        Rule.regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, {
          name: "email",
          invert: false,
        }).error("Veuillez entrer un email valide"),
    }),

    defineField({
      name: "description",
      title: "Description",
      type: "text",
    }),

    defineField({
      name: "address",
      title: "Street Address",
      type: "string", // ✅ corrigé (avant c’était "address")
      description: "L'adresse doit contenir le numéro de rue et d'appartement",
      validation: (Rule) => Rule.required().min(5).max(100),
    }),

    defineField({
      name: "city",
      title: "City",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),

    defineField({
      name: "state",
      title: "State",
      type: "string",
      description: "Code d’État à deux lettres (ex: NY, CA)",
      validation: (Rule) =>
        Rule.required()
          .regex(/^[A-Z]{2}$/, {
            name: "state",
            invert: false,
          })
          .error("Le code d’état doit être exactement 2 lettres majuscules"),
    }),

    defineField({
      name: "zip",
      title: "ZIP Code",
      type: "string",
      description: "Format: 12345 ou 12345-6789",
      validation: (Rule) =>
        Rule.required()
          .regex(/^\d{5}(-\d{4})?$/, {
            name: "ZIP Code",
            invert: false,
          })
          .error("Veuillez entrer un ZIP code valide"),
    }),

    defineField({
      name: "default",
      title: "Default Address",
      type: "boolean",
      description: "Confirmez-vous cette adresse par défaut ?",
      initialValue: false,
    }),

    defineField({
      name: "createdAt",
      title: "Created At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],

  preview: {
    select: {
      title: "name",
      subtitle: "address",
      city: "city",
      state: "state",
      isDefault: "default",
    },
    prepare({ title, subtitle, city, state, isDefault }) {
      return {
        title: `${title} ${isDefault ? "(Default)" : ""}`,
        subtitle: `${subtitle}, ${city} ${state}`,
      };
    },
  },
});
