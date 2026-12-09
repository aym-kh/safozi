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
