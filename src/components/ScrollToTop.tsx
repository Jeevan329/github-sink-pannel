import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { BUSINESS, PRODUCTS } from '../data/siteData';

export function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Update page title per route for better search snippets
    let pageTitle = `${BUSINESS.name} – Fresh Dairy in Bahri, Assandh`;
    if (pathname === '/about') {
      pageTitle = `About Us – ${BUSINESS.name}`;
    } else if (pathname === '/menu-and-services') {
      pageTitle = `${BUSINESS.productsPageTitle} – ${BUSINESS.name}`;
    } else if (pathname.startsWith('/menu-and-services/')) {
      const slug = pathname.replace('/menu-and-services/', '');
      const matched = PRODUCTS.find((item) => item.slug === slug);
      if (matched) {
        pageTitle = `${matched.name} (${matched.hindiName}) – ${BUSINESS.name}`;
      }
    } else if (pathname === '/gallery') {
      pageTitle = `Gallery – ${BUSINESS.name}`;
    } else if (pathname === '/contact') {
      pageTitle = `Contact & Enquiries – ${BUSINESS.name}`;
    }
    document.title = pageTitle;

    // Set canonical and og:url dynamically from current origin + path
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', canonicalUrl);

    let ogUrlMeta = document.querySelector('meta[property="og:url"]') as HTMLMetaElement | null;
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.setAttribute('content', canonicalUrl);
  }, [pathname]);

  return null;
}
