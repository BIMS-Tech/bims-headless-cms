'use client';

import { useState } from 'react';
import { ArticleTileGrid } from '@src/components/features/article';
import { Reveal } from '@src/components/shared/motion';
import { PageBlogPostFieldsFragment } from '@src/lib/__generated/sdk';

const categories = ['All', 'Tech Skills', 'Fintech', 'Technology', 'Professional Services'];

interface BlogGridClientProps {
  posts: Array<PageBlogPostFieldsFragment | null>;
}

export function BlogGridClient({ posts }: BlogGridClientProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  return (
    <>
      {/* Filter pills — same treatment as the Services page filters */}
      <div
        className="-mx-6 mb-8 flex gap-4 overflow-x-auto px-6 pb-2 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0"
        role="group"
        aria-label="Filter posts by category"
      >
        {categories.map(cat => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              aria-pressed={isActive}
              className={`flex h-10 shrink-0 items-center justify-center rounded-full border-[1.5px] px-[21.5px] font-inter text-base font-medium transition-colors ${
                isActive
                  ? 'border-primary bg-primary text-white'
                  : 'border-[#737778] text-[#737778] hover:border-primary hover:text-primary'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Posts grid — ArticleTileGrid owns its grid element, so it rises in as one block */}
      <Reveal>
        <ArticleTileGrid articles={posts} className="md:grid-cols-3 mb-10" />
      </Reveal>

      {/* Load more */}
      <div className="flex justify-center mt-10">
        <button
          type="button"
          className="press flex items-center gap-1.5 rounded-full border-[1.5px] border-primary px-5 py-2.5 font-inter text-base font-medium text-primary hover:bg-primary/5"
        >
          Load More Articles
        </button>
      </div>
    </>
  );
}
