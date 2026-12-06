import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

interface SEOProps {
  title: string;
  description?: string;
  keywords?: string;
  image?: string;
  noIndex?: boolean;
}

const BASE_URL = 'https://mehtys.techeo.workers.dev';

export const SEO: React.FC<SEOProps> = ({
  title,
  description = 'MEHTYS is an independent, early-stage technology venture founded by TYSON GARFIELD and AJMERI KHATOON, building practical software products including MTCodeBridge (MTCB) and MTnote.',
  keywords = 'MEHTYS, MTCodeBridge, MTCB, MTnote, technology venture, developer tools, knowledge organizer, Tyson Garfield, Ajmeri Khatoon',
  image = '/mehtys-logo-v2.jpeg',
  noIndex = false,
}) => {
  const location = useLocation();

  useEffect(() => {
    // Scroll window to top on page navigation
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Set page title without duplicating brand name
    const fullTitle = title.includes('MEHTYS') ? title : `${title} | MEHTYS`;
    document.title = fullTitle;

    // Helper to update or create meta tag content
    const updateMeta = (name: string, content: string, isProperty = false) => {
      const attribute = isProperty ? 'property' : 'name';
      let tag = document.querySelector(`meta[${attribute}="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, name);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    // Normalize path so canonical and OG URLs match sitemap entries
    const normalizedPath =
      location.pathname === '/'
        ? '/'
        : location.pathname.replace(/\/+$/, '');
    const fullUrl = `${BASE_URL}${normalizedPath}`;
    const fullImageUrl = image.startsWith('http') ? image : `${BASE_URL}${image}`;

    // Manage canonical link tag (omit on noIndex/404 pages to prevent soft-404 canonicals)
    const existingCanonical = document.querySelector('link[rel="canonical"]');
    if (noIndex) {
      if (existingCanonical) {
        existingCanonical.remove();
      }
    } else {
      const canonical = existingCanonical || document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      canonical.setAttribute('href', fullUrl);
      if (!existingCanonical) {
        document.head.appendChild(canonical);
      }
    }

    updateMeta('title', fullTitle);
    updateMeta('description', description);
    updateMeta('keywords', keywords);
    updateMeta('robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    updateMeta('og:title', fullTitle, true);
    updateMeta('og:description', description, true);
    updateMeta('og:url', fullUrl, true);
    updateMeta('og:image', fullImageUrl, true);

    updateMeta('twitter:title', fullTitle);
    updateMeta('twitter:description', description);
    updateMeta('twitter:url', fullUrl);
    updateMeta('twitter:image', fullImageUrl);
  }, [title, description, keywords, image, noIndex, location.pathname]);

  return null;
};

export default SEO;
