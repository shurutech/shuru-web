export type InterfaceInsightFeedCategory = "Blog" | "Case Study" | "Event" | "Video";

export interface InterfaceInsightFeedAuthor {
  name: string;
  title: string | null;
  avatarUrl: string | null;
}

export interface InterfaceInsightFeedTextNode {
  type: "text";
  text: string;
  bold?: boolean;
  italic?: boolean;
}

export interface InterfaceInsightFeedLinkNode {
  type: "link";
  url: string;
  children: InterfaceInsightFeedTextNode[];
}

export type InterfaceInsightFeedInlineNode =
  | InterfaceInsightFeedTextNode
  | InterfaceInsightFeedLinkNode;

export interface InterfaceInsightFeedImageFormat {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  path: string | null;
  size: number;
  width: number;
  height: number;
  sizeInBytes: number;
}

export interface InterfaceInsightFeedImage {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  size: number;
  width: number;
  height: number;
  caption: string | null;
  formats?: {
    large?: InterfaceInsightFeedImageFormat;
    small?: InterfaceInsightFeedImageFormat;
    medium?: InterfaceInsightFeedImageFormat;
    thumbnail?: InterfaceInsightFeedImageFormat;
  };
  provider: string;
  createdAt: string;
  updatedAt: string;
  previewUrl: string | null;
  alternativeText: string | null;
  provider_metadata: unknown;
}

export interface InterfaceInsightFeedParagraphBlock {
  type: "paragraph";
  children: InterfaceInsightFeedInlineNode[];
}

export interface InterfaceInsightFeedHeadingBlock {
  type: "heading";
  level: number;
  children: InterfaceInsightFeedInlineNode[];
}

export interface InterfaceInsightFeedListItem {
  type: "list-item";
  children: InterfaceInsightFeedInlineNode[];
}

export interface InterfaceInsightFeedListBlock {
  type: "list";
  format: "ordered" | "unordered";
  children: InterfaceInsightFeedListItem[];
}

export interface InterfaceInsightFeedQuoteBlock {
  type: "quote";
  children: InterfaceInsightFeedInlineNode[];
}

export interface InterfaceInsightFeedImageBlock {
  type: "image";
  image: InterfaceInsightFeedImage;
  children: InterfaceInsightFeedInlineNode[];
}

export type InterfaceInsightFeedContentBlock =
  | InterfaceInsightFeedParagraphBlock
  | InterfaceInsightFeedHeadingBlock
  | InterfaceInsightFeedListBlock
  | InterfaceInsightFeedQuoteBlock
  | InterfaceInsightFeedImageBlock;

export interface InterfaceInsightFeed {
  id: number;
  title: string;
  category: InterfaceInsightFeedCategory;
  thumbnail: string;
  href: string;
  slug: string;
  redirect_url: string | null;
  author: string;
  authorAvatarUrl: string | null;
  authorTitle: string | null;
  authors: InterfaceInsightFeedAuthor[];
  date: string;
  formattedDate: string;
  insightPublishDate: string | null;
  formattedInsightPublishDate: string | null;
  content: InterfaceInsightFeedContentBlock[];
  eventStart: string | null;
  eventEnd: string | null;
  priority: number | null;
  isReady: boolean;
  clientName: string | null;
  clientDescription: string | null;
  tags?: string[];
}
