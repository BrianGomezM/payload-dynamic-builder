import { Block } from "payload";

export const ButtonBlock: Block = {
  slug: "button",
  labels: {
    singular: "Botón",
    plural: "Botones",
  },
  fields: [
    {
      name: "label",
      type: "text",
      required: true,
    },
    {
      name: "url",
      type: "text",
      required: true,
    },
    {
      name: "variant",
      type: "select",
      defaultValue: "primary",
      options: [
        {
          label: "Primario",
          value: "primary",
        },
        {
          label: "Secundario",
          value: "secondary",
        },
        {
          label: "Outline",
          value: "outline",
        },
      ],
    },
    {
      name: "size",
      type: "select",
      defaultValue: "md",
      options: [
        {
          label: "Pequeño",
          value: "sm",
        },
        {
          label: "Mediano",
          value: "md",
        },
        {
          label: "Grande",
          value: "lg",
        },
      ],
    },
    {
      name: "newTab",
      type: "checkbox",
      label: "Abrir en nueva pestaña",
      defaultValue: false,
    },
  ],
};