import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { ALL_PROJECTS, BLOG_POSTS, BRAND, SERVICES } from '@constants/brand';

const SITE_URL = BRAND.website || 'https://srisanainteriors.in';
const DEFAULT_IMAGE = `${SITE_URL}/images/about/sri-sana-modular-interior-showcase.jpg`;

const ROUTE_SEO = {
  '/': {
    title: 'SRI SANA Interiors | Designing Dreams | Luxury Interior Architecture, Hyderabad',
    description:
      'SRI SANA Interiors — Premier luxury interior architecture studio located at GSR Pride, 1st Floor, Pragathi Nagar, Near Bajaj Electronics, Bachupally, Hyderabad – 500090. Designing Dreams with bespoke residential and commercial spaces.',
  },
  '/about': {
    title: 'About SRI SANA Interiors | Designing Dreams | Hyderabad Studio',
    description:
      'Discover the story, philosophy, and craftsmanship of SRI SANA Interiors in Pragathi Nagar, Bachupally, Hyderabad — bespoke luxury residential and commercial interior architecture.',
  },
  '/services': {
    title: 'Interior Design Services | SRI SANA Interiors Hyderabad',
    description:
      'Explore 7 specialized interior disciplines at SRI SANA Interiors: Interior Architectural Design, Lighting Design, Office Space Design, Stone Design, Brick, Stucco, and Window Design.',
  },
  '/projects': {
    title: 'Portfolio & Completed Projects | SRI SANA Interiors Hyderabad',
    description:
      'View our completed luxury villas, modular kitchens, living lounges, bedrooms, and bespoke interior transformations across Hyderabad.',
  },
  '/process': {
    title: 'Our 6-Stage Design Process | SRI SANA Interiors',
    description:
      'From initial inquiry and laser site measurements to 3D modeling, formal design approval, and turnkey execution — learn how SRI SANA Interiors brings your space to life.',
  },
  '/testimonials': {
    title: 'Client Reviews & Testimonials | SRI SANA Interiors Hyderabad',
    description:
      'Read verified client testimonials and Google reviews for SRI SANA Modular Interior Designers in Hyderabad (4.8/5 rating across 102 reviews).',
  },
  '/contact': {
    title: 'Contact & Book Consultation | SRI SANA Interiors Hyderabad',
    description:
      'Book an interior design consultation or visit our studio at Plot Nos. 3611 & 3612, GSR Pride, Pragathi Nagar, Bachupally, Hyderabad – 500090.',
  },
  '/design-to-reality': {
    title: '3D Design to Reality Transformations | SRI SANA Interiors',
    description:
      'Compare photorealistic 3D architectural concepts with finished on-site interior executions crafted by SRI SANA Interiors.',
  },
  '/showcase-3d': {
    title: 'Interactive 3D Interior Walkthrough | SRI SANA Interiors',
    description:
      'Experience an interactive 3D architectural walkthrough featuring modular living spaces, lighting modes, and custom finishes.',
  },
  '/blog': {
    title: 'Design Insights & Architectural Journal | SRI SANA Interiors',
    description:
      'Articles, material guides, and interior lighting insights from the SRI SANA Interiors architecture team in Hyderabad.',
  },
};

function upsertMeta(selector, attributes, content) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    Object.entries(attributes).forEach(([key, value]) => el.setAttribute(key, value));
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function resolvePageMetadata(rawPathname) {
  const cleanPath =
    rawPathname === '/' ? '/' : `/${rawPathname.replace(/^\/+|\/+$/g, '')}`;

  if (cleanPath === '/admin') {
    return {
      title: 'Studio Command & Admin Portal | SRI SANA Interiors',
      description: 'Authorized administration portal for SRI SANA Interiors.',
      canonicalUrl: `${SITE_URL}/admin`,
      robots: 'noindex, nofollow',
      image: DEFAULT_IMAGE,
    };
  }

  if (ROUTE_SEO[cleanPath]) {
    return {
      ...ROUTE_SEO[cleanPath],
      canonicalUrl: cleanPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${cleanPath}`,
      robots: 'index, follow',
      image: DEFAULT_IMAGE,
    };
  }

  if (cleanPath.startsWith('/services/')) {
    const id = cleanPath.replace('/services/', '');
    const service = SERVICES.find((s) => s.id === id);
    if (service) {
      return {
        title: `${service.title} | SRI SANA Interiors Hyderabad`,
        description: service.shortDesc || ROUTE_SEO['/services'].description,
        canonicalUrl: `${SITE_URL}/services/${service.id}`,
        robots: 'index, follow',
        image: service.image?.startsWith('/') ? `${SITE_URL}${service.image}` : service.image || DEFAULT_IMAGE,
      };
    }
  }

  if (cleanPath.startsWith('/projects/')) {
    const slug = cleanPath.replace('/projects/', '');
    const project = ALL_PROJECTS.find((p) => p.slug === slug);
    if (project) {
      const firstImage = project.images?.[0];
      return {
        title: `${project.title} | Projects | SRI SANA Interiors`,
        description: project.description || ROUTE_SEO['/projects'].description,
        canonicalUrl: `${SITE_URL}/projects/${project.slug}`,
        robots: 'index, follow',
        image: firstImage?.startsWith('/') ? `${SITE_URL}${firstImage}` : firstImage || DEFAULT_IMAGE,
      };
    }
  }

  if (cleanPath.startsWith('/blog/')) {
    const slug = cleanPath.replace('/blog/', '');
    const post = BLOG_POSTS.find((p) => p.slug === slug);
    if (post) {
      return {
        title: `${post.title} | SRI SANA Journal`,
        description: post.excerpt || ROUTE_SEO['/blog'].description,
        canonicalUrl: `${SITE_URL}/blog/${post.slug}`,
        robots: 'index, follow',
        image: post.image?.startsWith('/') ? `${SITE_URL}${post.image}` : post.image || DEFAULT_IMAGE,
      };
    }
  }

  // Unmatched routes (404 NotFound)
  return {
    title: 'Page Not Found | SRI SANA Interiors',
    description: 'The requested page could not be found on SRI SANA Interiors.',
    canonicalUrl: `${SITE_URL}${cleanPath}`,
    robots: 'noindex, follow',
    image: DEFAULT_IMAGE,
  };
}

/**
 * Keeps document title, meta description, robots, Open Graph URL, and
 * <link rel="canonical"> synchronized with the active route using https://srisanainteriors.in.
 */
export function usePageSEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = resolvePageMetadata(pathname);

    document.title = meta.title;
    upsertLink('canonical', meta.canonicalUrl);
    upsertMeta('meta[name="description"]', { name: 'description' }, meta.description);
    upsertMeta('meta[name="robots"]', { name: 'robots' }, meta.robots);

    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, meta.canonicalUrl);
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, meta.image);

    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, meta.image);
  }, [pathname]);
}
