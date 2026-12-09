import { BLOCKS, type Document } from "@contentful/rich-text-types";
import type { BlogCategory, BlogPost, Locale } from "../types";

/** Local fallback content, used when Contentful env vars are not set. */

const text = (value: string) => ({ nodeType: "text" as const, value, marks: [], data: {} });
const block = (nodeType: BLOCKS, value: string) => ({
	nodeType,
	data: {},
	content: [text(value)],
});
const doc = (...content: ReturnType<typeof block>[]): Document => ({
	nodeType: BLOCKS.DOCUMENT,
	data: {},
	content,
}) as Document;

interface FixtureSeed {
	id: string;
	category: BlogCategory;
	publishedAt: string;
	featured?: boolean;
	copy: Record<Locale, { title: string; slug: string; excerpt: string; heading: string; paragraphs: string[] }>;
}

const seeds: FixtureSeed[] = [
	{
		id: "fixture-k8s-production",
		category: "kubernetes",
		publishedAt: "2026-11-18T09:00:00.000Z",
		featured: true,
		copy: {
			en: {
				title: "Running Kubernetes in production without the surprises",
				slug: "kubernetes-in-production",
				excerpt: "A practical checklist for resilient clusters: networking, upgrades, observability and cost control.",
				heading: "Start with the failure modes",
				paragraphs: [
					"Production clusters rarely fail where you expect. Plan for node loss, noisy neighbours and slow upgrades from day one.",
					"Keep control-plane upgrades boring: small steps, staged rollouts and a rollback plan you have actually rehearsed.",
				],
			},
			fr: {
				title: "Kubernetes en production, sans mauvaises surprises",
				slug: "kubernetes-en-production",
				excerpt: "Une checklist pratique pour des clusters résilients : réseau, mises à jour, observabilité et maîtrise des coûts.",
				heading: "Partez des modes de défaillance",
				paragraphs: [
					"Les clusters de production échouent rarement là où on l’attend. Anticipez la perte de nœuds, les voisins bruyants et les mises à jour lentes dès le premier jour.",
					"Gardez les mises à jour du plan de contrôle ennuyeuses : petites étapes, déploiements progressifs et un retour arrière réellement répété.",
				],
			},
		},
	},
	{
		id: "fixture-draas",
		category: "draas",
		publishedAt: "2026-10-30T09:00:00.000Z",
		copy: {
			en: {
				title: "Disaster recovery as a service: what RPO and RTO really mean",
				slug: "draas-rpo-rto",
				excerpt: "How to translate recovery objectives into replication, snapshots and a failover plan.",
				heading: "Define your objectives first",
				paragraphs: [
					"RPO is how much data you can afford to lose. RTO is how long you can afford to be down. Every design choice follows from those two numbers.",
				],
			},
			fr: {
				title: "Reprise après sinistre en service : ce que signifient vraiment RPO et RTO",
				slug: "draas-rpo-rto",
				excerpt: "Traduire vos objectifs de reprise en réplication, snapshots et plan de bascule.",
				heading: "Définissez d’abord vos objectifs",
				paragraphs: [
					"Le RPO est la quantité de données que vous pouvez perdre. Le RTO est la durée d’indisponibilité acceptable. Chaque choix de conception découle de ces deux valeurs.",
				],
			},
		},
	},
	{
		id: "fixture-security",
		category: "security",
		publishedAt: "2026-10-12T09:00:00.000Z",
		copy: {
			en: {
				title: "DDoS protection basics for hosted applications",
				slug: "ddos-protection-basics",
				excerpt: "Anycast, scrubbing and rate limiting: how the layers fit together.",
				heading: "Defend in layers",
				paragraphs: [
					"No single control stops every attack. Combine network-level filtering with application rate limits and clear alerting.",
				],
			},
			fr: {
				title: "Les bases de la protection DDoS pour vos applications hébergées",
				slug: "bases-protection-ddos",
				excerpt: "Anycast, scrubbing et limitation de débit : comment les couches s’articulent.",
				heading: "Défendez par couches",
				paragraphs: [
					"Aucun contrôle ne bloque toutes les attaques. Combinez filtrage réseau, limitation de débit applicative et alertes claires.",
				],
			},
		},
	},
	{
		id: "fixture-cloud",
		category: "cloud",
		publishedAt: "2026-09-25T09:00:00.000Z",
		copy: {
			en: {
				title: "Choosing a cloud region: latency, compliance and cost",
				slug: "choosing-a-cloud-region",
				excerpt: "Why hosting close to your users, and your regulator, still matters.",
				heading: "Latency is a product feature",
				paragraphs: [
					"Round-trip time shapes how fast your product feels. Local datacenters cut it, and simplify data-residency questions.",
				],
			},
			fr: {
				title: "Choisir sa région cloud : latence, conformité et coûts",
				slug: "choisir-sa-region-cloud",
				excerpt: "Pourquoi héberger près de vos utilisateurs, et de votre régulateur, compte toujours.",
				heading: "La latence est une fonctionnalité produit",
				paragraphs: [
					"Le temps d’aller-retour détermine la fluidité perçue. Les datacenters locaux le réduisent et simplifient les questions de résidence des données.",
				],
			},
		},
	},
];

export const getFixturePosts = (locale: Locale): BlogPost[] =>
	seeds.map((seed) => {
		const c = seed.copy[locale];
		return {
			id: seed.id,
			locale,
			title: c.title,
			slug: c.slug,
			excerpt: c.excerpt,
			body: doc(
				block(BLOCKS.HEADING_2, c.heading),
				...c.paragraphs.map((p) => block(BLOCKS.PARAGRAPH, p)),
			),
			publishedAt: seed.publishedAt,
			category: seed.category,
			featured: Boolean(seed.featured),
			image: null,
		};
	});
