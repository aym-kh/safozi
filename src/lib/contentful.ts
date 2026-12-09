import { createClient } from "contentful";
import { documentToHtmlString } from "@contentful/rich-text-html-renderer";
import { BLOCKS, INLINES, type Document } from "@contentful/rich-text-types";
import type { BlogCategory, BlogImage, BlogPost, Locale } from "../types";
import { getFixturePosts } from "./blog-fixtures";

const env = import.meta.env;

const spaceId: string | undefined = env.CONTENTFUL_SPACE_ID;
const accessToken: string | undefined = env.CONTENTFUL_DELIVERY_TOKEN;
const environment: string = env.CONTENTFUL_ENVIRONMENT || "master";

/** Optional explicit overrides; otherwise resolved from the space's locales (see resolveLocale). */
const localeOverride: Record<Locale, string | undefined> = {
	en: env.CONTENTFUL_LOCALE_EN || undefined,
	fr: env.CONTENTFUL_LOCALE_FR || undefined,
};

export const isContentfulConfigured = Boolean(spaceId && accessToken);

const client = isContentfulConfigured
	? createClient({ space: spaceId!, accessToken: accessToken!, environment })
	: null;

const CATEGORIES: BlogCategory[] = ["cloud", "kubernetes", "draas", "security", "company"];

/** Minimal view of an entry/asset, so the adapter does not depend on generated types. */
interface RawAsset {
	fields?: { title?: string; description?: string; file?: { url?: string; details?: { image?: { width: number; height: number } } } };
}
interface RawEntry {
	sys: { id: string };
	fields: Record<string, unknown>;
}

const toImage = (asset: unknown, fallbackAlt: string): BlogImage | null => {
	const a = asset as RawAsset | undefined;
	const url = a?.fields?.file?.url;
	if (!url) return null;
	const size = a.fields?.file?.details?.image;
	return {
		url: url.startsWith("//") ? `https:${url}` : url,
		alt: a.fields?.description || a.fields?.title || fallbackAlt,
		width: size?.width,
		height: size?.height,
	};
};

const toPost = (entry: RawEntry, locale: Locale): BlogPost | null => {
	const f = entry.fields;
	const title = f.title as string | undefined;
	const slug = f.slug as string | undefined;
	const body = f.body as Document | undefined;
	// Skip entries that are not translated into this locale.
	if (!title || !slug || !body) return null;

	const category = CATEGORIES.includes(f.category as BlogCategory)
		? (f.category as BlogCategory)
		: "company";

	return {
		id: entry.sys.id,
		locale,
		title,
		slug,
		excerpt: (f.excerpt as string | undefined) ?? "",
		body,
		publishedAt: (f.publishedAt as string | undefined) ?? new Date(0).toISOString(),
		category,
		featured: Boolean(f.featured),
		image: toImage(f.featuredImage, title),
	};
};

let spaceLocales: Promise<string[]> | undefined;

/**
 * Maps a site locale ("en" | "fr") to a locale code that exists in the Contentful space.
 * Order: explicit env override, exact match ("en"), then regional variant ("en-US", "fr-FR").
 */
const resolveLocale = async (locale: Locale): Promise<string> => {
	const override = localeOverride[locale];
	if (override) return override;

	spaceLocales ??= client!.getLocales().then((res) => res.items.map((item) => item.code));
	const codes = await spaceLocales;
	const match =
		codes.find((code) => code === locale) ??
		codes.find((code) => code.toLowerCase().startsWith(`${locale}-`));
	if (!match) {
		throw new Error(
			`Contentful space has no "${locale}" locale (found: ${codes.join(", ")}). Add it, or set CONTENTFUL_LOCALE_${locale.toUpperCase()}.`,
		);
	}
	return match;
};

const cache = new Map<Locale, Promise<BlogPost[]>>();

/** All published posts for a locale, newest first. Falls back to local fixtures without Contentful env vars. */
export const getPosts = (locale: Locale): Promise<BlogPost[]> => {
	if (!cache.has(locale)) {
		cache.set(
			locale,
			(async () => {
				if (!client) return getFixturePosts(locale);
				const res = await client.getEntries({
					content_type: "blogPost",
					locale: await resolveLocale(locale),
					order: ["-fields.publishedAt"],
					include: 2,
				} as never);
				return (res.items as unknown as RawEntry[])
					.map((entry) => toPost(entry, locale))
					.filter((post): post is BlogPost => post !== null);
			})(),
		);
	}
	return cache.get(locale)!;
};

export const getPost = async (locale: Locale, slug: string) =>
	(await getPosts(locale)).find((post) => post.slug === slug) ?? null;

/** Renders a Contentful rich-text document to an HTML string. */
export const renderBody = (body: Document): string =>
	documentToHtmlString(body, {
		renderNode: {
			[BLOCKS.EMBEDDED_ASSET]: (node) => {
				const image = toImage(node.data.target, "");
				return image
					? `<img src="${image.url}?w=1200&fm=webp" alt="${image.alt}" loading="lazy" decoding="async" />`
					: "";
			},
			[INLINES.HYPERLINK]: (node, next) => {
				const uri: string = node.data.uri;
				const external = /^https?:\/\//.test(uri);
				return `<a href="${uri}"${external ? ' target="_blank" rel="noopener noreferrer"' : ""}>${next(node.content)}</a>`;
			},
		},
	});
