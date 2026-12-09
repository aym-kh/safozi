import type { HeroStep, Locale, TrustLogo } from "./types";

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

export const getFooterCopy = (locale: Locale) => {
	const t = (en: string, fr: string) => (locale === "fr" ? fr : en);

	return {
		nav: t("Footer", "Pied de page"),
		home: t("SAFOZi home", "Accueil SAFOZi"),
		socialLabel: t("Social links", "Réseaux sociaux"),
		about: {
			title: t("About", "À propos"),
			links: [
				{ label: t("Company", "Entreprise"), href: "https://safozi.com" },
				{ label: t("The SAFOZi team", "L’équipe SAFOZi"), href: "https://safozi.com" },
				{ label: t("Partners", "Partenaires"), href: "https://safozi.com" },
				{ label: "Blog", href: "blog" },
				{ label: t("Reseller program", "Programme revendeurs"), href: "https://safozi.com" },
			],
		},
		resources: {
			title: t("Resources", "Ressources"),
			links: [
				{ label: "FAQ", href: "https://safozi.com" },
				{ label: t("Payment methods", "Moyens de paiement"), href: "https://safozi.com" },
				{ label: t("Terms of sale", "Conditions de vente"), href: "https://safozi.com" },
				{ label: t("Privacy", "Confidentialité"), href: "https://safozi.com" },
				{ label: t("Platform security", "Sécurité plateforme"), href: "https://safozi.com" },
			],
		},
		contact: {
			title: "Contact",
			addressLabel: t("Office", "Bureau"),
			address: t(
				"Rue Hedi Nouira, Residence Maya, Apt 6D, Ennasr II, 2037, Ariana, Tunisia",
				"Rue Hedi Nouira, Residence Maya, Apt 6D, Ennasr II, 2037, Ariana, Tunisie",
			),
			phoneLabel: t("Phone", "Téléphone"),
			phones: ["+216 70 03 66 75", "+216 36 70 07 14"],
			emailLabel: "Email",
			emails: [
				{ label: t("Technical", "Technique"), address: "Support@safozi.com" },
				{ label: t("Sales", "Commercial"), address: "Sales@safozi.com" },
			],
		},
		socials: [
			{ name: "LinkedIn", href: "https://www.linkedin.com/" },
			{ name: "Facebook", href: "https://www.facebook.com/" },
			{ name: "X", href: "https://x.com/" },
		],
		legal: t(
			"Unofficial concept · safozi.aymkh.tn",
			"Concept non officiel · safozi.aymkh.tn",
		),
	};
};

export const getTrustCopy = (locale: Locale) => {
	const t = (en: string, fr: string) => (locale === "fr" ? fr : en);

	// Partners first, then clients. Set `src` once the logo files are in /public/logos.
	const logos: TrustLogo[] = [
		{ name: "AFRINIC", src: null },
		{ name: "Virtuozzo", src: null },
		{ name: "hosted·ai", src: null },
		{ name: "INPDP", src: null },
		{ name: "VMware", src: null },
		{ name: "Airline Flight Academy", src: null },
		{ name: "Alwen Print", src: null },
		{ name: "ati", src: null },
		{ name: "BACOSPORT", src: null },
		{ name: "bee", src: null },
	];

	return {
		heading: t("Our partners and customers", "Nos partenaires et clients"),
		logoPlaceholder: t("Logo placeholder", "Logo provisoire"),
		logos,
		stat: {
			prefix: t("Trusted by", "Ils nous font confiance :"),
			value: "500+",
			suffix: t("customers (aymkh.tn included)", "clients (aymkh.tn included)"),
		},
		testimonial: {
			quote: t(
				"Safozi is my go-to for any new project I have.",
				"Safozi est mon outil de prédilection pour tous mes nouveaux projets.",
			),
			author: t("Aymen KHEDHRIYA", "Aymen KHEDHRIYA"),
			role: t("Lead Dev", "Développeur principal"),
			company: t("MAAK CORP SUARL", "MAAK CORP SUARL"),
		},
	};
};
