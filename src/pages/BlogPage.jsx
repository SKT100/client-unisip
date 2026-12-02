
import React, { useState, useMemo, useEffect } from 'react';
import PageShell from '../components/layout/PageShell';
import BlogCard from '../components/sections/blog/BlogCard';
import BlogSearchFilter from '../components/sections/blog/BlogSearchFilter';
import Pagination from '../components/sections/blog/Pagination';
import PillTag from '../components/ui/PillTag';
import SplitReveal from '../components/ui/SplitReveal';
import { BLOG_POSTS } from '../data/blogs';

const POSTS_PER_PAGE = 6;

// SEO CHANGE: Helper to create or update metadata tags.
function updateMetaTag(attribute, key, content) {
  if (!content) return;

  let element = document.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [currentPage, setCurrentPage] = useState(1);

  // SEO CHANGE: Improved page title, description and social metadata.
  useEffect(() => {
    const pageTitle =
      'Custom Branded Water Bottles & Branding Insights | TUII';

    const pageDescription =
      'Explore custom branded packaged drinking water bottles, label design ideas, hospitality branding and event packaging insights. Discover TUII services in Greater Kolkata.';

    const canonicalUrl = 'https://tuii.in/blog';

    document.title = pageTitle;

    updateMetaTag(
      'name',
      'description',
      pageDescription
    );

    updateMetaTag(
      'property',
      'og:title',
      pageTitle
    );

    updateMetaTag(
      'property',
      'og:description',
      pageDescription
    );

    updateMetaTag(
      'property',
      'og:url',
      canonicalUrl
    );

    updateMetaTag(
      'property',
      'og:type',
      'website'
    );

    updateMetaTag(
      'name',
      'twitter:title',
      pageTitle
    );

    updateMetaTag(
      'name',
      'twitter:description',
      pageDescription
    );

    // SEO CHANGE: Create canonical tag if it does not exist.
    let canonical = document.querySelector(
      'link[rel="canonical"]'
    );

    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }

    canonical.setAttribute('href', canonicalUrl);
  }, []);

  // Existing search and category filtering preserved.
  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === 'ALL' ||
        post.category === selectedCategory;

      const query = searchQuery.trim().toLowerCase();

      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.tags.some((tag) =>
          tag.toLowerCase().includes(query)
        );

      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  // Existing pagination preserved.
  const totalPages = Math.ceil(
    filteredPosts.length / POSTS_PER_PAGE
  );

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;

    return filteredPosts.slice(
      start,
      start + POSTS_PER_PAGE
    );
  }, [filteredPosts, currentPage]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 260, behavior: 'smooth' });
  };

  return (
    <PageShell>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-fira">

        {/* SEO CHANGE: More descriptive H1 targeting the main topic. */}
        <header className="flex flex-col items-center text-center pt-2 pb-8 sm:pb-10 w-full">

          <div className="mb-1.5 sm:mb-3">
            <PillTag variant="dark" size="md" rotate="-rotate-[3deg]">
              Blog
            </PillTag>
          </div>

          <h1 className="heading-display text-midblue max-w-4xl w-full text-center leading-[0.85] m-0 mx-auto">
            <SplitReveal trigger="mount" delay={0.06}>
              CUSTOM BRANDED WATER BOTTLES & BRANDING INSIGHTS
            </SplitReveal>
          </h1>

          {/* SEO CHANGE: Visible introductory content for topical relevance. */}
          <p className="text-general text-darkblue/80 max-w-3xl mt-6 leading-relaxed">
            Explore ideas and insights about custom branded packaged
            drinking water bottles, bottle label design, business
            branding, hospitality and event requirements. Discover
            how customised bottle branding can complement businesses
            across Greater Kolkata.
          </p>

        </header>

        {/* Existing Search & Category Filter Controls preserved. */}
        <section aria-label="Search and filter blog articles">
          <BlogSearchFilter
            searchQuery={searchQuery}
            onSearchChange={(value) => {
              setSearchQuery(value);
              setCurrentPage(1);
            }}
            selectedCategory={selectedCategory}
            onCategoryChange={(value) => {
              setSelectedCategory(value);
              setCurrentPage(1);
            }}
          />
        </section>

        {/* Blog Articles */}
        {paginatedPosts.length > 0 ? (
          <main className="pb-6" aria-label="TUII blog articles">

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10">

              {paginatedPosts.map((post, idx) => (
                <BlogCard
                  key={post.id}
                  post={post}
                  isPriority={idx === 0 && currentPage === 1}
                />
              ))}

            </div>

            {/* Existing pagination preserved. */}
            {totalPages > 1 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            )}

          </main>
        ) : (
          <div className="bg-lightblue/20 rounded-[32px] p-12 text-center text-darkblue my-8">

            <h2 className="heading-mid mb-2">
              No Articles Found
            </h2>

            <p className="text-general text-darkblue/80 mb-6">
              We couldn't find anything matching "{searchQuery}".
              Try searching for another keyword or topic.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('ALL');
                setCurrentPage(1);
              }}
              className="bg-darkblue text-cream text-micro px-6 py-3 rounded-full hover:bg-midblue transition-colors cursor-pointer"
            >
              Reset Filters
            </button>

          </div>
        )}

      </div>
    </PageShell>
  );
}
