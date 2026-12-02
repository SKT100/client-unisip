import React, { useState, useMemo } from "react";
import PageShell from "../components/layout/PageShell";
import BlogCard from "../components/sections/blog/BlogCard";
import BlogSearchFilter from "../components/sections/blog/BlogSearchFilter";
import Pagination from "../components/sections/blog/Pagination";
import PillTag from "../components/ui/PillTag";
import SplitReveal from "../components/ui/SplitReveal";
import SEO from "../components/seo/SEO";
import { BLOG_POSTS } from "../data/blogs";

const POSTS_PER_PAGE = 6;

export default function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [currentPage, setCurrentPage] = useState(1);

  const pageTitle = "Custom Branded Water Bottles & Branding Insights | TUII";

  const pageDescription =
    "Explore custom branded packaged drinking water bottles, label design ideas, hospitality branding and event packaging insights. Discover TUII services across West Bengal, India.";

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        selectedCategory === "ALL" || post.category === selectedCategory;

      const query = searchQuery.trim().toLowerCase();

      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.tags.some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  const totalPages = Math.ceil(filteredPosts.length / POSTS_PER_PAGE);

  const paginatedPosts = useMemo(() => {
    const start = (currentPage - 1) * POSTS_PER_PAGE;

    return filteredPosts.slice(start, start + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 260, behavior: "smooth" });
  };

  return (
    <PageShell>
      <SEO
        title={pageTitle}
        description={pageDescription}
        canonical="/blog"
        type="website"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 font-fira">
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

          <p className="text-general text-darkblue/80 max-w-3xl mt-6 leading-relaxed">
            Explore ideas and insights about custom branded packaged drinking
            water bottles, bottle label design, business branding, hospitality
            and event requirements. Discover how customised bottle branding can
            complement businesses across West Bengal.
          </p>
        </header>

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
            <h2 className="heading-mid mb-2">No Articles Found</h2>

            <p className="text-general text-darkblue/80 mb-6">
              We couldn't find anything matching "{searchQuery}". Try searching
              for another keyword or topic.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("ALL");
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
