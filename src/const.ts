import type { BlogCategory, Feature, HeroStep, Locale, TrustLogo } from "./types";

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

export const getFeaturesCopy = (locale: Locale) => {
	const t = (en: string, fr: string) => (locale === "fr" ? fr : en);
	const site = "https://safozi.com";
	const shop = "https://secure.safozi.com/";

	const features: Feature[] = [
		{
			id: "platform",
			label: t("Platform", "Plateforme"),
			title: t(
				"Performance, security and uptime, built in",
				"Performance, sécurité et disponibilité, nativement",
			),
			description: t(
				"Everything you need to run production workloads on a fully redundant cloud platform.",
				"Tout ce qu’il faut pour exécuter vos charges de production sur une plateforme cloud totalement redondante.",
			),
			points: [
				{
					title: t("High performance", "Hautes performances"),
					text: t(
						"One of the most advanced 200 Gbit networks in the world, with Anycast support and extended DDoS protection.",
						"L’un des réseaux 200 Gbit les plus avancés au monde, avec support Anycast et protection étendue contre les attaques DDoS.",
					),
				},
				{
					title: t("99.98% availability", "Disponibilité de 99,98 %"),
					text: t(
						"Full hardware and network redundancy backs our availability guarantee.",
						"Une redondance complète du matériel et du réseau soutient notre garantie de disponibilité.",
					),
				},
				{
					title: t("Secure infrastructure", "Infrastructure sécurisée"),
					text: t(
						"Certified datacenters with advanced protection against fire and intrusion.",
						"Des datacenters certifiés, protégés contre les incendies et les intrusions.",
					),
				},
				{
					title: t("Instant activation", "Activation instantanée"),
					text: t(
						"Your order is activated automatically, whatever your online payment method.",
						"Votre commande est activée automatiquement, quel que soit votre mode de paiement en ligne.",
					),
				},
				{
					title: t("7/7 support", "Support 7j/7"),
					text: t(
						"Our in-house support team handles any technical issue, seven days a week.",
						"Notre équipe de support interne répond à toute difficulté technique, sept jours sur sept.",
					),
				},
				{
					title: t("Total automation", "Automatisation totale"),
					text: t(
						"Manage, extend and automate your products from one intuitive system.",
						"Gérez, étendez et automatisez vos produits depuis un système intuitif.",
					),
				},
			],
			ctas: [{ label: t("Explore plans", "Découvrir les offres"), href: shop, primary: true }],
			imageAlt: t("Cloud platform preview", "Aperçu de la plateforme cloud"),
			imageFile: "features/platform.webp",
			imageSrc: "/features/platform.webp",
		},
		{
			id: "redundancy",
			label: t("Redundancy", "Redondance"),
			title: t("Redundant infrastructure, maximum availability", "Une infrastructure redondante, une disponibilité maximale"),
			description: t(
				"All our datacenters are Tier 3 or 4 certified. Our main locations also offer advanced features, colocation and custom deployment options for business-critical services.",
				"Tous nos centres de données sont certifiés Tier 3 ou 4. Nos emplacements principaux offrent aussi des fonctionnalités avancées, de la colocation et des déploiements personnalisés pour les services stratégiques.",
			),
			points: [
				{ title: t("Redundant network", "Réseau redondant") },
				{ title: t("Dual power supply, systematically", "Double alimentation systématique") },
				{ title: t("200 kVA minimum per UPS", "Minimum de 200 kVA par onduleur") },
				{ title: t("Generators with 48-hour initial autonomy", "Générateurs avec autonomie initiale de 48 heures") },
				{ title: t("On-site support technicians 7/7", "Techniciens de support sur place 7j/7") },
			],
			ctas: [],
			imageAlt: t("Redundant infrastructure diagram", "Schéma de l’infrastructure redondante"),
			imageFile: "features/redundancy.webp",
			imageSrc: "/features/redundancy.webp",
		},
		{
			id: "datacenters",
			label: t("Datacenters", "Datacenters"),
			title: t("12 datacenters on a 200 Gbit global network", "12 datacenters sur un réseau global de 200 Gbit"),
			description: t(
				"Choose the location of your future cloud server across 12 datacenters, including 2 in Tunisia, each with different premium features.",
				"Choisissez l’emplacement de votre futur serveur cloud parmi 12 datacenters, dont 2 en Tunisie, avec différentes fonctionnalités premium.",
			),
			points: [
				{ title: t("12 datacenters", "12 datacenters") },
				{ title: t("2 locations in Tunisia", "2 emplacements en Tunisie") },
				{ title: t("A global 200 Gbit network", "Un réseau global de 200 Gbit") },
			],
			ctas: [{ label: t("Choose a location", "Choisir un emplacement"), href: shop }],
			imageAlt: t("World map of SAFOZi datacenters", "Carte mondiale des datacenters SAFOZi"),
			imageFile: "features/datacenters.webp",
			imageSrc: "/features/datacenters.webp",
		},
		{
			id: "marketplace",
			label: "Marketplace",
			title: t("Deploy your applications on an HA-Ready infrastructure", "Déployez vos applications sur une infrastructure HA-Ready"),
			description: t(
				"Built for developers who want to host pre-installed applications on a highly available, scalable platform.",
				"Pensé pour les développeurs qui veulent héberger des applications pré-installées sur une plateforme hautement disponible et scalable.",
			),
			points: [
				{ title: "WordPress" },
				{ title: "Magento" },
				{ title: "Joomla!" },
				{ title: "PrestaShop" },
				{ title: "Drupal" },
			],
			ctas: [{ label: t("Visit our marketplace", "Visiter notre marketplace"), href: shop }],
			imageAlt: t("Application marketplace preview", "Aperçu de la marketplace d’applications"),
			imageFile: "features/marketplace.webp",
			imageSrc: "/features/marketplace.webp",
		},
		{
			id: "draas-migration",
			label: t("DRaaS & Migration", "DRaaS et migration"),
			title: t("Keep your services running, whatever happens", "Assurez la continuité de vos services, quoi qu’il arrive"),
			description: t(
				"Server migration, replication and disaster recovery: ensure the continuity of your services with our infrastructure and cloud solutions.",
				"Migration de serveurs, réplication et Disaster Recovery : assurez la continuité de vos services avec nos solutions d’infrastructure et de cloud.",
			),
			points: [
				{ title: t("Server migration", "Migration de serveurs") },
				{ title: t("Replication", "Réplication") },
				{ title: "Disaster Recovery" },
			],
			ctas: [
				{ label: "Migration", href: site },
				{ label: "DRaaS", href: site, primary: true },
			],
			imageAlt: t("Migration and disaster recovery preview", "Aperçu de la migration et de la reprise après sinistre"),
			imageFile: "features/draas_migration.webp",
			imageSrc: "/features/draas_migration.webp",
		},
	];

	return {
		heading: t("Premium cloud platform since 2012", "Plateforme cloud premium depuis 2012"),
		description: t(
			"Host your applications on our fully redundant cloud platform with very high performance, and benefit from its security and advanced features.",
			"Hébergez vos applications sur notre plateforme cloud totalement redondante, très haute performance, et bénéficiez de sa sécurité et de ses fonctionnalités avancées.",
		),
		imagePlaceholder: t("Image slot", "Emplacement image"),
		features,
	};
};

