import type { HeroStep, Locale } from "./types";

export const getHeroCopy = (locale: Locale) =>
	locale === "fr"
		? {
			eyebrow: "SAFOZi · Concept non officiel",
			headline: "Une infrastructure cloud solide.",
			description:
				"Cloud, Kubernetes et infrastructures managées, pensées pour les équipes en Tunisie et ailleurs.",
			plans: "Découvrir les offres",
			concept: "Découvrir le concept",
			imagePlaceholder: "Emplacement image",
			tablist: "Capacités d’infrastructure",
			play: "Lancer le défilement automatique",
			pause: "Mettre en pause le défilement automatique",
			learnMore: "Savoir plus",
		}
		: {
			eyebrow: "SAFOZi · Unofficial concept",
			headline: "Rock-solid cloud infrastructure.",
			description:
				"Cloud, Kubernetes, and managed infrastructure for teams in Tunisia and beyond.",
			plans: "Explore plans",
			concept: "Explore the concept",
			imagePlaceholder: "Image slot",
			tablist: "Infrastructure capabilities",
			play: "Play automatic slideshow",
			pause: "Pause automatic slideshow",
			learnMore: "Learn more",
		};

export const getHeroSteps = (locale: Locale): HeroStep[] => {
	const t = (en: string, fr: string) => (locale === "fr" ? fr : en);

	return [
		{
			id: "cloud-k8s",
			label: "Cloud & K8s",
			text: t(
				"managed for modern workloads",
				"managé pour les charges modernes",
			),
			imageFile: "services/cloud_k8s.webp",
			imageAlt: t(
				"Cloud and Kubernetes infrastructure preview",
				"Aperçu de l’infrastructure Cloud et Kubernetes",
			),
			imageSrc: "/services/cloud_k8s.webp",
			orderLabel: t("Order Cloud", "Commander Cloud"),
			orderHref: "https://secure.safozi.com/",
			moreHref: "https://safozi.com",
		},
		{
			id: "vps-bare-metal",
			label: "VPS",
			text: t(
				"& bare metal, sized for you",
				"et serveurs dédiés, à votre échelle",
			),
			imageFile: "services/vps_bare_metal.webp",
			imageAlt: t(
				"VPS and bare metal infrastructure preview",
				"Aperçu de l’infrastructure VPS et serveurs dédiés",
			),
			imageSrc: "/services/vps_bare_metal.webp",
			orderLabel: t("Order a VPS", "Commander un VPS"),
			orderHref: "https://secure.safozi.com/",
			moreHref: "https://safozi.com",
		},
		{
			id: "draas-backup",
			label: "DRaaS",
			text: t("backup and recovery", "sauvegarde et reprise"),
			imageFile: "services/draas_and_backup.webp",
			imageAlt: t(
				"Disaster recovery and backup preview",
				"Aperçu des solutions de reprise et sauvegarde",
			),
			imageSrc: "/services/draas_and_backup.webp",
			orderLabel: t("Protect my data", "Protéger mes données"),
			orderHref: "https://secure.safozi.com/",
			moreHref: "https://safozi.com",
		},
		{
			id: "local-datacenters",
			label: "Local DC",
			text: t("with regional reach", "à portée régionale"),
			imageFile: "services/lcal_data_centers.webp",
			imageAlt: t(
				"Local datacenter infrastructure preview",
				"Aperçu de l’infrastructure des datacenters locaux",
			),
			imageSrc: "/services/lcal_data_centers.webp",
			orderLabel: t("Visit our datacenters", "Voir nos datacenters"),
			orderHref: "https://safozi.com",
			moreHref: "https://safozi.com",
		},
		{
			id: "support-247",
			label: "24/7",
			text: t(
				"expert monitoring and response",
				"suivi et intervention d’experts",
			),
			imageFile: "services/24_7_support.webp",
			imageAlt: t(
				"Infrastructure monitoring and support preview",
				"Aperçu du suivi et du support infrastructure",
			),
			imageSrc: "/services/24_7_support.webp",
			orderLabel: t("Contact support", "Contacter le support"),
			orderHref: "https://safozi.com",
			moreHref: "https://safozi.com",
		},
	];
};
