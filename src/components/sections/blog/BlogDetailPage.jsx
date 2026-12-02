import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import PageShell from "../../layout/PageShell";
import BlogCard from "./BlogCard";
import ActionCard from "../../ui/ActionCard";
import PillButton from "../../ui/PillButton";
import PillTag from "../../ui/PillTag";
import SplitReveal from "../../ui/SplitReveal";
import { BLOG_POSTS } from "../../../data/blogs";
import SEO from "../../seo/SEO";

const fallbackImage = "/images/hand-bottle-about.webp";

// Existing dashed divider design preserved.
function DashedDivider() {
  return (
    <div className="w-full my-8 sm:my-10">
      <svg
        className="w-full h-1 text-darkblue/20"
        viewBox="0 0 1200 4"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          x1="0"
          y1="2"
          x2="1200"
          y2="2"
          stroke="currentColor"
          strokeWidth="4"
          strokeDasharray="12 8"
        />
      </svg>
    </div>
  );
}

// Supports normal paragraphs and structured paragraphs with internal links.

function renderParagraph(section) {
  if (!Array.isArray(section.segments)) {
    return section.text;
  }

  return section.segments.map((segment, index) => {
    const validSlug =
      segment.type === "link" &&
      BLOG_POSTS.some((post) => post.slug === segment.slug);

    if (validSlug) {
      return (
        <Link
          key={index}
          to={`/blog/${segment.slug}`}
          className="font-bold text-midblue underline underline-offset-4 decoration-midblue/40 hover:decoration-midblue transition-colors duration-200"
        >
          {segment.text}
        </Link>
      );
    }

    return <React.Fragment key={index}>{segment.text}</React.Fragment>;
  });
}

