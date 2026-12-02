
import React from 'react';
import { Link } from 'react-router-dom';

const fallbackImage = '/images/hand-bottle-about.webp';

export default function BlogCard({
  post,
  isPriority = false,
  className = '',
}) {
  const {
    title,
    category = '',
    tags = [],
    publishDate,
    readTime,
    image,
    slug,
    excerpt,
  } = post;

  const allTags = [
    category,
    ...tags.filter(
      (tag) =>
        tag.toUpperCase() !== category.toUpperCase()
    ),
  ].filter(Boolean);

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = fallbackImage;
  };

  const cardContent = (
    <>
      {/* Blog Featured Image */}
      <div className="relative w-full aspect-[16/10] bg-cream rounded-[20px] sm:rounded-[24px] overflow-hidden mb-4 shrink-0">
        {image ? (
          <img
            src={image}
            alt={title || 'TUII blog article'}
            loading={isPriority ? 'eager' : 'lazy'}
            fetchPriority={isPriority ? 'high' : 'low'}
            decoding="async"
            width="400"
            height="250"
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px"
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out will-change-transform"
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full bg-cream/90 flex flex-col items-center justify-center text-darkblue/30 text-micro p-4 text-center">
            <span>TUII INSIGHTS</span>
          </div>
        )}
      </div>

      {/* Metadata */}
      <div className="flex items-center gap-2 text-small text-darkblue/75 mb-2 font-bold">
        {publishDate && <span>{publishDate}</span>}

        {publishDate && readTime && <span>•</span>}

        {readTime && <span>{readTime}</span>}
      </div>

      {/* Article Title */}
      <h3 className="heading-mid text-darkblue line-clamp-2 mb-2 group-hover:text-midblue transition-colors duration-200">
        {title}
      </h3>

      {/* Article Excerpt */}
      {excerpt && (
        <p className="text-general text-darkblue/85 line-clamp-2 mb-4 m-0">
          {excerpt}
        </p>
      )}

      {/* Article Tags */}
      {allTags.length > 0 && (
        <div className="mt-auto pt-3 border-t border-darkblue/15 flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <span
              key={tag}
              className="inline-block bg-darkblue text-cream text-micro px-3 py-1 rounded-full shadow-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </>
  );

  return (
    <article
      className={`group relative flex flex-col justify-between bg-lightblue p-4 sm:p-5 rounded-[28px] sm:rounded-[32px] transition-transform duration-300 ease-out hover:-translate-y-2 shadow-sm hover:shadow-xl will-change-transform ${className}`}
    >
      {slug ? (
        <Link
          to={`/blog/${slug}`}
          className="flex flex-col h-full focus:outline-none focus-visible:ring-2 focus-visible:ring-darkblue focus-visible:ring-offset-4 rounded-xl"
          aria-label={`Read article: ${title}`}
        >
          {cardContent}
        </Link>
      ) : (
        <div className="flex flex-col h-full">
          {cardContent}
        </div>
      )}
    </article>
  );
}
