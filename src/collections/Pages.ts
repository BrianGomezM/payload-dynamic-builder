import { CollectionConfig } from "payload";

import { Hero } from "../blocks/Hero";
import { TextBlock } from "../blocks/Text";
import { ButtonBlock } from "../blocks/Button";

export const Pages: CollectionConfig = {
  slug: "pages",

  admin: {
    useAsTitle: "title",
  },

  access: {
    read: () => true,
  },

  versions: {
    drafts: true,
  },

  fields: [
    {
      name: "title",
      type: "text",
      required: true,
    },

    {
      name: "slug",
      type: "text",
      required: true,
      unique: true,
    },
    {
      name: "layout",
      type: "blocks",
      blocks: [Hero, TextBlock, ButtonBlock],
    },
    {
      name: "seo",
      type: "group",
      label: "SEO",
      fields: [
        {
          name: "metaTitle",
          type: "text",
        },
        {
          name: "metaDescription",
          type: "textarea",
        },
      ],
    },
    {
      name: "published",
      type: "checkbox",
      defaultValue: true,
      label: "Publicado",
    },
  ],
};