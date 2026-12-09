export type Locale = "en" | "fr";

export interface HeroStep {
	id: string;
	label: string;
	text: string;
	imageFile: string;
	imageAlt: string;
	imageSrc: string | null;
	orderLabel: string;
	orderHref: string;
	moreHref: string;
}

export interface TrustLogo {
	name: string;
	/** Path under /public, e.g. "/logos/afrinic.svg". `null` renders a text placeholder. */
	src: string | null;
	href?: string;
}

export interface FeaturePoint {
	title: string;
	/** Optional supporting sentence; omit for a short checklist item. */
	text?: string;
}

export interface FeatureCta {
	label: string;
	href: string;
	/** Filled brand button instead of the default outline. */
	primary?: boolean;
}

export interface Feature {
	id: string;
	label: string;
	title: string;
	description: string;
	points: FeaturePoint[];
	ctas: FeatureCta[];
	imageAlt: string;
	/** File path under /public, shown in the placeholder, e.g. "features/platform.webp". */
	imageFile: string;
	/** Public URL once the image exists; `null` renders the 1:1 placeholder. */
	imageSrc: string | null;
}

/* -------------------------------------------------------------------------- */
/* Blog / Contentful                                                          */
/* -------------------------------------------------------------------------- */

export type BlogCategory = "cloud" | "kubernetes" | "draas" | "security" | "company";

export interface BlogImage {
	url: string;
	alt: string;
	width?: number;
	height?: number;
}

/**
 * App-side shape of a blog post, produced by `src/lib/contentful.ts`.
 *
 * Contentful content model: content type id `blogPost` (name "Blog Post")
 * | App field    | Contentful field id | Type                      | Localized | Notes
 * | title        | title               | Short text                | yes       | required
 * | slug         | slug                | Short text                | yes       | required, unique, pattern ^[a-z0-9]+(?:-[a-z0-9]+)*$
 * | excerpt      | excerpt             | Long text                 | yes       | required, max 200 chars
 * | body         | body                | Rich text                 | yes       | required; allow headings, lists, quotes, links, embedded assets
 * | publishedAt  | publishedAt         | Date & time               | no        | required
 * | category     | category            | Short text (dropdown)     | no        | required; one of cloud | kubernetes | draas | security | company
 * | featured     | featured            | Boolean                   | no        | optional; at most one should be true
 * | image        | featuredImage       | Media (one asset)         | no        | optional; image only. Asset title/description is used as alt text
 */
export interface BlogPost {
	id: string;
	locale: Locale;
	title: string;
	slug: string;
	excerpt: string;
	body: import("@contentful/rich-text-types").Document;
	/** ISO 8601 date-time. */
	publishedAt: string;
	category: BlogCategory;
	featured: boolean;
	image: BlogImage | null;
}
