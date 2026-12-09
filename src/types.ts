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
