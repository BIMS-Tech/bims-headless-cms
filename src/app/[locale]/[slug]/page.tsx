import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';

import { ArticleContent, ArticleTileGrid } from '@src/components/features/article';
import { IconChevronRight } from '@src/components/shared/icons/FigmaIcons';
import { MaskedText, Reveal } from '@src/components/shared/motion';
import { client, previewClient } from '@src/lib/client';
import { defaultLocale, locales } from '@src/i18n/config';
import { PageBlogPostOrder } from '@src/lib/__generated/sdk';
import { CommentForm } from './CommentForm';

export async function generateMetadata({
  params: { locale, slug },
}: BlogPageProps): Promise<Metadata> {
  const { isEnabled: preview } = draftMode();
  const gqlClient = preview ? previewClient : client;

  const { pageBlogPostCollection } = await gqlClient.pageBlogPost({ locale, slug, preview });
  const blogPost = pageBlogPostCollection?.items[0];

  const languages = Object.fromEntries(
    locales.map(locale => [locale, locale === defaultLocale ? `/${slug}` : `/${locale}/${slug}`]),
  );
  const metadata: Metadata = {
    alternates: {
      canonical: slug,
      languages,
    },
  };

  if (blogPost?.seoFields) {
    metadata.title = blogPost.seoFields.pageTitle;
    metadata.description = blogPost.seoFields.pageDescription;
    metadata.robots = {
      follow: !blogPost.seoFields.nofollow,
      index: !blogPost.seoFields.noindex,
    };
  }

  return metadata;
}

export async function generateStaticParams({
  params: { locale },
}: {
  params: { locale: string };
}): Promise<BlogPageProps['params'][]> {
  const gqlClient = client;
  const { pageBlogPostCollection } = await gqlClient.pageBlogPostCollection({ locale, limit: 100 });

  if (!pageBlogPostCollection?.items) {
    throw new Error('No blog posts found');
  }

  return pageBlogPostCollection.items
    .filter((blogPost): blogPost is NonNullable<typeof blogPost> => Boolean(blogPost?.slug))
    .map(blogPost => {
      return {
        locale,
        slug: blogPost.slug!,
      };
    });
}

interface BlogPageProps {
  params: {
    locale: string;
    slug: string;
  };
}