export const getWallOfLoveCopy = (locale: Locale) => {
	const t = (en: string, fr: string) => (locale === "fr" ? fr : en);

	return {
		eyebrow: t("Wall of love", "Mur d’amour"),
		heading: t("What our customers say", "Ce que disent nos clients"),
		description: t(
			"Real feedback from the teams running their infrastructure on SAFOZi.",
			"Les retours des équipes qui font tourner leur infrastructure sur SAFOZi.",
		),
		embedUrl:
			"https://embed-v2.testimonial.to/carousel/all/aymkh?id=47117334-0625-4393-bc24-668a41b80f1a",
		embedScript: "https://testimonial.to/js/widget-embed.js",
	};
};

export const getBlogCopy = (locale: Locale) => {
	const t = (en: string, fr: string) => (locale === "fr" ? fr : en);

	const categories: Record<BlogCategory, string> = {
		cloud: "Cloud",
		kubernetes: "Kubernetes",
		draas: "DRaaS",
		security: t("Security", "Sécurité"),
		company: t("Company", "Entreprise"),
	};

	return {
		eyebrow: "Blog",
		title: t("SAFOZi Blog", "Blog SAFOZi"),
		metaTitle: t("Blog | SAFOZi", "Blog | SAFOZi"),
		description: t(
			"Engineering notes on cloud, Kubernetes, disaster recovery and security.",
			"Notes d’ingénierie sur le cloud, Kubernetes, la reprise après sinistre et la sécurité.",
		),
		featured: t("Featured", "À la une"),
		readMore: t("Read article", "Lire l’article"),
		back: t("All articles", "Tous les articles"),
		empty: t("No articles yet. Check back soon.", "Aucun article pour le moment. Revenez bientôt."),
		categories,
	};
};

export const formatPostDate = (iso: string, locale: Locale) =>
	new Intl.DateTimeFormat(locale === "fr" ? "fr-TN" : "en-GB", { dateStyle: "long" }).format(new Date(iso));

/** Cal.com booking configuration (event: aymkh/intro). */
export const CAL = {
	origin: "https://app.cal.com",
	namespace: "intro",
	link: "aymkh/intro",
	config: { layout: "month_view", useSlotsViewOnSmallScreen: "true" },
} as const;

export const getCtaCopy = (locale: Locale) => {
	const t = (en: string, fr: string) => (locale === "fr" ? fr : en);

	return {
		heading: t("Looking for a custom solution?", "Vous cherchez une solution personnalisée ?"),
		description: t(
			"Our engineers can propose the best tailored solutions on the market, whether you are a small or a large business.",
			"Nos techniciens peuvent vous proposer les meilleures solutions personnalisées du marché, que vous soyez une petite ou une grande entreprise.",
		),
		book: t("Book a consultation", "Réserver un échange"),
		contact: t("Contact SAFOZI", "Contacter SAFOZI"),
	};
};

export const getContactCopy = (locale: Locale) => {
	const t = (en: string, fr: string) => (locale === "fr" ? fr : en);

	return {
		metaTitle: t("Contact | SAFOZI", "Contact | SAFOZI"),
		eyebrow: "Contact",
		heading: t("Talk to our engineers", "Parlez à nos ingénieurs"),
		description: t(
			"Pick a time that suits you and we will walk through your project, from a single VPS to a full Kubernetes platform.",
			"Choisissez un créneau qui vous convient et nous étudierons votre projet, d’un simple VPS à une plateforme Kubernetes complète.",
		),
		bookingTitle: t("Book a consultation", "Réserver un échange"),
		bookingFallback: t(
			"The booking calendar needs JavaScript. You can also email us directly.",
			"Le calendrier de réservation nécessite JavaScript. Vous pouvez aussi nous écrire directement.",
		),
		detailsTitle: t("Reach us directly", "Nous joindre directement"),
	};
};
