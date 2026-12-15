interface SeoPayload {
  title: string;
  description: string;
  canonicalUrl: string;
  imageUrl?: string;
  type?: 'website' | 'article';
  jsonLd: Record<string, unknown>;
}

function upsertMetaTag(
  attribute: 'name' | 'property',
  key: string,
  content: string,
) {
  let el = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attribute, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(data: Record<string, unknown>) {
  let script = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]#liner-notes-jsonld',
  );
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'liner-notes-jsonld';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function updatePageSeo({
  title,
  description,
  canonicalUrl,
  imageUrl,
  type = 'website',
  jsonLd,
}: SeoPayload) {
  document.title = title;
  upsertCanonical(canonicalUrl);

  upsertMetaTag('name', 'description', description);
  upsertMetaTag('property', 'og:type', type);
  upsertMetaTag('property', 'og:site_name', 'LINER NOTES');
  upsertMetaTag('property', 'og:title', title);
  upsertMetaTag('property', 'og:description', description);
  upsertMetaTag('property', 'og:url', canonicalUrl);

  upsertMetaTag('name', 'twitter:card', 'summary_large_image');
  upsertMetaTag('name', 'twitter:title', title);
  upsertMetaTag('name', 'twitter:description', description);

  if (imageUrl) {
    const absoluteImage = imageUrl.startsWith('http')
      ? imageUrl
      : `${window.location.origin}${imageUrl}`;
    upsertMetaTag('property', 'og:image', absoluteImage);
    upsertMetaTag('name', 'twitter:image', absoluteImage);
  }

  upsertJsonLd(jsonLd);
}
