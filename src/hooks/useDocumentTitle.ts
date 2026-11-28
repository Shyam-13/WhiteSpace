import { useEffect } from 'react';

interface DocumentSeoOptions {
  canonicalPath?: string;
  ogImage?: string;
  ogType?: string;
}

function upsertMeta(attrName: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attrName}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useDocumentTitle(
  title: string,
  description?: string,
  options?: DocumentSeoOptions
) {
  const canonicalPath = options?.canonicalPath;
  const ogImage = options?.ogImage;
  const ogType = options?.ogType;

  useEffect(() => {
    document.title = title;

    if (description) {
      upsertMeta('name', 'description', description);
      upsertMeta('property', 'og:description', description);
    }

    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:type', ogType || 'website');

    if (typeof window !== 'undefined') {
      const origin = window.location.origin;
      const resolvedUrl = canonicalPath
        ? `${origin}${canonicalPath.startsWith('/') ? canonicalPath : `/${canonicalPath}`}`
        : window.location.href;

      upsertMeta('property', 'og:url', resolvedUrl);

      let canonical = document.querySelector('link[rel="canonical"]');
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', resolvedUrl);

      if (ogImage) {
        const imgUrl = ogImage.startsWith('http')
          ? ogImage
          : `${origin}${ogImage.startsWith('/') ? ogImage : `/${ogImage}`}`;
        upsertMeta('property', 'og:image', imgUrl);
      }
    }
  }, [title, description, canonicalPath, ogImage, ogType]);
}
