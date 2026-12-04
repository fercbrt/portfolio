/** An image stored in public/images/<section>/<id>/ */
export interface ImageAsset {
  src: string;
  /** What the image shows, or '' if it is purely decorative. */
  alt: string;
  /** Intrinsic size of the file in pixels: reserves space and avoids layout shift. */
  width: number;
  height: number;
  /** Visible text under the image, for everyone. */
  caption?: string;
}

/**
 * One piece of a section. Blocks render in array order, so paragraphs and images
 * can be interleaved freely. `type` tells TypeScript which shape the block has.
 */
export type ContentBlock =
  | { type: 'paragraph'; text: string }
  /** One image takes the full width; two or more go into a two-column grid. */
  | { type: 'images'; images: ImageAsset[] };

/** A titled part of a detail page. */
export interface ContentSection {
  heading: string;
  blocks: ContentBlock[];
}
