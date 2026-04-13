import { Block } from "payload";

export const TextBlock: Block = {
  slug: "text",
  labels: {
    singular: "Texto",
    plural: "Textos",
  },
  fields: [
    {
      name: "title",
      type: "text",
    },
    {
      name: "content",
      type: "richText",
      required: true,
    },
    {
      name: "align",
      type: "select",
      defaultValue: "center",
      options: [
        { label: "Centro", value: "center" },
        { label: "Izquierda", value: "left" },
      ],
    },
    {
      name: "width",
      type: "select",
      defaultValue: "md",
      options: [
        { label: "Medio", value: "md" },
        { label: "Ancho", value: "lg" },
      ],
    },
    {
      name: "background",
      type: "select",
      defaultValue: "white",
      options: [
        { label: "Blanco", value: "white" },
        { label: "Gris", value: "gray" },
        { label: "Oscuro", value: "dark" },
      ],
    },
    {
      name: "columns",
      type: "select",
      defaultValue: "1",
      options: [
        { label: "1 columna", value: "1" },
        { label: "2 columnas", value: "2" },
      ],
    },
  ],
};