export default function BlogDetailPage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const currentIndex = BLOG_POSTS.findIndex((p) => p.slug === slug);

  // Invalid slugs correctly show the article not found page.
  const post = currentIndex !== -1 ? BLOG_POSTS[currentIndex] : null;

  const prevPost =
    post && currentIndex > 0
      ? BLOG_POSTS[currentIndex - 1]
      : post
        ? BLOG_POSTS[BLOG_POSTS.length - 1]
        : null;

  const nextPost =
    post && currentIndex < BLOG_POSTS.length - 1
      ? BLOG_POSTS[currentIndex + 1]
      : post
        ? BLOG_POSTS[0]
        : null;

  const relatedPosts = post
    ? BLOG_POSTS.filter((p) => p.id !== post.id).slice(0, 3)
    : [];

  // Scroll to the top when the article slug changes.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  // Invalid article URL.
  if (!post) {
    return (
      <PageShell>
        <SEO
          title="Article Not Found | TUII"
          description="The blog article you're looking for could not be found. Explore more branding insights on TUII."
          noindex={true}
        />

        <div className="max-w-4xl mx-auto px-4 py-20 text-center font-fira">
          <h2 className="heading-mid text-darkblue">Article Not Found</h2>

          <button
            type="button"
            onClick={() => navigate("/blog")}
            className="mt-6 bg-darkblue text-cream text-micro px-6 py-2.5 rounded-full cursor-pointer"
          >
            Back to All Blogs
          </button>
        </div>
      </PageShell>
    );
  }

  const shareItems = [
    {
      icon: "x",
      label: "X / TWITTER",
      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}`,
    },
    {
      icon: "instagram",
      label: "INSTAGRAM",
      href: "https://instagram.com/unisip.in",
    },
    {
      icon: "facebook",
      label: "FACEBOOK",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`,
    },
  ];

  return (
    <PageShell>
      {/* Dynamic SEO metadata and Article structured data */}
      <SEO
        title={post.seoTitle || `${post.title} | TUII`}
        description={post.metaDescription || post.excerpt}
        canonical={`/blog/${post.slug}`}
        image={post.image || fallbackImage}
        type="article"
        datePublished={new Date(post.publishDate).toISOString().split("T")[0]}
        articleSection={post.category}
      />

      <article className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 font-fira">
        {/* 1. Visible Breadcrumb Navigation */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-bold uppercase tracking-wider text-darkblue/60 pt-3 mb-6"
        >
          <Link
            to="/"
            className="hover:text-midblue transition-colors duration-200"
          >
            Home
          </Link>

          <span aria-hidden="true">/</span>

          <Link
            to="/blog"
            className="hover:text-midblue transition-colors duration-200"
          >
            Blog
          </Link>

          <span aria-hidden="true">/</span>

          <span
            aria-current="page"
            className="text-darkblue truncate max-w-[200px] sm:max-w-md"
          >
            {post.title}
          </span>
        </nav>

        {/* Existing category and date badges */}
        <div className="flex flex-wrap items-center gap-3 pt-2 mb-4">
          <div className="mb-1.5 sm:mb-3">
            <PillTag variant="dark" size="md" rotate="-rotate-[0deg]">
              {post.category}
            </PillTag>
          </div>

          <div className="mb-1.5 sm:mb-3">
            <PillTag variant="dark" size="md" rotate="-rotate-[0deg]">
              {post.publishDate}
            </PillTag>
          </div>
        </div>

        {/* Dynamic Article H1 */}
        <h1 className="heading-display text-midblue mb-8 max-w-5xl leading-[0.88] m-0">
          <SplitReveal trigger="mount" delay={0.06}>
            {post.title}
          </SplitReveal>
        </h1>

        {/* Optimized Article Hero Image */}
        <div className="w-full aspect-[16/9] sm:aspect-[21/9] bg-cream/50 rounded-[28px] sm:rounded-[40px] overflow-hidden mb-8 sm:mb-12 border border-darkblue/10">
          <img
            src={post.image || fallbackImage}
            alt={`${post.title} - Custom Branded Water Bottles by TUII`}
            fetchPriority="high"
            loading="eager"
            decoding="async"
            width="1200"
            height="514"
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = fallbackImage;
            }}
          />
        </div>

        {/* Article Content and Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Main Article Body */}
          <div className="lg:col-span-8 text-darkblue">
            {/* Every blog renders its own content from blogs.js. */}
            {post.content && post.content.length > 0 ? (
              post.content.map((section, index) => (
                <React.Fragment key={`${post.id}-${index}`}>
                  {/* Dynamic H2 headings */}
                  {section.type === "heading" && (
                    <h2 className="heading-semi-big text-darkblue mb-3">
                      {section.text}
                    </h2>
                  )}

                  {/* Dynamic paragraphs with optional internal links */}
                  {section.type === "paragraph" && (
                    <p className="text-general text-darkblue/85 mb-8">
                      {renderParagraph(section)}
                    </p>
                  )}

                  {/* Dynamic bullet-point lists */}
                  {section.type === "list" && (
                    <ul className="list-disc pl-6 text-general text-darkblue/85 mb-8 space-y-3">
                      {section.items.map((item, itemIndex) => (
                        <li key={itemIndex}>{item}</li>
                      ))}
                    </ul>
                  )}

                  {/* Existing inline article images */}
                  {index === 3 &&
                    post.subImages &&
                    post.subImages.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 my-8">
                        {post.subImages.map((subImg, idx) => (
                          <div
                            key={idx}
                            className="aspect-[4/3] bg-cream/40 rounded-[24px] overflow-hidden shadow-sm border border-darkblue/10 group"
                          >
                            <img
                              src={subImg}
                              alt={`${post.title} - article image ${idx + 1}`}
                              loading="lazy"
                              decoding="async"
                              width="500"
                              height="375"
                              className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                              onError={(e) => {
                                e.currentTarget.onerror = null;
                                e.currentTarget.src = fallbackImage;
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    )}
                </React.Fragment>
              ))
            ) : (
              // Fallback if a blog does not have content.
              <>
                <h2 className="heading-semi-big text-darkblue mb-2">
                  {post.title}
                </h2>

                <p className="text-general text-darkblue/85 mb-8">
                  {post.excerpt}
                </p>

                <p className="text-general text-darkblue/85 mb-8">
                  Article content will be updated soon.
                </p>
              </>
            )}

            {/* Contextual Contact CTA */}
            <div className="bg-lightblue rounded-[24px] sm:rounded-[32px] p-6 sm:p-8 mt-10 border border-darkblue/10">
              <h2 className="heading-semi-big text-darkblue mb-3">
                Bring Your Brand to the Bottle
              </h2>

              <p className="text-general text-darkblue/80 leading-relaxed mb-6">
                Looking for customised-branded packaged drinking water bottles
                for your business, hotel, restaurant or event? Discuss your
                branding requirements with TUII.
              </p>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 bg-darkblue text-cream px-6 py-3 rounded-full font-fira font-bold text-sm uppercase tracking-wider hover:bg-midblue transition-colors duration-200"
              >
                Discuss Your Branding Project
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>

          {/* Existing Sidebar */}
          <aside className="lg:col-span-4 h-full">
            <div className="sticky top-28">
              <ActionCard
                title="SHARE THIS POST"
                variant="light"
                items={shareItems}
              />
            </div>
          </aside>
        </div>

        {/* Previous / Next Navigation */}
        <div className="flex items-center justify-between gap-4 pt-6 sm:pt-8">
          {prevPost ? (
            <Link
              to={`/blog/${prevPost.slug}`}
              className="inline-flex items-center gap-2 bg-darkblue text-cream hover:bg-midblue px-5 py-2.5 rounded-full text-micro transition-colors duration-200"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5L8.25 12l7.5-7.5"
                />
              </svg>

              <span>PREV POST</span>
            </Link>
          ) : (
            <span />
          )}

          {nextPost && (
            <Link
              to={`/blog/${nextPost.slug}`}
              className="inline-flex items-center gap-2 bg-darkblue text-cream hover:bg-midblue px-5 py-2.5 rounded-full text-micro transition-colors duration-200"
            >
              <span>NEXT POST</span>

              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                strokeWidth="2.5"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M8.25 4.5l7.5 7.5-7.5 7.5"
                />
              </svg>
            </Link>
          )}
        </div>

        <DashedDivider />

        {/* Existing Related Posts Section */}
        <section className="mb-6 sm:mb-10">
          <div className="flex items-center justify-between gap-4 mb-8">
            <h3 className="heading-semi-big text-darkblue m-0">
              <SplitReveal delay={0.06}>Related Post</SplitReveal>
            </h3>

            <PillButton
              to="/blog"
              variant="dark"
              size="sm"
              logo="/images/logo/bottle-logo-mini.svg"
              iconSize={20}
              className="!px-5 !py-2 text-micro"
            >
              VIEW ALL
            </PillButton>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {relatedPosts.map((related) => (
              <BlogCard key={related.id} post={related} isPriority={false} />
            ))}
          </div>
        </section>
      </article>
    </PageShell>
  );
}
