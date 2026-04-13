import { Block } from "payload";

export const Hero: Block = {
  slug: "hero",

  labels: {
    singular: "Hero",
    plural: "Heros",
  },

  fields: [

    // 🧠 CONTENIDO
    {
      type: "group",
      name: "content",
      label: "Contenido",
      fields: [
        {
          name: "title",
          type: "text",
          required: true,
          label: "Título principal",
        },
        {
          name: "subtitle",
          type: "textarea",
          label: "Descripción",
        },
      ],
    },

    // 🎨 DISEÑO
    {
      type: "group",
      name: "design",
      label: "Diseño",
      fields: [
        {
          name: "backgroundType",
          type: "select",
          defaultValue: "gradient",
          label: "Tipo de fondo",
          options: [
            { label: "Gradiente", value: "gradient" },
            { label: "Color", value: "color" },
            { label: "Imagen", value: "image" },
          ],
        },

        {
          name: "backgroundColor",
          type: "text",
          label: "Color de fondo",
          admin: {
            condition: (_, siblingData) =>
              siblingData.backgroundType === "color",
          },
        },

        {
          name: "backgroundImage",
          type: "upload",
          relationTo: "media",
          label: "Imagen de fondo",
          admin: {
            condition: (_, siblingData) =>
              siblingData.backgroundType === "image",
          },
        },

        {
          name: "overlay",
          type: "checkbox",
          label: "Oscurecer fondo",
          defaultValue: true,
        },
      ],
    },

    // 📐 LAYOUT
    {
      type: "group",
      name: "layout",
      label: "Layout",
      fields: [
        {
          name: "align",
          type: "select",
          label: "Alineación",
          defaultValue: "center",
          options: [
            { label: "Centro", value: "center" },
            { label: "Izquierda", value: "left" },
          ],
        },
        {
          name: "height",
          type: "select",
          label: "Altura",
          defaultValue: "md",
          options: [
            { label: "Mediano", value: "md" },
            { label: "Pantalla completa", value: "full" },
          ],
        },
      ],
    },

    // 🔘 BOTÓN
    {
      type: "group",
      name: "cta",
      label: "Botón (Call to Action)",
      fields: [
        {
          name: "label",
          type: "text",
          label: "Texto del botón",
        },
        {
          name: "url",
          type: "text",
          label: "Enlace",
        },
      ],
    },
  ],
};