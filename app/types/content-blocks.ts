// Paragraph block
export type ParagraphBlock = {
  type: "paragraph";
  children: { text: string }[];
};

// Heading block
export type HeadingBlock = {
  type: "heading";
  level: 2 | 3;
  children: { text: string; bold?: boolean }[];
};

// Image block
export type ImageBlock = {
  type: "image";
  image: {
    url: string;
    alternativeText?: string;
    width?: number;
    height?: number;
    formats?: {
      thumbnail?: { url: string };
      small?: { url: string };
      medium?: { url: string };
      large?: { url: string };
    };
  };
};

// List block
export type ListBlock = {
  type: "list";
  format: "ordered" | "unordered";
  children: {
    type: "list-item";
    children: { text: string }[];
  }[];
};

// Code block
export type CodeBlock = {
  type: "code";
  language?: string;
  children: { text: string }[];
};

// Combine all blocks into one union type
export type StrapiContentBlock =
  | ParagraphBlock
  | HeadingBlock
  | ImageBlock
  | ListBlock
  | CodeBlock;

export type BlogContent = StrapiContentBlock[];
