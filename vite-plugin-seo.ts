import type { HtmlTagDescriptor, Plugin } from "vite";
import { brand, isPending, seo } from "./src/content.ts";

/**
 * SEO y compartir en redes a partir de src/content.ts:
 * - metadatos (title, description, Open Graph, Twitter), canonical y JSON-LD
 * - robots.txt y sitemap.xml
 * Mientras brand.siteUrl esté pendiente, la página sale con "noindex" y sin URLs absolutas.
 */
export default function seoPlugin(): Plugin {
  const hasSite = !isPending(brand.siteUrl);
  const site = hasSite ? brand.siteUrl.replace(/\/+$/, "") : "";
  const hasPortfolio = !isPending(brand.portfolioUrl);

  const meta = (attrs: Record<string, string>): HtmlTagDescriptor => ({ tag: "meta", attrs, injectTo: "head" });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: brand.name,
    description: seo.description,
    email: brand.email,
    telephone: `+${brand.whatsapp}`,
    areaServed: { "@type": "Country", name: "Perú" },
    address: { "@type": "PostalAddress", addressCountry: "PE" },
    ...(hasSite && { url: site, image: `${site}/og.png` }),
    ...(hasPortfolio && { sameAs: [brand.portfolioUrl] }),
  };

  return {
    name: "silva-seo",

    transformIndexHtml() {
      const tags: HtmlTagDescriptor[] = [
        { tag: "title", children: seo.title, injectTo: "head" },
        meta({ name: "description", content: seo.description }),
        meta({ property: "og:type", content: "website" }),
        meta({ property: "og:locale", content: "es_PE" }),
        meta({ property: "og:site_name", content: brand.name }),
        meta({ property: "og:title", content: seo.title }),
        meta({ property: "og:description", content: seo.description }),
        meta({ name: "twitter:card", content: "summary_large_image" }),
        meta({ name: "twitter:title", content: seo.title }),
        meta({ name: "twitter:description", content: seo.description }),
      ];

      if (hasSite) {
        tags.push(
          { tag: "link", attrs: { rel: "canonical", href: `${site}/` }, injectTo: "head" },
          meta({ property: "og:url", content: `${site}/` }),
          meta({ property: "og:image", content: `${site}/og.png` }),
          meta({ property: "og:image:width", content: "1200" }),
          meta({ property: "og:image:height", content: "630" }),
          meta({ property: "og:image:alt", content: seo.ogImageAlt }),
          meta({ name: "twitter:image", content: `${site}/og.png` }),
        );
      } else {
        tags.push(meta({ name: "robots", content: "noindex, nofollow" }));
      }

      tags.push({ tag: "script", attrs: { type: "application/ld+json" }, children: JSON.stringify(jsonLd), injectTo: "head" });
      return tags;
    },

    generateBundle() {
      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n${hasSite ? `\nSitemap: ${site}/sitemap.xml\n` : ""}`,
      });
      if (hasSite) {
        this.emitFile({
          type: "asset",
          fileName: "sitemap.xml",
          source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${site}/</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n  </url>\n</urlset>\n`,
        });
      }
    },
  };
}
