import Image from 'next/image';
import Link from 'next/link';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import { IconChevronRight } from '@src/components/shared/icons/FigmaIcons';
import { MaskedText, Reveal } from '@src/components/shared/motion';
import { PageBlogPostOrder } from '@src/lib/__generated/sdk';
import { client, previewClient } from '@src/lib/client';
import { BlogGridClient } from './BlogGridClient';

interface BlogPageProps {
  params: { locale: string };
}

export default async function BlogPage({ params: { locale } }: BlogPageProps) {
  const { isEnabled: preview } = draftMode();
  const gqlClient = preview ? previewClient : client;

  const landingPageData = await gqlClient.pageLanding({ locale, preview });
  const page = landingPageData.pageLandingCollection?.items[0];

  if (!page) notFound();

  const blogPostsData = await gqlClient.pageBlogPostCollection({
    limit: 6,
    locale,
    order: PageBlogPostOrder.PublishedDateDesc,
    where: { slug_not: page?.featuredBlogPost?.slug },
    preview,
  });

  const featured = page.featuredBlogPost;
  const posts = blogPostsData.pageBlogPostCollection?.items ?? [];

  return (
    <div className="bg-background" style={{ minHeight: '100vh' }}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">

        {/* ── Hero ── pt clears the fixed 91px header, as on every other page ── */}
        <section className="pt-32 sm:pt-36 lg:pt-40 pb-12 text-center">
          <h1 className="font-montserrat text-[32px] sm:text-5xl md:text-6xl font-bold leading-[1.15] mb-5 text-black">
            <MaskedText play delay={120} text="Insights for Business" />
            <br />
            <MaskedText play delay={320} text="& Technology Leaders" />
          </h1>
          <p
            className="rise-in font-inter text-base leading-[25px] max-w-xl mx-auto mb-10 text-black"
            style={{ '--delay': '560ms' } as React.CSSProperties}
          >
            Practical articles on digital transformation, software, data, and business growth.
          </p>

          {/* Thumbnail row — show real images from first 3 posts */}
          <div className="mb-5 flex items-end gap-4">
            <div
              className="rise-in h-[170px] flex-1 overflow-hidden rounded-xl bg-light-blue shadow-card"
              style={{ '--delay': '700ms' } as React.CSSProperties}
            >
              {posts[0]?.featuredImage?.url && (
                <Image src={posts[0].featuredImage.url} alt={posts[0].featuredImage.description ?? ''} width={400} height={170} className="h-full w-full object-cover" />
              )}
            </div>
            <div
              className="rise-in h-[220px] flex-1 overflow-hidden rounded-xl bg-light-blue shadow-card"
              style={{ '--delay': '620ms' } as React.CSSProperties}
            >
              {featured?.featuredImage?.url && (
                <Image src={featured.featuredImage.url} alt={featured.featuredImage.description ?? ''} width={500} height={220} className="h-full w-full object-cover" />
              )}
            </div>
            <div
              className="rise-in h-[170px] flex-1 overflow-hidden rounded-xl bg-light-blue shadow-card"
              style={{ '--delay': '780ms' } as React.CSSProperties}
            >
              {posts[1]?.featuredImage?.url && (
                <Image src={posts[1].featuredImage.url} alt={posts[1].featuredImage.description ?? ''} width={400} height={170} className="h-full w-full object-cover" />
              )}
            </div>
          </div>

          {/* Search bar */}
          <div className="rise-in relative w-full" style={{ '--delay': '860ms' } as React.CSSProperties}>
            <svg className="absolute left-5 top-1/2 -translate-y-1/2 text-[#737778]" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search Resources"
              aria-label="Search resources"
              className="h-14 w-full rounded-full bg-white pl-12 pr-6 font-inter text-base text-text shadow-control ring-1 ring-black/[0.06] placeholder:text-[#737778] focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </section>

        {/* ── Featured Article ── */}
        {featured && (
          <section className="mb-20">
            <p className="mb-6 font-inter text-sm uppercase text-black">Featured article</p>

            <Reveal
              variant="group"
              className="flex flex-col items-center gap-8 rounded-xl bg-white p-6 shadow-card md:flex-row md:gap-10 md:p-8"
            >
              {/* Image */}
              <div className="h-[240px] w-full shrink-0 overflow-hidden rounded-[10px] bg-light-blue md:h-[300px] md:w-1/2">
                {featured.featuredImage?.url && (
                  <Image
                    src={featured.featuredImage.url}
                    alt={featured.featuredImage.description ?? featured.title ?? ''}
                    width={700}
                    height={300}
                    className="h-full w-full object-cover"
                    priority
                  />
                )}
              </div>

              {/* Content */}
              <div className="flex w-full flex-col md:w-1/2">
                <h2 className="mb-4 font-montserrat text-2xl font-semibold leading-tight text-text md:text-3xl">
                  {featured.title}
                </h2>

                {featured.shortDescription && (
                  <p className="mb-6 font-inter text-base leading-[25px] text-black">
                    {featured.shortDescription}
                  </p>
                )}

                {featured.publishedDate && (
                  <p className="mb-7 flex items-center gap-1.5 font-inter text-sm text-[#737778]">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                    {new Date(featured.publishedDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                )}

                <Link
                  href={`/${featured.slug}`}
                  className="press flex h-10 w-fit items-center justify-center gap-1.5 rounded-full bg-primary px-5 font-inter text-base leading-[22px] text-white shadow-control hover:bg-primary-dark"
                >
                  Read Article
                  <IconChevronRight className="arrow h-[15px] w-[10px]" />
                </Link>
              </div>
            </Reveal>
          </section>
        )}

        {/* ── Blog Grid ── */}
        <section className="mb-16">
          <Reveal
            variant="mask"
            className="mb-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          >
            <div className="flex flex-col gap-2">
              <p className="eyebrow font-inter text-sm uppercase text-black">Our Blog</p>
              <h2 className="font-montserrat text-2xl font-semibold leading-tight text-black lg:text-[32px]">
                <MaskedText text="View All Knowledge Posts" />
              </h2>
            </div>
            <p className="reveal-after max-w-[380px] font-inter text-base leading-[22px] text-black">
              Our client-centric approach ensures every solution is tailored to drive your business forward.
            </p>
          </Reveal>

          <BlogGridClient posts={posts} />
        </section>

      </div>
    </div>
  );
}
