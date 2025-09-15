import { useEffect } from 'react';
import previewImage from 'figma:asset/889167d8bf8e999da49defcbaa2abd8fd64c7723.png';

interface MetaTagsProps {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
  type?: string;
}

export function MetaTags({ 
  title = "Radheycraft",
  description = "Your adorable hosting",
  image = previewImage,
  url = "https://radheycraft.com",
  type = "website"
}: MetaTagsProps) {
  useEffect(() => {
    // Update document title
    document.title = title;

    // Helper function to update or create meta tags
    const updateMetaTag = (name: string, content: string, property?: string) => {
      const selector = property ? `meta[property="${name}"]` : `meta[name="${name}"]`;
      let metaTag = document.querySelector(selector) as HTMLMetaElement;
      
      if (!metaTag) {
        metaTag = document.createElement('meta');
        if (property) {
          metaTag.setAttribute('property', name);
        } else {
          metaTag.setAttribute('name', name);
        }
        document.head.appendChild(metaTag);
      }
      
      metaTag.setAttribute('content', content);
    };

    // Standard meta tags
    updateMetaTag('description', description);

    // Open Graph meta tags
    updateMetaTag('og:title', title, true);
    updateMetaTag('og:description', description, true);
    updateMetaTag('og:image', image, true);
    updateMetaTag('og:url', url, true);
    updateMetaTag('og:type', type, true);
    updateMetaTag('og:site_name', 'Radheycraft', true);

    // Twitter Card meta tags
    updateMetaTag('twitter:card', 'summary_large_image');
    updateMetaTag('twitter:title', title);
    updateMetaTag('twitter:description', description);
    updateMetaTag('twitter:image', image);
    updateMetaTag('twitter:site', '@radheycraft');
    updateMetaTag('twitter:creator', '@radheycraft');

    // Additional meta tags for better SEO
    updateMetaTag('viewport', 'width=device-width, initial-scale=1.0');
    updateMetaTag('theme-color', '#00d4ff');
    updateMetaTag('msapplication-TileColor', '#0a0a0f');
    updateMetaTag('apple-mobile-web-app-capable', 'yes');
    updateMetaTag('apple-mobile-web-app-status-bar-style', 'black-translucent');

    // Cleanup function to remove meta tags if component unmounts
    return () => {
      // We typically don't remove meta tags as they should persist
      // but this cleanup function is here for completeness
    };
  }, [title, description, image, url, type]);

  return null; // This component doesn't render anything
}