export default async function Page({ params: { locale, slug } }: BlogPageProps) {
  const { isEnabled: preview } = draftMode();
  const gqlClient = preview ? previewClient : client;

  const { pageBlogPostCollection } = await gqlClient.pageBlogPost({ locale, slug, preview });
  const blogPost = pageBlogPostCollection?.items[0];

  if (!blogPost) {
    notFound();
  }

  const recentPostsData = await gqlClient.pageBlogPostCollection({
    limit: 5,
    locale,
    order: PageBlogPostOrder.PublishedDateDesc,
    where: { slug_not: slug },
    preview,
  });
  const recentPosts = recentPostsData.pageBlogPostCollection?.items ?? [];
  const relatedPosts = blogPost.relatedBlogPostsCollection?.items ?? [];

  const category = 'Article';
  const wordCount = 800; // approximate
  const readTime = Math.ceil(wordCount / 200);

  const categories = ['Tech Skills', 'Fintech', 'Technology', 'Professional Services', 'Business'];

  /** Sidebar card and its heading — the same white, softly shadowed card as the rest of the site. */
  const sideCard = 'rounded-xl bg-white p-6 shadow-card';
  const sideHeading = 'mb-4 font-montserrat text-lg font-semibold text-text';

  return (
    <div className="bg-background" style={{ minHeight: '100vh' }}>
      {/* pt clears the fixed 91px header — without it the back link sits behind the logo */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-32 sm:pt-36 lg:pt-40 pb-10">

        {/* Back link */}
        <Link
          href="/blog"
          className="rise-in mb-8 inline-flex items-center gap-2 font-inter text-sm font-medium text-primary"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
            <path d="M19 12H5M12 5l-7 7 7 7" />
          </svg>
          <span className="link-line">Back to Blog</span>
        </Link>

        {/* Category tag */}
        <div className="rise-in mb-4" style={{ '--delay': '80ms' } as React.CSSProperties}>
          <span className="rounded-full bg-light-blue px-4 py-1.5 font-inter text-sm text-primary">
            {category}
          </span>
        </div>

        {/* Title */}
        <h1
          className="font-montserrat text-[32px] md:text-5xl font-bold leading-[1.15] mb-6 max-w-4xl text-black"
        >
          <MaskedText play delay={160} text={blogPost.title ?? ''} />
        </h1>

        {/* Meta row */}
        <div
          className="rise-in mb-8 flex flex-wrap items-center gap-5 font-inter text-sm text-[#737778]"
          style={{ '--delay': '520ms' } as React.CSSProperties}
        >
          {blogPost.publishedDate && (
            <span className="flex items-center gap-1.5">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              {new Date(blogPost.publishedDate).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
          )}
          <span className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
            </svg>
            {readTime} min read
          </span>
          {blogPost.author?.name && (
            <span className="flex items-center gap-2">
              {blogPost.author.avatar?.url && (
                <Image
                  src={blogPost.author.avatar.url}
                  alt={blogPost.author.name}
                  width={24}
                  height={24}
                  className="rounded-full object-cover"
                />
              )}
              <span className="font-medium text-text">{blogPost.author.name}</span>
            </span>
          )}
        </div>

        {/* Featured image */}
        {blogPost.featuredImage?.url && (
          <div className="mb-12 h-[260px] w-full overflow-hidden rounded-xl bg-light-blue shadow-card sm:h-[420px]">
            <Image
              src={blogPost.featuredImage.url}
              alt={blogPost.featuredImage.description ?? blogPost.title ?? ''}
              width={1200}
              height={420}
              className="image-settle w-full h-full object-cover"
              style={{ '--delay': '360ms' } as React.CSSProperties}
              priority
            />
          </div>
        )}

        {/* Two-column layout */}
        <div className="flex flex-col lg:flex-row gap-10 mb-16">

          {/* Article content — left */}
          <Reveal className="flex-1 min-w-0">
            <div className="rounded-xl bg-white p-6 shadow-card sm:p-8">
              <ArticleContent article={blogPost} />
            </div>
          </Reveal>

          {/* Sidebar — right */}
          <Reveal as="aside" variant="group" className="w-full lg:w-80 flex-shrink-0 flex flex-col gap-6">

            {/* Search */}
            <div className={sideCard}>
              <h3 className={sideHeading}>Search</h3>
              <div className="relative">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-[#737778]" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="text"
                  placeholder="Search articles..."
                  aria-label="Search articles"
                  className="h-11 w-full rounded-md bg-white pl-9 pr-4 font-inter text-sm text-text ring-1 ring-black/[0.08] placeholder:text-[#737778] focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
            </div>

            {/* Recent Posts */}
            <div className={sideCard}>
              <h3 className={sideHeading}>Recent Posts</h3>
              <div className="flex flex-col gap-4">
                {recentPosts.map((post, i) => post && (
                  <Link key={i} href={`/${post.slug}`} className="flex items-start gap-3 group">
                    <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg bg-light-blue">
                      {post.featuredImage?.url && (
                        <Image
                          src={post.featuredImage.url}
                          alt={post.featuredImage.description ?? post.title ?? ''}
                          width={64}
                          height={56}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="mb-1 line-clamp-2 font-inter text-sm font-semibold leading-snug text-text transition-colors group-hover:text-primary">
                        {post.title}
                      </p>
                      {post.publishedDate && (
                        <p className="font-inter text-xs text-[#737778]">
                          {new Date(post.publishedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                        </p>
                      )}
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Categories */}
            <div className={sideCard}>
              <h3 className={sideHeading}>Categories</h3>
              <div className="flex flex-col gap-2">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    href="/blog"
                    className="group flex items-center justify-between border-b border-background py-2 font-inter text-sm text-text transition-colors last:border-b-0 hover:text-primary"
                  >
                    <span>{cat}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className="text-[#737778] transition-transform group-hover:translate-x-0.5 group-hover:text-primary">
                      <path d="M9 18l6-6-6-6" />
                    </svg>
                  </Link>
                ))}
              </div>
            </div>

          </Reveal>
        </div>

        {/* Related Articles */}
        {relatedPosts.length > 0 && (
          <section className="mb-16">
            <Reveal variant="mask" className="mb-8 flex items-end justify-between gap-6">
              <div className="flex flex-col gap-2">
                <p className="eyebrow font-inter text-sm uppercase text-black">Keep reading</p>
                <h2 className="font-montserrat text-2xl font-semibold leading-tight text-black lg:text-[32px]">
                  <MaskedText text="Related Articles" />
                </h2>
              </div>
              <Link
                href="/blog"
                className="reveal-after press flex shrink-0 items-center gap-1.5 rounded-full border-[1.5px] border-primary px-5 py-2.5 font-inter text-base font-medium text-primary hover:bg-primary/5"
              >
                View All
                <IconChevronRight className="arrow h-[15px] w-[10px]" />
              </Link>
            </Reveal>
            <Reveal>
              <ArticleTileGrid className="md:grid-cols-3" articles={relatedPosts} />
            </Reveal>
          </section>
        )}

        {/* Leave a Comment */}
        <section className="mb-16">
          <Reveal variant="group" className="flex flex-col md:flex-row gap-10 items-start">

            {/* Form */}
            <div className="flex-1 rounded-xl bg-white p-6 shadow-card sm:p-8">
              <p className="mb-2 font-inter text-sm uppercase text-black">Join the discussion</p>
              <h2 className="mb-6 font-montserrat text-2xl font-semibold leading-tight text-black">Leave a Comment</h2>
              <CommentForm />
            </div>

            {/* Decorative image / illustration */}
            <div className="hidden h-[360px] w-80 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-light-blue shadow-card md:flex">
              {blogPost.featuredImage?.url ? (
                <Image
                  src={blogPost.featuredImage.url}
                  alt=""
                  width={320}
                  height={360}
                  className="h-full w-full object-cover"
                />
              ) : (
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden className="text-primary/40">
                  <rect x="3" y="3" width="18" height="18" rx="2" /><circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
                </svg>
              )}
            </div>

          </Reveal>
        </section>

      </div>
    </div>
  );
}
