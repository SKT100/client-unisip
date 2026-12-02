import { useEffect } from "react";

const SITE_URL = "https://tuii.in";
const DEFAULT_IMAGE = `${SITE_URL}/images/logo/tuii-social.png`;
const SCHEMA_ID = "tuii-structured-data";

function updateMetaTag(attribute, key, content) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!content) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
}

function updateCanonical(url) {
  let canonical = document.head.querySelector('link[rel="canonical"]');

  if (!url) {
    canonical?.remove();
    return;
  }

  if (!canonical) {
    canonical = document.createElement("link");
    canonical.setAttribute("rel", "canonical");
    document.head.appendChild(canonical);
  }

  canonical.setAttribute("href", url);
}

function createBreadcrumbSchema(canonicalUrl, title) {
  const pathname = new URL(canonicalUrl).pathname;
  const segments = pathname.split("/").filter(Boolean);

  const items = [
    {
      name: "Home",
      url: `${SITE_URL}/`,
    },
  ];

  if (segments.length === 0) {
    return null;
  }

  if (segments[0] === "blog") {
    items.push({
      name: "Blog",
      url: `${SITE_URL}/blog`,
    });

    if (segments.length > 1) {
      items.push({
        name: title,
        url: canonicalUrl,
      });
    }
  } else {
    items.push({
      name: title,
      url: canonicalUrl,
    });
  }

  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

function createStructuredData({
  title,
  description,
  canonicalUrl,
  imageUrl,
  type,
  datePublished,
  articleSection,
}) {
  const organization = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "TUII",
    url: `${SITE_URL}/`,
    areaServed: {
      "@type": "State",
      name: "West Bengal",
      containedInPlace: {
        "@type": "Country",
        name: "India",
      },
    },
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: "TUII",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const webpage = {
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    url: canonicalUrl,
    name: title,
    description,
    isPartOf: {
      "@id": `${SITE_URL}/#website`,
    },
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };

  const graph = [organization, website, webpage];

  const breadcrumb = createBreadcrumbSchema(canonicalUrl, title);

  if (breadcrumb) {
    graph.push(breadcrumb);
  }

  if (type === "article") {
    const article = {
      "@type": "Article",
      "@id": `${canonicalUrl}#article`,
      headline: title,
      description,
      image: imageUrl,
      mainEntityOfPage: {
        "@id": `${canonicalUrl}#webpage`,
      },
      publisher: {
        "@id": `${SITE_URL}/#organization`,
      },
    };

    if (datePublished) {
      article.datePublished = datePublished;
    }

    if (articleSection) {
      article.articleSection = articleSection;
    }

    graph.push(article);
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}

function updateStructuredData(schema) {
  let script = document.getElementById(SCHEMA_ID);

  if (!schema) {
    script?.remove();
    return;
  }

  if (!script) {
    script = document.createElement("script");
    script.id = SCHEMA_ID;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }

  script.textContent = JSON.stringify(schema);
}

export default function SEO({
  title,
  description,
  canonical,
  image = DEFAULT_IMAGE,
  type = "website",
  noindex = false,
  datePublished,
  articleSection,
}) {
  useEffect(() => {
    const canonicalUrl = canonical ? new URL(canonical, SITE_URL).href : null;

    const imageUrl = new URL(image, SITE_URL).href;

    document.title = title;

    updateMetaTag("name", "description", description);

    updateMetaTag(
      "name",
      "robots",
      noindex ? "noindex, nofollow" : "index, follow",
    );

    // Canonical
    updateCanonical(canonicalUrl);

    // Open Graph
    updateMetaTag("property", "og:type", type);
    updateMetaTag("property", "og:site_name", "TUII");
    updateMetaTag("property", "og:title", title);
    updateMetaTag("property", "og:description", description);
    updateMetaTag("property", "og:url", canonicalUrl);
    updateMetaTag("property", "og:image", imageUrl);

    // Twitter
    updateMetaTag("name", "twitter:card", "summary_large_image");
    updateMetaTag("name", "twitter:title", title);
    updateMetaTag("name", "twitter:description", description);
    updateMetaTag("name", "twitter:image", imageUrl);

    // Structured Data
    if (canonicalUrl && !noindex) {
      const schema = createStructuredData({
        title,
        description,
        canonicalUrl,
        imageUrl,
        type,
        datePublished,
        articleSection,
      });

      updateStructuredData(schema);
    } else {
      updateStructuredData(null);
    }
  }, [
    title,
    description,
    canonical,
    image,
    type,
    noindex,
    datePublished,
    articleSection,
  ]);

  return null;
}
