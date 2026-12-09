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
