import React, { useEffect } from 'react';

interface MetaTagsProps {
  title?: string;
  description?: string;
  url?: string;
  image?: string;
}

export function MetaTags({ 
  title = "Grant Application Portal | Grant Portal Australia",
  description = "Submit your grant application through our streamlined portal. Access premium grant opportunities and expert guidance to secure funding for your organisation.",
  url = "https://apply.grantportal.io",
  image = "https://grantportal.io/images/grant-application-portal-og.jpg"
}: MetaTagsProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Helper function to set or update meta tags
    const setMetaTag = (property: string, content: string, useProperty = false) => {
      const attribute = useProperty ? 'property' : 'name';
      let meta = document.querySelector(`meta[${attribute}="${property}"]`);
      
      if (!meta) {
        meta = document.createElement('meta');
        meta.setAttribute(attribute, property);
        document.head.appendChild(meta);
      }
      
      meta.setAttribute('content', content);
    };

    // Set basic meta tags
    setMetaTag('description', description);
    setMetaTag('author', 'Grant Portal Australia');
    setMetaTag('robots', 'index, follow');
    
    // Set Open Graph tags
    setMetaTag('og:type', 'website', true);
    setMetaTag('og:url', url, true);
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:image', image, true);
    setMetaTag('og:site_name', 'Grant Portal Australia', true);
    setMetaTag('og:locale', 'en_AU', true);

    // Set Twitter tags
    setMetaTag('twitter:card', 'summary_large_image', true);
    setMetaTag('twitter:url', url, true);
    setMetaTag('twitter:title', title, true);
    setMetaTag('twitter:description', description, true);
    setMetaTag('twitter:image', image, true);

    // Set theme color
    setMetaTag('theme-color', '#ea580c');
    setMetaTag('msapplication-TileColor', '#ea580c');

    // Set canonical link
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', url);

    // Add structured data
    let structuredData = document.querySelector('#structured-data');
    if (!structuredData) {
      structuredData = document.createElement('script');
      structuredData.setAttribute('type', 'application/ld+json');
      structuredData.setAttribute('id', 'structured-data');
      document.head.appendChild(structuredData);
    }
    
    structuredData.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "name": "Grant Portal Application Centre",
      "url": url,
      "description": description,
      "applicationCategory": "BusinessApplication",
      "operatingSystem": "Web",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "AUD"
      },
      "provider": {
        "@type": "Organization",
        "name": "Grant Portal Australia",
        "url": "https://grantportal.io"
      }
    });
  }, [title, description, url, image]);

  return null; // This component doesn't render anything
}